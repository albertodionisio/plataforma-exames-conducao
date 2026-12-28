"use strict";
const epay = require("../../lib/epay");
const affiliates = require("../../lib/affiliates");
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
      return epay.json(res, 201, result);
    }
    if (req.method === "GET") {
      const snap = await db.collection("affiliate_withdrawals").where("affiliateUid", "==", user.uid).limit(100).get();
      const items = snap.docs.map(doc => {
        const d = doc.data();
        return { id: doc.id, amount: affiliates.money(Number(d.amountCents) || 0),
          fee: affiliates.money(Number(d.feeCents) || 0), net: affiliates.money(Number(d.netCents) || 0),
          method: d.method, status: d.status, createdAt: iso(d.createdAt) };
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
