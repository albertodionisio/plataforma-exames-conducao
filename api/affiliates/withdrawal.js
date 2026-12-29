"use strict";
const epay = require("../../lib/epay");
const affiliates = require("../../lib/affiliates");
const payted = require("../../lib/payted");
const paytedPayout = require("../../lib/payted-payout");
function iso(value) {
  if (value && typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return null;
}
module.exports = async function affiliateWithdrawal(req, res) {
  try {
    const user = await epay.authenticatedUser(req);
    const db = epay.getDb();
    if (req.method === "POST") {
      const result = await affiliates.requestWithdrawal(db, user.uid, req.body || {}, require("firebase-admin"));
      const providerConfig = payted.configuration();
      if (!result.duplicate && result.status === "pending" && providerConfig.autoPayoutEnabled &&
          providerConfig.configured && providerConfig.b2cEnabled && providerConfig.b2cApproved) {
        const payout = await paytedPayout.submit(db, result.id, require("firebase-admin"), "payted_auto", { automatic: true });
        return epay.json(res, 201, { ...result, payoutStatus: payout.status, payoutNote: payout.note || payout.error || null });
      }
      return epay.json(res, 201, { ...result, payoutStatus: null });
    }
    if (req.method === "GET") {
      const snap = await db.collection("affiliate_withdrawals").where("affiliateUid", "==", user.uid).limit(100).get();
      const items = snap.docs.map(doc => {
        const d = doc.data();
        return { id: doc.id, amount: affiliates.money(Number(d.amountCents) || 0),
          fee: affiliates.money(Number(d.feeCents) || 0), net: affiliates.money(Number(d.netCents) || 0),
          method: d.method, status: ["submitted","unknown","submitting"].includes(d.paytedTransferState) ? "processing" : d.status, payoutState: d.paytedTransferState || null, createdAt: iso(d.createdAt) };
      });
      return epay.json(res, 200, { items });
    }
    res.setHeader("Allow", "GET, POST");
    return epay.json(res, 405, { error: "Método não permitido." });
  } catch (error) {
    console.error("Falha no pedido de levantamento afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,409,503].includes(error.status) ? error.message : "Não foi possível processar o levantamento." });
  }
};
