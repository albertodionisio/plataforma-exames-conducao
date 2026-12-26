"use strict";
const epay = require("../../../lib/epay");
const adminAuth = require("../../../lib/admin");
const affiliates = require("../../../lib/affiliates");
const metrics = require("../../../lib/admin-metrics");
const affiliateFinance = require("../../../lib/admin-affiliate-finance");
function iso(value) {
  if (value && typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return null;
}
module.exports = async function reviewAffiliateWithdrawal(req, res) {
  if (req.method !== "POST" && req.method !== "GET") { res.setHeader("Allow", "GET, POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const db = epay.getDb();
    if (req.method === "GET") {
      const period = metrics.parsePeriod(req.query || {});
      const start = new Date(period.start), end = new Date(period.end);
      const [snap, commissionSnap, reversalSnap, withdrawalFinanceSnap] = await Promise.all([
        db.collection("affiliate_withdrawals").orderBy("createdAt", "desc").limit(100).get(),
        db.collection("affiliate_ledger").where("type", "==", "commission")
          .where("createdAt", ">=", start).where("createdAt", "<", end).limit(1000).get(),
        db.collection("affiliate_ledger").where("type", "==", "commission_reversal")
          .where("createdAt", ">=", start).where("createdAt", "<", end).limit(1000).get(),
        db.collection("affiliate_withdrawals").where("createdAt", ">=", start)
          .where("createdAt", "<", end).limit(1000).get()
      ]);
      const items = snap.docs.map(doc => {
        const d = doc.data();
        return { id: doc.id, affiliateUid: d.affiliateUid, amount: affiliates.money(Number(d.amountCents) || 0),
          fee: affiliates.money(Number(d.feeCents) || 0), net: affiliates.money(Number(d.netCents) || 0),
          method: d.method, phone: d.phone, status: d.status, createdAt: iso(d.createdAt) };
      });
      const ledger = commissionSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        .concat(reversalSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      const withdrawals = withdrawalFinanceSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const finance = affiliateFinance.buildAffiliateFinance(ledger, withdrawals, {
        commissionsComplete: commissionSnap.size < 1000,
        reversalsComplete: reversalSnap.size < 1000,
        withdrawalsComplete: withdrawalFinanceSnap.size < 1000
      });
      return epay.json(res, 200, {
        items, finance,
        period: { from: start.toISOString(), to: end.toISOString(), timezone: "UTC" },
        syncedAt: new Date().toISOString()
      });
    }
    const body = req.body || {};
    const id = String(body.withdrawalId || "").trim();
    if (!id || id.length > 180) return epay.json(res, 400, { error: "Pedido de levantamento inválido." });
    const result = await affiliates.reviewWithdrawal(db, id, String(body.action || ""), require("firebase-admin"));
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha na revisão de levantamento afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,404,409,503].includes(error.status) ? error.message : "Não foi possível actualizar o pedido de levantamento." });
  }
};
