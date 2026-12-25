#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const finance = require("../lib/admin-subscription-finance");
const result = finance.aggregate([
  { id: "a", externalReference: "ref-a", status: "paid", currency: "MZN", amount: "150.00", planCode: "mensal-completo", planName: "Mensal Completo", subscriptionActivated: true, purchaseKind: "initial", providerFee: "12.00", providerNetAmount: "138.00", paidAt: "2026-03-12T10:00:00.000Z" },
  { id: "a-duplicate", externalReference: "ref-a", status: "paid", currency: "MZN", amount: "150.00", planCode: "mensal-completo", subscriptionActivated: true, providerFee: "12.00", providerNetAmount: "138.00" },
  { id: "b", externalReference: "ref-b", status: "paid", currency: "MZN", amount: "50.00", planCode: "semanal-basico", planName: "Semanal Básico", subscriptionActivated: true, purchaseKind: "renewal", providerFee: "4.00", providerNetAmount: "46.00", paidAt: "2025-11-02T10:00:00.000Z" },
  { id: "c", status: "paid", currency: "MZN", amount: "100.00", planCode: "mensal-basico", subscriptionActivated: true },
  { id: "d", status: "paid", currency: "MZN", amount: "999.00", subscriptionActivated: false, providerFee: "1.00", providerNetAmount: "998.00" },
  { id: "e", status: "pending", currency: "MZN", amount: "100.00", subscriptionActivated: true }
]);
assert.equal(result.transactions, 3);
assert.equal(result.gross, "300.00");
assert.equal(result.fee, null, "não estima taxas quando falta um valor real");
assert.equal(result.net, null, "não estima líquido quando falta um valor real");
assert.equal(result.transactionsWithFee, 2);
assert.equal(result.unclassifiedTransactions, 1);
assert.deepEqual(result.byPurchaseKind.map(x => x.purchaseKind), ["initial", "renewal", "unclassified"]);
assert.equal(result.byPlan.length, 3);\nassert.deepEqual(result.byYear.map(row => row.year), [2025, 2026]);\nassert.equal(result.byYear.find(row => row.year === 2026).gross, "150.00");\nassert.equal(result.byYear.find(row => row.year === 2025).transactions, 1);
assert.equal(result.byPlan.find(x => x.planCode === "mensal-completo").fee, "12.00");
assert.equal(finance.amountToCents("12.345"), null);
console.log("testar-admin-subscription-finance: OK");
