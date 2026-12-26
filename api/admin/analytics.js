"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");
const metrics = require("../../lib/admin-metrics");
const analytics = require("../../lib/admin-analytics");

module.exports = async function adminAnalytics(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const period = metrics.parsePeriod(req.query || {});
    const previous = { start: period.start - period.duration, end: period.start };
    const db = epay.getDb();
    const [usersSnap, paymentsSnap, refundsSnap, attemptsSnap] = await Promise.all([
      db.collection("users").where("createdAt", ">=", new Date(previous.start)).where("createdAt", "<", new Date(period.end)).get(),
      db.collection("payment_transactions").where("status", "==", "paid").where("paidAt", ">=", new Date(previous.start)).where("paidAt", "<", new Date(period.end)).get(),
      db.collection("payment_transactions").where("status", "==", "refunded").where("refundedAt", ">=", new Date(previous.start)).where("refundedAt", "<", new Date(period.end)).get(),
      db.collection("payment_transactions").where("status", "in", ["paid", "failed", "cancelled", "refunded"])
        .where("createdAt", ">=", new Date(previous.start)).where("createdAt", "<", new Date(period.end)).limit(5000).get()
    ]);
    const users = usersSnap.docs.map(document => document.data()).filter(Boolean);
    const allPayments = paymentsSnap.docs.map(document => ({ id: document.id, ...document.data() })).filter(Boolean);
    const allRefunds = refundsSnap.docs.map(document => ({ id: document.id, ...document.data() })).filter(Boolean);
    const allAttempts = attemptsSnap.docs.map(document => ({ id: document.id, ...document.data() })).filter(Boolean);
    const payments = allPayments.filter(payment => payment.commercialClass === "commercial");
    const refunds = allRefunds.filter(payment => payment.commercialClass === "commercial");
    const attempts = allAttempts.filter(payment => payment.commercialClass === "commercial");
    const result = analytics.buildAnalytics(users, payments, period, refunds, attempts);
    result.coverage = {
      paymentAttemptsLimited: attemptsSnap.size >= 5000,
      unclassifiedPaymentAttempts: allAttempts.filter(payment => !payment.commercialClass || payment.commercialClass === "unclassified").length,
      testPaymentAttempts: allAttempts.filter(payment => payment.commercialClass === "test").length
    };
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha nas séries administrativas:", error && error.message);
    return epay.json(res, epay.safeError(error), {
      error: error && [400, 401, 403, 503].includes(error.status)
        ? error.message : "Não foi possível consultar os gráficos administrativos."
    });
  }
};
