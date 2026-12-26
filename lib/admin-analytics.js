"use strict";
const metrics = require("./admin-metrics");

function millis(value) {
  if (!value) return null;
  if (typeof value.toMillis === "function") return value.toMillis();
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}
function makeBuckets(period) {
  const count = period.mode === "24h" ? 24 : Math.min(30, Math.max(1, Math.ceil(period.duration / 86400000)));
  const width = period.duration / count;
  return Array.from({ length: count }, (_, i) => ({
    start: period.start + i * width,
    end: period.start + (i + 1) * width,
    value: 0
  }));
}
function series(docs, field, period) {
  const buckets = makeBuckets(period);
  for (const doc of docs) {
    const at = millis(doc[field]);
    if (at === null || at < period.start || at >= period.end) continue;
    const index = Math.min(buckets.length - 1, Math.floor((at - period.start) / period.duration * buckets.length));
    buckets[index].value += 1;
  }
  return buckets.map(bucket => ({ at: new Date(bucket.start).toISOString(), value: bucket.value }));
}
function amountSeries(docs, field, period) {
  const buckets = makeBuckets(period);
  for (const doc of docs) {
    if (doc.currency !== "MZN") continue;
    const at = millis(doc[field]), cents = metrics.amountToCents(doc.amount);
    if (at === null || cents === null || at < period.start || at >= period.end) continue;
    const index = Math.min(buckets.length - 1, Math.floor((at - period.start) / period.duration * buckets.length));
    buckets[index].value += cents / 100;
  }
  return buckets.map(bucket => ({ at: new Date(bucket.start).toISOString(), value: Math.round(bucket.value * 100) / 100 }));
}
function countIn(docs, field, start, end) {
  return docs.filter(doc => {
    const at = millis(doc[field]);
    return at !== null && at >= start && at < end;
  }).length;
}
function compare(current, previous) {
  return {
    current,
    previous,
    difference: current - previous,
    percentage: previous === 0 ? null : Math.round((current - previous) / previous * 10000) / 100
  };
}
function buildAnalytics(users, payments, period, refunds, paymentAttempts) {
  payments = (Array.isArray(payments) ? payments : []).filter(item => item && item.commercialClass === "commercial" && item.currency === "MZN");
  refunds = (Array.isArray(refunds) ? refunds : []).filter(item => item && item.commercialClass === "commercial" && item.currency === "MZN");
  paymentAttempts = (Array.isArray(paymentAttempts) ? paymentAttempts : payments).filter(item => item && item.commercialClass === "commercial" && item.currency === "MZN");
  const previous = { start: period.start - period.duration, end: period.start, duration: period.duration, mode: period.mode };
  const currentUsers = countIn(users, "createdAt", period.start, period.end);
  const previousUsers = countIn(users, "createdAt", previous.start, previous.end);
  const activatedPayments = payments.filter(payment => payment.subscriptionActivated === true);
  const currentSubs = countIn(activatedPayments, "paidAt", period.start, period.end);
  const previousSubs = countIn(activatedPayments, "paidAt", previous.start, previous.end);
  const currentPayments = payments.filter(payment => {
    const at = millis(payment.paidAt);
    return at !== null && at >= period.start && at < period.end;
  });
  const previousPayments = payments.filter(payment => {
    const at = millis(payment.paidAt);
    return at !== null && at >= previous.start && at < previous.end;
  });
  const currentRevenue = metrics.revenue(currentPayments);
  const previousRevenue = metrics.revenue(previousPayments);
  const currentRefunds = refunds.filter(item => { const at = millis(item.refundedAt); return at !== null && at >= period.start && at < period.end; });
  const previousRefunds = refunds.filter(item => { const at = millis(item.refundedAt); return at !== null && at >= previous.start && at < previous.end; });
  const refundSummary = metrics.refunds(currentRefunds);
  const previousRefundSummary = metrics.refunds(previousRefunds);
  const terminalAttempts = paymentAttempts.filter(item => ["paid", "failed", "cancelled", "refunded"].includes(item.status));
  const currentAttempts = terminalAttempts.filter(item => { const at = millis(item.createdAt); return at !== null && at >= period.start && at < period.end; });
  const previousAttempts = terminalAttempts.filter(item => { const at = millis(item.createdAt); return at !== null && at >= previous.start && at < previous.end; });
  function approvalSummary(rows) {
    const approved = rows.filter(item => item.status === "paid" || item.status === "refunded" ||
      (item.status === "cancelled" && millis(item.paidAt) !== null)).length;
    return { attempts: rows.length, approved, rejected: rows.length - approved,
      percentage: rows.length ? Math.round(approved / rows.length * 10000) / 100 : null };
  }
  const currentApproval = approvalSummary(currentAttempts), previousApproval = approvalSummary(previousAttempts);
  const approvalBuckets = makeBuckets(period).map(bucket => ({ start: bucket.start, attempts: 0, approved: 0 }));
  for (const attempt of currentAttempts) {
    const at = millis(attempt.createdAt);
    const index = Math.min(approvalBuckets.length - 1, Math.floor((at - period.start) / period.duration * approvalBuckets.length));
    approvalBuckets[index].attempts += 1;
    if (attempt.status === "paid" || attempt.status === "refunded" ||
        (attempt.status === "cancelled" && millis(attempt.paidAt) !== null)) approvalBuckets[index].approved += 1;
  }
  const approvalSeries = approvalBuckets.filter(bucket => bucket.attempts > 0).map(bucket => ({
    at: new Date(bucket.start).toISOString(),
    value: Math.round(bucket.approved / bucket.attempts * 10000) / 100
  }));
  const approvalComparison = {
    current: currentApproval.percentage, previous: previousApproval.percentage,
    difference: currentApproval.percentage === null || previousApproval.percentage === null
      ? null : Math.round((currentApproval.percentage - previousApproval.percentage) * 100) / 100,
    percentage: previousApproval.percentage === null || previousApproval.percentage === 0 || currentApproval.percentage === null
      ? null : Math.round((currentApproval.percentage - previousApproval.percentage) / previousApproval.percentage * 10000) / 100
  };
  const revenueSeries = makeBuckets(period).map(bucket => ({ at: new Date(bucket.start).toISOString(), value: 0 }));
  for (const payment of currentPayments) {
    if (payment.currency !== "MZN" || payment.subscriptionActivated !== true) continue;
    const cents = metrics.amountToCents(payment.amount);
    if (cents === null) continue;
    const at = millis(payment.paidAt);
    const index = Math.min(revenueSeries.length - 1, Math.floor((at - period.start) / period.duration * revenueSeries.length));
    revenueSeries[index].value += cents / 100;
  }
  const result = {
    period: { from: new Date(period.start).toISOString(), to: new Date(period.end).toISOString(), timezone: "UTC" },
    users: { series: series(users, "createdAt", period), comparison: compare(currentUsers, previousUsers) },
    subscriptions: {
      series: series(activatedPayments, "paidAt", period),
      comparison: compare(currentSubs, previousSubs),
      source: "payment_transactions.subscriptionActivated + paidAt; inclui cada compra/renovação cuja subscrição foi activada"
    },
    payments: {
      series: series(payments, "paidAt", period),
      comparison: compare(currentPayments.length, previousPayments.length)
    },
    approvalRate: {
      ...currentApproval, comparison: approvalComparison, series: approvalSeries,
      source: "payment_transactions criadas no período e com estado terminal; pagamentos reembolsados contam como aceites, cancelamentos após pagamento mantêm paidAt"
    },
    refunds: {
      transactions: refundSummary.transactions, gross: refundSummary.gross,
      series: series(currentRefunds, "refundedAt", period),
      amountSeries: amountSeries(currentRefunds, "refundedAt", period),
      comparison: compare(refundSummary.transactions, previousRefundSummary.transactions),
      amountComparison: compare(refundSummary.grossCents / 100, previousRefundSummary.grossCents / 100)
    },
    revenue: {
      series: revenueSeries,
      comparison: compare(currentRevenue.grossCents / 100, previousRevenue.grossCents / 100),
      epayFee: currentRevenue.transactionsWithFee === currentRevenue.transactions && currentRevenue.transactions > 0
        ? currentRevenue.feeCents / 100 : null,
      epayNetAmount: currentRevenue.transactionsWithNet === currentRevenue.transactions && currentRevenue.transactions > 0
        ? currentRevenue.netCents / 100 : null,
      financialsReconciled: currentRevenue.financialsReconciled
    }
  };
  if (currentUsers === 0 && previousUsers === 0) delete result.users;
  return result;
}
module.exports = { millis, makeBuckets, series, amountSeries, countIn, buildAnalytics };
