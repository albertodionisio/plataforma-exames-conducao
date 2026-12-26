#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const metrics = require("../lib/admin-metrics");
const period = metrics.parsePeriod({ period: "7d" }, 2000000000000);
const allPeriod = metrics.parsePeriod({ period: "all" }, Date.UTC(2026, 5, 1));
assert.equal(allPeriod.start, 0);
const yearPeriod = metrics.parsePeriod({ period: "year" }, Date.UTC(2026, 5, 1));
assert.equal(new Date(yearPeriod.start).toISOString(), "2026-01-01T00:00:00.000Z");
const previousYear = metrics.parsePeriod({ period: "lastYear" }, Date.UTC(2026, 5, 1));
assert.equal(new Date(previousYear.start).toISOString(), "2025-01-01T00:00:00.000Z");
assert.equal(new Date(previousYear.end).toISOString(), "2026-01-01T00:00:00.000Z");
assert.equal(period.duration, 7 * 86400000);
assert.throws(() => metrics.parsePeriod({ period: "custom", from: "2026-12-20", to: "2026-12-19" }, 2000000000000), /inválido/);
assert.equal(metrics.amountToCents("50.00"), 5000);
assert.equal(metrics.amountToCents("1.005"), null);
const total = metrics.revenue([
  { id: "a", status: "paid", currency: "MZN", commercialClass: "commercial", subscriptionActivated: true, amount: "50.00", providerFee: "4.00", providerNetAmount: "46.00", externalReference: "ref-a" },
  { id: "b", status: "paid", currency: "MZN", commercialClass: "commercial", subscriptionActivated: true, amount: "50.00", providerFee: "4.00", providerNetAmount: "46.00", externalReference: "ref-a" },
  { id: "c", status: "pending", currency: "MZN", amount: "150.00", externalReference: "ref-c" },
  { id: "d", status: "paid", currency: "USD", amount: "100.00", externalReference: "ref-d" },
  { id: "e", status: "paid", currency: "MZN", commercialClass: "commercial", subscriptionActivated: true, amount: "150.00", providerFee: "12.00", providerNetAmount: "138.00", externalReference: "ref-e" }
]);
assert.equal(total.transactions, 2);
assert.equal(total.grossCents, 20000);
assert.equal(total.feeCents, 1600);
assert.equal(total.netCents, 18400);
assert.equal(total.transactionsWithFee, 2);
assert.equal(total.transactionsWithNet, 2);
assert.equal(total.financialsReconciled, true);
const incomplete = metrics.revenue([{ id: "old", status: "paid", currency: "MZN", commercialClass: "commercial", subscriptionActivated: true, amount: "50.00" }]);
assert.equal(incomplete.feeCents, 0, "não estimar taxa quando a ePay não a forneceu");
assert.equal(incomplete.netCents, 0, "não estimar líquido quando a ePay não o forneceu");
assert.equal(incomplete.financialsReconciled, false);
const classified = metrics.revenue([
  { id: "live", status: "paid", currency: "MZN", commercialClass: "commercial", subscriptionActivated: true, amount: "50.00" },
  { id: "sandbox", status: "paid", currency: "MZN", commercialClass: "test", subscriptionActivated: true, amount: "50.00" },
  { id: "legacy", status: "paid", currency: "MZN", subscriptionActivated: true, amount: "150.00" },
  { id: "not-activated", status: "paid", currency: "MZN", commercialClass: "commercial", subscriptionActivated: false, amount: "80.00" }
]);
assert.equal(classified.transactions, 1, "só pagamentos classificados como comerciais entram na receita");
assert.equal(classified.testTransactions, 1, "pagamentos Sandbox ficam classificados como teste");
assert.equal(classified.unclassifiedTransactions, 1, "registos antigos sem classificação ficam fora da receita");
assert.equal(classified.unactivatedTransactions, 1, "pagamentos sem activação não entram na receita de subscrições");
const refunds = metrics.refunds([
  { id: "r1", status: "refunded", currency: "MZN", commercialClass: "commercial", amount: "50.00" },
  { id: "r2", status: "refunded", currency: "MZN", commercialClass: "test", amount: "1.00" }
]);
assert.equal(refunds.transactions, 1);
assert.equal(refunds.gross, "50.00");
assert.deepEqual(metrics.comparison(12000, 10000), { differenceCents: 2000, percentage: 20 });
console.log("testar-admin-metrics: OK");
