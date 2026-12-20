"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");

function amount(value) {
  const cents = epay.amountToCents(value);
  return cents === null ? null : (cents / 100).toFixed(2);
}
function pickBalance(data) {
  const source = data && (data.balance || data.data || data);
  if (!source || typeof source !== "object") return null;
  const first = (...values) => values.find(value => value !== undefined && value !== null);
  const decimal = (value, cents) => {
    const raw = first(value, cents);
    if (raw === undefined) return undefined;
    if (value !== undefined && value !== null) return value;
    const n = Number(cents);
    return Number.isFinite(n) ? (n / 100).toFixed(2) : undefined;
  };
  const available = decimal(source.available, source.available_cents);
  const availableAlias = decimal(source.available_balance, source.available_balance_cents);
  const maturing = decimal(source.maturing, source.maturing_cents);
  const pending = decimal(source.pending, source.pending_cents);
  const inTransit = decimal(source.in_transit, source.in_transit_cents);
  const inTransitAlias = decimal(source.in_transit_amount, source.in_transit_amount_cents);
  const inTransitBalance = decimal(source.in_transit_balance, source.in_transit_balance_cents);
  const pendingBalance = decimal(source.pending_balance, source.pending_balance_cents);
  const maturingBalance = decimal(source.maturing_balance, source.maturing_balance_cents);
  const values = {
    available: first(available, availableAlias),
    maturing: first(maturing, maturingBalance, pending, pendingBalance),
    in_transit: first(inTransit, inTransitAlias, inTransitBalance),
    currency: source.currency,
    livemode: source.livemode
  };
  const result = {};
  for (const [key, value] of Object.entries(values)) if (value !== undefined && value !== null) result[key] = value;
  return Object.keys(result).length ? result : null;
}
module.exports = async function adminEpaySync(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const db = epay.getDb();
    const requestedCursor = req.body && req.body.starting_after != null ? req.body.starting_after : "";
    if (typeof requestedCursor !== "string" || requestedCursor.length > 180) {
      return epay.json(res, 400, { error: "Cursor de sincronização inválido." });
    }
    const startingAfter = requestedCursor.trim();
    const query = "?limit=100" + (startingAfter ? "&starting_after=" + encodeURIComponent(startingAfter) : "");
    const page = await epay.epayRequest("/payments" + query, { method: "GET" });
    if (!page || !Array.isArray(page.data)) throw new Error("Formato de listagem da ePay inesperado.");
    const checked = page.data.length;
    let synced = 0, unmatched = 0, failed = 0, financial = 0;
    for (let i = 0; i < page.data.length; i += 4) {
      const group = page.data.slice(i, i + 4);
      await Promise.all(group.map(async payment => {
        try {
          const txId = epay.txIdFromReference(payment && payment.external_reference);
          if (!txId) { unmatched += 1; return; }
          const result = await epay.applyProviderPayment(db, payment);
          if (!result.matched) { unmatched += 1; return; }
          const fee = amount(payment.fee), net = amount(payment.net_amount);
          if (fee !== null || net !== null) {
            const firestore = require("firebase-admin").firestore;
            const update = {
              provider: "epay",
              providerPaymentId: String(payment.id),
              providerEnvironment: epay.epayEnvironment(),
              paymentType: payment.payment_type || null,
              financialDataSource: "epay_api",
              financialSyncedAt: firestore.FieldValue.serverTimestamp()
            };
            if (payment.status === "paid" && payment.paid_at) {
              const paidAt = Date.parse(payment.paid_at);
              if (Number.isFinite(paidAt)) update.paidAt = firestore.Timestamp.fromMillis(paidAt);
            }
            if (fee !== null) update.providerFee = fee;
            if (net !== null) update.providerNetAmount = net;
            await db.collection("payment_transactions").doc(txId).set(update, { merge: true });
            financial += 1;
          }
          synced += 1;
        } catch (error) {
          failed += 1;
          console.error("Falha ao reconciliar pagamento ePay:", error && error.message);
        }
      }));
    }
    const hasMore = page.has_more === true;
    let nextCursor = null;
    if (hasMore) {
      const last = page.data[page.data.length - 1];
      if (!last || !last.id || String(last.id) === startingAfter) throw new Error("Cursor de paginação ePay inválido.");
      nextCursor = String(last.id);
    }
    let balance = null, balanceError = null;
    // Consultar e guardar o saldo apenas no último lote, para evitar chamadas repetidas.
    if (!hasMore) {
      try {
        balance = pickBalance(await epay.epayRequest("/balance", { method: "GET" }));
        if (!balance) {
          balanceError = "A ePay não devolveu os campos de saldo esperados.";
        } else {
          const firestore = require("firebase-admin").firestore;
          await db.collection("admin_financial_snapshots").doc("epay_balance").set({
            provider: "epay",
            environment: epay.epayEnvironment(),
            available: balance.available ?? null,
            maturing: balance.maturing ?? null,
            inTransit: balance.in_transit ?? null,
            currency: balance.currency || "MZN",
            syncedAt: firestore.FieldValue.serverTimestamp()
          }, { merge: true });
        }
      } catch (error) {
        balanceError = "Não foi possível consultar o saldo ePay nesta tentativa.";
      }
    }
    return epay.json(res, 200, {
      ok: true, pages: 1, checked, synced, financial, unmatched, failed,
      balance, balanceError, hasMore, nextCursor,
      note: "Cada chamada processa um lote paginado. Só pagamentos cuja referência corresponda a uma transacção ESTRADA-JB são reconciliados; registos externos ou sem referência válida ficam por associar."
    });
  } catch (error) {
    console.error("Falha na sincronização ePay administrativa:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400, 401, 403].includes(error.status)
      ? error.message : "Não foi possível sincronizar os dados da ePay." });
  }
};
