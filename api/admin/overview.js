"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");
const metrics = require("../../lib/admin-metrics");
const subscriptionFinance = require("../../lib/admin-subscription-finance");
const feedback = require("../../lib/feedback");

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
  if (req.method === "POST") {
    if (String(req.query && req.query.source || "") !== "feedback") return epay.json(res, 404, { error: "Origem não encontrada." });
    return feedback.submit(req, res);
  }
  if (req.method !== "GET") { res.setHeader("Allow", "GET, POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    if (String(req.query && req.query.source || "") === "feedback") {
      const snap = await epay.getDb().collection("user_feedback").orderBy("createdAt", "desc").limit(100).get();
      const items = snap.docs.map(doc => {
        const data = doc.data();
        return { id: doc.id, uid: data.uid, category: data.category, rating: data.rating,
          message: data.message, status: data.status, createdAt: isoTimestamp(data.createdAt) };
      });
      return epay.json(res, 200, { source: "feedback", items, syncedAt: new Date().toISOString() });
    }
    if (String(req.query && req.query.source || "") === "adcash") {
      if (!process.env.ADCASH_REPORTING_API_TOKEN) {
        return epay.json(res, 503, { error: "Configura a variável privada ADCASH_REPORTING_API_TOKEN no ambiente do backend para activar os relatórios AdCash." });
      }
      const adcash = require("../../lib/adcash-reporting");
      const today = new Date().toISOString().slice(0, 10);
      const fallbackStart = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
      const filters = {
        zone: req.query && req.query["filters[zone]"],
        country: req.query && req.query["filters[country]"],
        site: req.query && req.query["filters[site]"],
        device_type: req.query && req.query["filters[device_type]"]
      };
      const client = adcash.getSharedClient(process.env.ADCASH_REPORTING_API_TOKEN);
      const report = await client.getReport({
        startDate: String(req.query.start_date || fallbackStart),
        endDate: String(req.query.end_date || today),
        groupBy: String(req.query.group_by || "date,zone"),
        limit: req.query.limit == null ? 100 : Number(req.query.limit),
        offset: req.query.offset == null ? 0 : Number(req.query.offset),
        filters
      });
      let balance = null, balanceError = null;
      try { balance = await client.getBalance(); }
      catch (error) { balanceError = "Não foi possível consultar o saldo AdCash nesta tentativa."; }
      return epay.json(res, 200, {
        source: "adcash", report, balance, balanceError,
        syncedAt: new Date().toISOString(),
        cache: "access token em memória até expirar; os relatórios são pedidos ao fornecedor nesta consulta"
      });
    }
    const period = metrics.parsePeriod(req.query || {});
    const previous = { start: period.start - period.duration, end: period.start };
    const db = epay.getDb();
    const usersRef = db.collection("users");
    const paymentsRef = db.collection("payment_transactions");
    const historyRef = db.collection("exam_attempts").where("kind", "==", "history");

    const [newUsersSnap, totalUsersSnap, currentPaymentsSnap, previousPaymentsSnap,
      pendingSnap, failedSnap, refundsSnap,
      historySnap, activeSubscriptionsSnap, epayBalanceSnap] = await Promise.all([
      usersRef.where("createdAt", ">=", new Date(period.start)).where("createdAt", "<", new Date(period.end)).get(),
      usersRef.where("createdAt", "<", new Date(period.end)).count().get(),
      paymentsRef.where("status", "==", "paid").where("paidAt", ">=", new Date(period.start)).where("paidAt", "<", new Date(period.end)).get(),
      paymentsRef.where("status", "==", "paid").where("paidAt", ">=", new Date(previous.start)).where("paidAt", "<", new Date(previous.end)).get(),
      paymentsRef.where("status", "==", "pending").where("createdAt", ">=", new Date(period.start))
        .where("createdAt", "<", new Date(period.end)).limit(5000).get(),
      paymentsRef.where("status", "==", "failed").where("createdAt", ">=", new Date(period.start))
        .where("createdAt", "<", new Date(period.end)).limit(5000).get(),
      paymentsRef.where("status", "==", "refunded").limit(5000).get(),
      historyRef.get(),
      db.collection("subscriptions").where("status", "==", "active").count().get(),
      db.collection("admin_financial_snapshots").doc("epay_balance").get()
    ]);

    const currentPayments = currentPaymentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const previousPayments = previousPaymentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const currentRevenue = metrics.revenue(currentPayments);
    const previousRevenue = metrics.revenue(previousPayments);
    const refundRows = refundsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const inRange = (row, start, end) => {
      const at = millis(row.refundedAt);
      return at !== null && at >= start && at < end;
    };
    const currentRefunds = metrics.refunds(refundRows.filter(row => inRange(row, period.start, period.end)));
    const previousRefunds = metrics.refunds(refundRows.filter(row => inRange(row, previous.start, previous.end)));
    const commercialPending = pendingSnap.docs.filter(doc => doc.data().commercialClass === "commercial").length;
    const commercialFailed = failedSnap.docs.filter(doc => doc.data().commercialClass === "commercial").length;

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
        pendingCreatedInPeriod: commercialPending, failedCreatedInPeriod: commercialFailed,
        pendingLimited: pendingSnap.size >= 5000, failedLimited: failedSnap.size >= 5000,
        refundsLimited: refundsSnap.size >= 5000,
        refundedTransactions: currentRefunds.transactions,
        unclassifiedPaidTransactions: currentRevenue.unclassifiedTransactions,
        unactivatedPaidTransactions: currentRevenue.unactivatedTransactions,
        testPaidTransactions: currentRevenue.testTransactions },
      refunds: {
        currency: currentRefunds.currency, transactions: currentRefunds.transactions,
        gross: currentRefunds.gross, grossCents: currentRefunds.grossCents,
        previousPeriodGross: previousRefunds.gross,
        grossComparison: metrics.comparison(currentRefunds.grossCents, previousRefunds.grossCents)
      },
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
        "O saldo ePay apresentado corresponde à última consulta autenticada e não é um saldo bancário independente.",
        "Receitas comerciais incluem apenas pagamentos Live de planos com preço validado e subscrição activada; Sandbox, valores divergentes e registos antigos sem classificação ficam excluídos e são assinalados para reconciliação."]
    };
    result.coverage = {
      pendingLimited: pendingSnap.size >= 5000,
      failedLimited: failedSnap.size >= 5000,
      refundsLimited: refundsSnap.size >= 5000
    };
    if (newUsersSnap.size > 0) result.users.newRegistrations = newUsersSnap.size;
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha no resumo administrativo:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,429,503].includes(error.status)
      ? error.message : "Não foi possível consultar o painel administrativo." });
  }
};
