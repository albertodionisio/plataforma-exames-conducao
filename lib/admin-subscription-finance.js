"use strict";

function amountToCents(value) {
  const text = String(value == null ? "" : value).trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
  const parts = text.split(".");
  const cents = Number(parts[0]) * 100 + Number((parts[1] || "").padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}
function money(cents) {
  return cents === null ? null : (cents / 100).toFixed(2);
}
function paymentYear(value) {
  if (!value) return null;
  let date;
  if (typeof value.toDate === "function") date = value.toDate();
  else if (value._seconds != null) date = new Date(value._seconds * 1000);
  else if (value.seconds != null) date = new Date(value.seconds * 1000);
  else date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.getUTCFullYear();
}
function aggregate(payments) {
  const unique = new Map();
  let unclassifiedCommercialTransactions = 0, unactivatedTransactions = 0, testTransactions = 0;
  for (const payment of payments || []) {
    if (!payment || payment.status !== "paid" || payment.currency !== "MZN") continue;
    if (payment.commercialClass === "test") { testTransactions += 1; continue; }
    if (payment.commercialClass !== "commercial") { unclassifiedCommercialTransactions += 1; continue; }
    if (payment.subscriptionActivated !== true) { unactivatedTransactions += 1; continue; }
    const grossCents = amountToCents(payment.amount);
    if (grossCents === null) continue;
    const key = String(payment.externalReference || payment.providerPaymentId || payment.id || "");
    if (!key || unique.has(key)) continue;
    const kind = ["initial", "renewal"].includes(payment.purchaseKind) ? payment.purchaseKind : "unclassified";
    unique.set(key, {
      planCode: String(payment.planCode || "sem_plano"),
      planName: String(payment.planName || payment.planCode || "Plano não identificado"),
      purchaseKind: kind,
      grossCents,
      feeCents: amountToCents(payment.providerFee),
      netCents: amountToCents(payment.providerNetAmount),
      year: paymentYear(payment.paidAt)
    });
  }
  const rows = Array.from(unique.values());
  const sum = field => rows.reduce((total, row) => total + (row[field] === null ? 0 : row[field]), 0);
  const known = field => rows.length > 0 && rows.every(row => row[field] !== null);
  const byPlan = new Map();
  const byPurchaseKind = new Map();
  const byYear = new Map();
  for (const row of rows) {
    const plan = byPlan.get(row.planCode) || {
      planCode: row.planCode, planName: row.planName, transactions: 0,
      grossCents: 0, feeCents: 0, netCents: 0, feesComplete: true, netComplete: true
    };
    plan.transactions += 1;
    plan.grossCents += row.grossCents;
    if (row.feeCents === null) plan.feesComplete = false; else plan.feeCents += row.feeCents;
    if (row.netCents === null) plan.netComplete = false; else plan.netCents += row.netCents;
    byPlan.set(row.planCode, plan);
    const kind = byPurchaseKind.get(row.purchaseKind) || { purchaseKind: row.purchaseKind, transactions: 0, grossCents: 0 };
    kind.transactions += 1;
    kind.grossCents += row.grossCents;
    byPurchaseKind.set(row.purchaseKind, kind);
    if (row.year !== null) {
      const year = byYear.get(row.year) || {
        year: row.year, transactions: 0, grossCents: 0, feeCents: 0, netCents: 0,
        feesComplete: true, netComplete: true
      };
      year.transactions += 1;
      year.grossCents += row.grossCents;
      if (row.feeCents === null) year.feesComplete = false; else year.feeCents += row.feeCents;
      if (row.netCents === null) year.netComplete = false; else year.netCents += row.netCents;
      byYear.set(row.year, year);
    }
  }
  return {
    currency: "MZN",
    transactions: rows.length,
    unclassifiedCommercialTransactions, unactivatedTransactions, testTransactions,
    grossCents: sum("grossCents"),
    gross: money(sum("grossCents")),
    fee: known("feeCents") ? money(sum("feeCents")) : null,
    net: known("netCents") ? money(sum("netCents")) : null,
    transactionsWithFee: rows.filter(row => row.feeCents !== null).length,
    transactionsWithNet: rows.filter(row => row.netCents !== null).length,
    unclassifiedTransactions: rows.filter(row => row.purchaseKind === "unclassified").length,
    byPlan: Array.from(byPlan.values()).map(row => ({
      planCode: row.planCode, planName: row.planName, transactions: row.transactions,
      gross: money(row.grossCents), fee: row.feesComplete ? money(row.feeCents) : null,
      net: row.netComplete ? money(row.netCents) : null
    })).sort((a, b) => a.planCode.localeCompare(b.planCode)),
    byPurchaseKind: Array.from(byPurchaseKind.values()).map(row => ({
      purchaseKind: row.purchaseKind, transactions: row.transactions, gross: money(row.grossCents)
    })).sort((a, b) => a.purchaseKind.localeCompare(b.purchaseKind)),
    byYear: Array.from(byYear.values()).map(row => ({
      year: row.year, transactions: row.transactions, gross: money(row.grossCents),
      fee: row.feesComplete ? money(row.feeCents) : null,
      net: row.netComplete ? money(row.netCents) : null
    })).sort((a, b) => a.year - b.year)
  };
}
module.exports = { amountToCents, aggregate };
