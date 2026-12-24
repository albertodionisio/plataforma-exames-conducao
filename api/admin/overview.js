"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");
const metrics = require("../../lib/admin-metrics");
const subscriptionFinance = require("../../lib/admin-subscription-finance");

function millis(value) {
  if (!value) return null;
  if (typeof value.toMillis === "function") return value.toMillis();
  if (value instanceof Date) return value.getTime();
  return Number.isFinite(value) ? value : null;
}
function cents(value) { return (value / 100).toFixed(2); }
function isoTimestamp(value) {
  if (value && typeof value.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return typeof value === "string" ? value : null;
}
module.exports = async function adminOverview(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const period = metrics.parsePeriod(req.query || {});
    const previous = { start: period.start - period.duration, end: period.start };
    const db = epay.getDb();
    const usersRef = db.collection("users");
    const paymentsRef = db.collection("payment_transactions");
    const historyRef = db.collection("exam_attempts").where("kind", "==", "history");

    const [newUsersSnap, totalUsersSnap, currentPaymentsSnap, previousPaymentsSnap,
      pendingSnap, failedSnap, historySnap, activeSubscriptionsSnap, epayBalanceSnap] = await Promise.all([
      usersRef.where("createdAt", ">=", new Date(period.start)).where("createdAt", "<", new Date(period.end)).get(),
      usersRef.where("createdAt", "<", new Date(period.end)).count().get(),
      paymentsRef.where("status", "==", "paid").where("paidAt", ">=", new Date(period.start)).where("paidAt", "<", new Date(period.end)).get(),
      paymentsRef.where("status", "==", "paid").where("paidAt", ">=", new Date(previous.start)).where("paidAt", "<", new Date(previous.end)).get(),
      paymentsRef.where("status", "==", "pending").where("createdAt", ">=", new Date(period.start)).where("createdAt", "<", new Date(period.end)).count().get(),
      paymentsRef.where("status", "==", "failed").where("createdAt", ">=", new Date(period.start)).where("createdAt", "<", new Date(period.end)).count().get(),
      historyRef.get(),
      db.collection("subscriptions").where("status", "==", "active").count().get(),
      db.collection("admin_financial_snapshots").doc("epay_balance").get()
    ]);

    const currentPayments = currentPaymentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const previousPayments = previousPaymentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const currentRevenue = metrics.revenue(currentPayments);
    const previousRevenue = metrics.revenue(previousPayments);
    const currentSubscriptionRevenue = subscriptionFinance.aggregate(currentPayments);
    const previousSubscriptionRevenue = subscriptionFinance.aggregate(previousPayments);
    const examAttempts = [];
    const examUsers = new Set();
    for (const doc of historySnap.docs) {
      const data = doc.data();
      if (!data || !Array.isArray(data.items)) continue;
      for (const item of data.items) {
        const at = millis(item && item.at);
        if (at !== null && at >= period.start && at < period.end) {
          examAttempts.push(item);
          if (data.uid) examUsers.add(data.uid);
        }
      }
    }
    const result = {
      period: { type: period.mode, from: new Date(period.start).toISOString(), to: new Date(period.end).toISOString(), timezone: "UTC" },
      users: { totalRegisteredWithTimestamp: totalUsersSnap.data().count,
        usersWithExamAttemptsInPeriod: examUsers.size },
      exams: { attemptsInPeriod: examAttempts.length, source: "exam_attempts.items", historyRetention: "máximo 20 resultados por utilizador" },
      subscriptions: { activeNow: activeSubscriptionsSnap.data().count },
      payments: { confirmedTransactions: currentRevenue.transactions,
        pendingCreatedInPeriod: pendingSnap.data().count, failedCreatedInPeriod: failedSnap.data().count },
      epayBalance: epayBalanceSnap.exists ? {
        available: epayBalanceSnap.data().available ?? null,
        maturing: epayBalanceSnap.data().maturing ?? null,
        inTransit: epayBalanceSnap.data().inTransit ?? null,
        currency: epayBalanceSnap.data().currency || "MZN",
        environment: epayBalanceSnap.data().environment || null,
        syncedAt: isoTimestamp(epayBalanceSnap.data().syncedAt)
      } : null,
      subscriptionRevenue: {
        ...currentSubscriptionRevenue,
        previousPeriodGross: previousSubscriptionRevenue.gross,
        grossComparison: metrics.comparison(currentSubscriptionRevenue.grossCents, previousSubscriptionRevenue.grossCents)
      },
      revenue: {
        currency: "MZN", gross: cents(currentRevenue.grossCents),
        epayFee: currentRevenue.transactions > 0 && currentRevenue.transactionsWithFee === currentRevenue.transactions ? cents(currentRevenue.feeCents) : null,
        epayNetAmount: currentRevenue.transactions > 0 && currentRevenue.transactionsWithNet === currentRevenue.transactions ? cents(currentRevenue.netCents) : null,
        transactionsWithFee: currentRevenue.transactionsWithFee,
        transactionsWithNetAmount: currentRevenue.transactionsWithNet,
        financialsReconciled: currentRevenue.financialsReconciled,
        previousPeriodGross: cents(previousRevenue.grossCents),
        grossComparison: metrics.comparison(currentRevenue.grossCents, previousRevenue.grossCents),
        settlement: "available_per_payment_when_returned_by_epay"
      },
      limitations: ["Utilizadores activos não são medidos; o indicador disponível é utilizadores com tentativas no período.",
        "O histórico de exames conserva no máximo 20 resultados por utilizador.",
        "Taxas e valores líquidos só são apresentados quando recebidos e guardados a partir da ePay; transacções antigas sem estes campos ficam por reconciliar.",
        "O saldo ePay apresentado corresponde à última consulta autenticada e não é um saldo bancário independente."]
    };
    if (newUsersSnap.size > 0) result.users.newRegistrations = newUsersSnap.size;
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha no resumo administrativo:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status)
      ? error.message : "Não foi possível consultar o painel administrativo." });
  }
};
