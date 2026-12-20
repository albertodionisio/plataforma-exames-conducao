#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const metrics = require("../lib/admin-metrics");
const period = metrics.parsePeriod({ period: "7d" }, 2000000000000);
assert.equal(period.duration, 7 * 86400000);
assert.throws(() => metrics.parsePeriod({ period: "custom", from: "2026-12-20", to: "2026-12-19" }, 2000000000000), /inválido/);
assert.equal(metrics.amountToCents("50.00"), 5000);
assert.equal(metrics.amountToCents("1.005"), null);
const total = metrics.revenue([
  { id: "a", status: "paid", currency: "MZN", amount: "50.00", providerFee: "4.00", providerNetAmount: "46.00", externalReference: "ref-a" },
  { id: "b", status: "paid", currency: "MZN", amount: "50.00", providerFee: "4.00", providerNetAmount: "46.00", externalReference: "ref-a" },
  { id: "c", status: "pending", currency: "MZN", amount: "150.00", externalReference: "ref-c" },
  { id: "d", status: "paid", currency: "USD", amount: "100.00", externalReference: "ref-d" },
  { id: "e", status: "paid", currency: "MZN", amount: "150.00", providerFee: "12.00", providerNetAmount: "138.00", externalReference: "ref-e" }
]);
assert.equal(total.transactions, 2);
assert.equal(total.grossCents, 20000);
assert.equal(total.feeCents, 1600);
assert.equal(total.netCents, 18400);
assert.equal(total.transactionsWithFee, 2);
assert.equal(total.transactionsWithNet, 2);
assert.equal(total.financialsReconciled, true);
const incomplete = metrics.revenue([{ id: "old", status: "paid", currency: "MZN", amount: "50.00" }]);
assert.equal(incomplete.feeCents, 0, "não estimar taxa quando a ePay não a forneceu");
assert.equal(incomplete.netCents, 0, "não estimar líquido quando a ePay não o forneceu");
assert.equal(incomplete.financialsReconciled, false);
assert.deepEqual(metrics.comparison(12000, 10000), { differenceCents: 2000, percentage: 20 });
console.log("testar-admin-metrics: OK");
