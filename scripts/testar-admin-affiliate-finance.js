"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const finance = require("../lib/admin-affiliate-finance");
const app = fs.readFileSync("app.js", "utf8");
const api = fs.readFileSync("api/admin/affiliates/withdrawal.js", "utf8");

const result = finance.buildAffiliateFinance([
  { id: "c1", type: "commission", amountCents: 1500 },
  { id: "c2", type: "commission", amountCents: 2000 },
  { id: "r1", type: "commission_reversal", amountCents: -500 },
  { id: "c1", type: "commission", amountCents: 1500 },
  { id: "w1", type: "withdrawal_request", amountCents: -1000 }
], [
  { id: "pending-1", status: "pending", amountCents: 2100 },
  { id: "approved-1", status: "approved", amountCents: 3000 },
  { id: "paid-1", status: "paid", amountCents: 4200, feeCents: 882, netCents: 3318 },
  { id: "rejected-1", status: "rejected", amountCents: 1000 }
]);

assert.equal(result.currency, "MZN");
assert.equal(result.commissions.gross, "35.00", "comissões geradas devem ser somadas uma única vez");
assert.equal(result.commissions.reversed, "5.00", "reversões devem ser apresentadas em valor positivo");
assert.equal(result.commissions.net, "30.00", "comissões líquidas = geradas - reversões");
assert.equal(result.commissions.records, 3, "ignorar ledger de levantamentos e deduplicar IDs");
assert.equal(result.withdrawals.pending.count, 1);
assert.equal(result.withdrawals.pending.amount, "21.00");
assert.equal(result.withdrawals.approved.amount, "30.00");
assert.equal(result.withdrawals.paid.amount, "42.00");
assert.equal(result.withdrawals.paid.fee, "8.82");
assert.equal(result.withdrawals.paid.net, "33.18");
assert.equal(result.withdrawals.rejected.amount, "10.00");
assert.equal(result.commissions.complete, true);

const incomplete = finance.buildAffiliateFinance([], [], {
  commissionsComplete: false, reversalsComplete: false, withdrawalsComplete: false
});
assert.equal(incomplete.commissions.complete, false);
assert.equal(incomplete.coverage.withdrawalsComplete, false);

assert.ok(app.includes('["finance-center","Central Financeira","¤"]'), "separador Central Financeira");
assert.ok(app.includes('if(adminModule==="finance-center")'), "vista Central Financeira");
assert.ok(app.includes('source=adcash'), "consulta AdCash através do dispatcher existente");
assert.ok(app.includes("Não existe integração PawaPay activa/configurada"), "PawaPay não pode apresentar movimentos fictícios");
assert.ok(app.includes("Os levantamentos pendentes e aprovados são reservas/pedidos"), "não confundir reservas com pagamentos");
assert.ok(api.includes("buildAffiliateFinance"), "API administrativa agrega o ledger");
assert.ok(api.includes("authenticatedOwner"), "API permanece protegida pelo proprietário");
assert.ok(api.includes('where("createdAt", ">=", start)'), "ledger limitado ao período");
console.log("testar-admin-affiliate-finance: OK — ledger, reversões, levantamentos, cobertura e UI financeira.");
