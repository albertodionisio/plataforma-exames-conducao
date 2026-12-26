"use strict";

function parsePeriod(query, nowMs) {
  const now = Number.isFinite(nowMs) ? nowMs : Date.now();
  const mode = String(query && query.period || "30d");
  let end = now, start;
  if (mode === "24h") start = end - 86400000;
  else if (mode === "7d") start = end - 7 * 86400000;
  else if (mode === "15d") start = end - 15 * 86400000;
  else if (mode === "30d") start = end - 30 * 86400000;
  else if (mode === "all") start = 0;
  else if (mode === "year") start = Date.UTC(new Date(now).getUTCFullYear(), 0, 1);
  else if (mode === "lastYear") {
    const year = new Date(now).getUTCFullYear() - 1;
    start = Date.UTC(year, 0, 1);
    end = Date.UTC(year + 1, 0, 1);
  }
  else if (mode === "custom") {
    start = Date.parse(String(query.from || ""));
    end = Date.parse(String(query.to || ""));
    if (!Number.isFinite(start) || !Number.isFinite(end) || start >= end || end > now + 60000)
      throw Object.assign(new Error("Intervalo personalizado inválido."), { status: 400 });
  } else throw Object.assign(new Error("Período inválido."), { status: 400 });
  return { start, end, duration: end - start, mode };
}
function amountToCents(value) {
  const s = String(value == null ? "" : value).trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(s)) return null;
  const p = s.split(".");
  const cents = Number(p[0]) * 100 + Number((p[1] || "").padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}
function revenue(payments) {
  const unique = new Map();
  const seen = new Set();
  let unclassifiedTransactions = 0, unactivatedTransactions = 0, testTransactions = 0;
  for (const payment of payments || []) {
    if (!payment || payment.status !== "paid" || payment.currency !== "MZN") continue;
    const key = String(payment.externalReference || payment.providerPaymentId || payment.id || "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    if (payment.commercialClass === "test") { testTransactions += 1; continue; }
    if (payment.commercialClass !== "commercial") { unclassifiedTransactions += 1; continue; }
    if (payment.subscriptionActivated !== true) { unactivatedTransactions += 1; continue; }
    const grossCents = amountToCents(payment.amount);
    if (grossCents === null) { unclassifiedTransactions += 1; continue; }
    unique.set(key, {
      grossCents,
      feeCents: amountToCents(payment.providerFee),
      netCents: amountToCents(payment.providerNetAmount)
    });
  }
  const rows = [...unique.values()];
  const sumKnown = field => rows.reduce((sum, row) => sum + (row[field] === null ? 0 : row[field]), 0);
  const knownFees = rows.filter(row => row.feeCents !== null).length;
  const knownNet = rows.filter(row => row.netCents !== null).length;
  return {
    transactions: rows.length,
    unclassifiedTransactions, unactivatedTransactions, testTransactions,
    grossCents: sumKnown("grossCents"),
    feeCents: sumKnown("feeCents"),
    netCents: sumKnown("netCents"),
    transactionsWithFee: knownFees,
    transactionsWithNet: knownNet,
    financialsReconciled: rows.length > 0 && knownFees === rows.length && knownNet === rows.length
  };
}
function refunds(payments) {
  const unique = new Map();
  for (const payment of payments || []) {
    if (!payment || payment.status !== "refunded" || payment.currency !== "MZN" || payment.commercialClass !== "commercial") continue;
    const amountCents = amountToCents(payment.amount);
    if (amountCents === null) continue;
    const key = String(payment.externalReference || payment.providerPaymentId || payment.id || "");
    if (!key || unique.has(key)) continue;
    unique.set(key, amountCents);
  }
  const grossCents = [...unique.values()].reduce((sum, value) => sum + value, 0);
  return { currency: "MZN", transactions: unique.size, grossCents, gross: (grossCents / 100).toFixed(2) };
}
function comparison(current, previous) {
  const difference = current - previous;
  return { differenceCents: difference,
    percentage: previous === 0 ? null : Math.round(difference / previous * 10000) / 100 };
}
module.exports = { parsePeriod, amountToCents, revenue, refunds, comparison };
