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
  const keys = ["available", "available_balance", "pending", "pending_balance", "in_transit",
    "in_transit_amount", "in_transit_balance", "maturing", "maturing_balance", "currency", "updated_at"];
  const result = {};
  for (const key of keys) if (source[key] !== undefined && source[key] !== null) result[key] = source[key];
  return Object.keys(result).length ? result : null;
}
module.exports = async function adminEpaySync(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const db = epay.getDb();
    const snapshot = await db.collection("payment_transactions").where("provider", "==", "epay").limit(5000).get();
    const docs = snapshot.docs.filter(doc => doc.data().providerPaymentId);
    let synced = 0, unmatched = 0, failed = 0, financial = 0;
    for (let i = 0; i < docs.length; i += 4) {
      const group = docs.slice(i, i + 4);
      await Promise.all(group.map(async doc => {
        try {
          const saved = doc.data();
          const payment = await epay.epayRequest("/payments/" + encodeURIComponent(saved.providerPaymentId), { method: "GET" });
          const result = await epay.applyProviderPayment(db, payment);
          if (!result.matched) { unmatched += 1; return; }
          const fee = amount(payment.fee), net = amount(payment.net_amount);
          if (fee !== null || net !== null) {
            const update = { financialDataSource: "epay_api", financialSyncedAt: require("firebase-admin").firestore.FieldValue.serverTimestamp() };
            if (fee !== null) update.providerFee = fee;
            if (net !== null) update.providerNetAmount = net;
            await doc.ref.set(update, { merge: true });
            financial += 1;
          }
          synced += 1;
        } catch (error) {
          failed += 1;
          console.error("Falha ao sincronizar transacção ePay:", doc.id, error && error.message);
        }
      }));
    }
    let balance = null, balanceError = null;
    try {
      const rawBalance = await epay.epayRequest("/balance", { method: "GET" });
      balance = pickBalance(rawBalance);
      if (!balance) balanceError = "A ePay não devolveu campos de saldo reconhecidos.";
    } catch (error) {
      balanceError = "A consulta do saldo ePay não está disponível nesta resposta da API.";
    }
    return epay.json(res, 200, { ok: true, checked: docs.length, synced, financial, unmatched, failed,
      balance, balanceError, truncated: snapshot.size === 5000,
      note: "A sincronização consulta apenas transacções já registadas localmente com identificador ePay. Não cria pagamentos nem altera valores de checkout." });
  } catch (error) {
    console.error("Falha na sincronização ePay administrativa:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403].includes(error.status)
      ? error.message : "Não foi possível sincronizar os dados da ePay." });
  }
};
