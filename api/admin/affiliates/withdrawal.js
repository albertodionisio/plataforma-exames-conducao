"use strict";
const epay = require("../../../lib/epay");
const adminAuth = require("../../../lib/admin");
const affiliates = require("../../../lib/affiliates");
const metrics = require("../../../lib/admin-metrics");
const affiliateFinance = require("../../../lib/admin-affiliate-finance");
const payted = require("../../../lib/payted");
function iso(value) {
  if (value && typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return null;
}
module.exports = async function reviewAffiliateWithdrawal(req, res) {
  if (req.method !== "POST" && req.method !== "GET") { res.setHeader("Allow", "GET, POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const owner = await adminAuth.authenticatedOwner(req);
    const db = epay.getDb();
    if (req.method === "GET") {
      const period = metrics.parsePeriod(req.query || {});
      const start = new Date(period.start), end = new Date(period.end);
      const [snap, ledgerSnap, withdrawalFinanceSnap, affiliatesSnap] = await Promise.all([
        db.collection("affiliate_withdrawals").orderBy("createdAt", "desc").limit(100).get(),
        db.collection("affiliate_ledger").where("createdAt", ">=", start)
          .where("createdAt", "<", end).limit(1000).get(),
        db.collection("affiliate_withdrawals").where("createdAt", ">=", start)
          .where("createdAt", "<", end).limit(1000).get(),
        db.collection("affiliates").limit(1000).get()
      ]);
      const items = snap.docs.map(doc => {
        const d = doc.data();
        return { id: doc.id, affiliateUid: d.affiliateUid, amount: affiliates.money(Number(d.amountCents) || 0),
          fee: affiliates.money(Number(d.feeCents) || 0), net: affiliates.money(Number(d.netCents) || 0),
          method: d.method, phone: d.phone, status: d.status, paymentReference: d.paymentReference || null, paytedTransferState: d.paytedTransferState || null, paytedTransferId: d.paytedTransferId || null, paidAt: iso(d.paidAt), paidBy: d.paidBy || null, createdAt: iso(d.createdAt) };
      });
      const ledger = ledgerSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const withdrawals = withdrawalFinanceSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const finance = affiliateFinance.buildAffiliateFinance(ledger, withdrawals, {
        commissionsComplete: ledgerSnap.size < 1000,
        reversalsComplete: ledgerSnap.size < 1000,
        withdrawalsComplete: withdrawalFinanceSnap.size < 1000
      });
      const affiliateProfiles = affiliatesSnap.docs.map(doc => {
        const profile = doc.data();
        const tier = Math.max(1, Math.min(3, Number(profile.tier) || 1));
        return {
          uid: doc.id, tier, commissionPercent: [15, 20, 25][tier - 1],
          paidReferrals: Number(profile.paidReferrals) || 0,
          balance: affiliates.money(Number(profile.balanceCents) || 0),
          totalEarned: affiliates.money(Number(profile.totalEarnedCents) || 0),
          createdAt: iso(profile.createdAt)
        };
      }).sort((a, b) => b.paidReferrals - a.paidReferrals);
      const tierCounts = { 1: 0, 2: 0, 3: 0 };
      let affiliateBalanceCents = 0, affiliateEarnedCents = 0, paidReferralCount = 0;
      for (const profile of affiliateProfiles) {
        tierCounts[profile.tier] += 1;
        affiliateBalanceCents += Math.round(Number(profile.balance) * 100);
        affiliateEarnedCents += Math.round(Number(profile.totalEarned) * 100);
        paidReferralCount += profile.paidReferrals;
      }
      const affiliateSummary = {
        count: affiliateProfiles.length, tierCounts, paidReferrals: paidReferralCount,
        balance: affiliates.money(affiliateBalanceCents),
        totalEarned: affiliates.money(affiliateEarnedCents),
        complete: affiliatesSnap.size < 1000
      };
      return epay.json(res, 200, {
        items, finance, affiliates: affiliateProfiles.slice(0, 100), affiliateSummary,
        paytedPayoutAvailable: (() => { const c = payted.configuration(); return c.configured && c.b2cEnabled && c.b2cApproved; })(),
        period: { from: start.toISOString(), to: end.toISOString(), timezone: "UTC" },
        syncedAt: new Date().toISOString()
      });
    }
    const body = req.body || {};
    const id = String(body.withdrawalId || "").trim();
    if (!id || id.length > 180) return epay.json(res, 400, { error: "Pedido de levantamento inválido." });
    const result = await affiliates.reviewWithdrawal(db, id, String(body.action || ""), require("firebase-admin"), { actorUid: owner.uid, paymentReference: body.paymentReference });
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha na revisão de levantamento afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,404,409,503].includes(error.status) ? error.message : "Não foi possível actualizar o pedido de levantamento." });
  }
};
