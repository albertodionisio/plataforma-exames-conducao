"use strict";
const epay = require("../../lib/epay");
const affiliates = require("../../lib/affiliates");
function iso(value) {
  if (value && typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return null;
}
module.exports = async function affiliateDashboard(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await epay.authenticatedUser(req);
    const db = epay.getDb();
    const profileSnap = await db.collection("affiliates").doc(user.uid).get();
    if (!profileSnap.exists) return epay.json(res, 200, { active: false, profile: null, referrals: [], ledger: [], withdrawals: [] });
    const [referralsSnap, ledgerSnap, withdrawalsSnap] = await Promise.all([
      db.collection("affiliate_attributions").where("affiliateUid", "==", user.uid).limit(500).get(),
      db.collection("affiliate_ledger").where("affiliateUid", "==", user.uid).limit(500).get(),
      db.collection("affiliate_withdrawals").where("affiliateUid", "==", user.uid).limit(100).get()
    ]);
    const referrals = referralsSnap.docs.map(doc => {
      const d = doc.data();
      return { id: doc.id, registeredAt: iso(d.createdAt), firstPaidAt: iso(d.firstPaidAt),
        status: d.commissionReversed ? "reembolsado/cancelado" : d.firstPaidTransactionId ? "assinou" : "registado" };
    }).sort((a,b) => String(b.registeredAt || "").localeCompare(String(a.registeredAt || "")));
    const ledger = ledgerSnap.docs.map(doc => {
      const d = doc.data();
      return { id: doc.id, type: d.type, amount: affiliates.money(Number(d.amountCents) || 0),
        ratePercent: Number(d.rateBps) ? Number(d.rateBps) / 100 : null,
        tier: d.tierAtPurchase || null, createdAt: iso(d.createdAt), status: d.status || "registado" };
    }).sort((a,b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    const withdrawals = withdrawalsSnap.docs.map(doc => {
      const d = doc.data();
      return { id: doc.id, amount: affiliates.money(Number(d.amountCents) || 0),
        fee: affiliates.money(Number(d.feeCents) || 0), net: affiliates.money(Number(d.netCents) || 0),
        method: d.method, status: ["submitted","unknown","submitting"].includes(d.paytedTransferState) ? "processing" : d.status, payoutState: d.paytedTransferState || null, createdAt: iso(d.createdAt), updatedAt: iso(d.updatedAt) };
    }).sort((a,b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    const profile = affiliates.publicProfile(user.uid, profileSnap.data());
    profile.tierHistory = (profile.tierHistory || []).map(item => ({
      tier: item.tier, paidReferrals: item.paidReferrals, at: iso(item.at)
    }));
    return epay.json(res, 200, { active: true, profile, referrals, ledger, withdrawals });
  } catch (error) {
    console.error("Falha no painel de afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status) ? error.message : "Não foi possível carregar o painel de afiliado." });
  }
};
