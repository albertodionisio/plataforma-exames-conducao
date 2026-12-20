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
  const keys = ["available", "available_cents", "maturing", "maturing_cents",
    "in_transit", "in_transit_cents", "currency", "livemode"];
  const result = {};
  for (const key of keys) if (source[key] !== undefined && source[key] !== null) result[key] = source[key];
  return Object.keys(result).length ? result : null;
}
module.exports = async function adminEpaySync(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const db = epay.getDb();
    let startingAfter = "", pages = 0, checked = 0, synced = 0, unmatched = 0, failed = 0, financial = 0;
    let hasMore = true;
    while (hasMore && pages < 50) {
      const query = "?limit=100" + (startingAfter ? "&starting_after=" + encodeURIComponent(startingAfter) : "");
      const page = await epay.epayRequest("/payments" + query, { method: "GET" });
      if (!page || !Array.isArray(page.data)) throw new Error("Formato de listagem da ePay inesperado.");
      pages += 1;
      checked += page.data.length;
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
      hasMore = page.has_more === true;
      if (hasMore) {
        const last = page.data[page.data.length - 1];
        if (!last || !last.id || last.id === startingAfter) throw new Error("Cursor de paginação ePay inválido.");
        startingAfter = String(last.id);
      }
      if (!page.data.length) hasMore = false;
    }
    let balance = null, balanceError = null;
    try {
      balance = pickBalance(await epay.epayRequest("/balance", { method: "GET" }));
      if (!balance) balanceError = "A ePay não devolveu os campos de saldo esperados.";
    } catch (error) {
      balanceError = "Não foi possível consultar o saldo ePay nesta tentativa.";
    }
    return epay.json(res, 200, { ok: true, pages, checked, synced, financial, unmatched, failed,
      balance, balanceError, hasMore,
      note: "A listagem da ePay é a fonte de verdade. Só pagamentos cuja referência corresponda a uma transacção ESTRADA-JB são reconciliados; registos externos ou sem referência válida ficam por associar." });
  } catch (error) {
    console.error("Falha na sincronização ePay administrativa:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403].includes(error.status)
      ? error.message : "Não foi possível sincronizar os dados da ePay." });
  }
};
