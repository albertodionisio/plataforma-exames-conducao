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
  { id: "a", status: "paid", currency: "MZN", amount: "50.00", externalReference: "ref-a" },
  { id: "b", status: "paid", currency: "MZN", amount: "50.00", externalReference: "ref-a" },
  { id: "c", status: "pending", currency: "MZN", amount: "150.00", externalReference: "ref-c" },
  { id: "d", status: "paid", currency: "USD", amount: "100.00", externalReference: "ref-d" },
  { id: "e", status: "paid", currency: "MZN", amount: "150.00", externalReference: "ref-e" }
]);
assert.equal(total.transactions, 2);
assert.equal(total.grossCents, 20000);
assert.equal(total.feeCents, 1600);
assert.equal(total.netCents, 18400);
assert.deepEqual(metrics.comparison(12000, 10000), { differenceCents: 2000, percentage: 20 });
console.log("testar-admin-metrics: OK");
