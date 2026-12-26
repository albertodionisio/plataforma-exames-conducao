"use strict";
const assert = require("node:assert/strict");
const analytics = require("../lib/admin-analytics");
const app = require("node:fs").readFileSync("app.js", "utf8");
const DAY = 86400000;
const start = 2000000000000;
const period = { start, end: start + 7 * DAY, duration: 7 * DAY, mode: "7d" };
const users = [
  { createdAt: new Date(start + DAY) },
  { createdAt: new Date(start + 2 * DAY) },
  { createdAt: new Date(start - 6 * DAY) },
  { createdAt: new Date(start - 5 * DAY) },
  { createdAt: new Date(start - 4 * DAY) }
];
const payments = [
  { id: "p1", status: "paid", currency: "MZN", commercialClass: "commercial", amount: "80.00", providerFee: "6.00", providerNetAmount: "74.00", paidAt: new Date(start + DAY), subscriptionActivated: true },
  { id: "p2", status: "paid", currency: "MZN", commercialClass: "commercial", amount: "50.00", paidAt: new Date(start + 2 * DAY), subscriptionActivated: false },
  { id: "p3", status: "paid", currency: "MZN", commercialClass: "commercial", amount: "80.00", providerFee: "6.00", providerNetAmount: "74.00", paidAt: new Date(start - 6 * DAY), subscriptionActivated: true },
  { id: "p4", status: "paid", currency: "MZN", commercialClass: "commercial", amount: "50.00", providerFee: "4.00", providerNetAmount: "46.00", paidAt: new Date(start - 5 * DAY), subscriptionActivated: true },
  { id: "p5", status: "paid", currency: "MZN", commercialClass: "commercial", amount: "30.00", paidAt: new Date(start - 4 * DAY), subscriptionActivated: false },
  { id: "p6", status: "paid", currency: "USD", commercialClass: "commercial", amount: "999.00", paidAt: new Date(start + 3 * DAY), subscriptionActivated: false },
  { id: "p7", status: "paid", currency: "MZN", commercialClass: "commercial", amount: "20.00", paidAt: new Date(start + 4 * DAY), subscriptionActivated: true }
];
const refunds = [
  { id: "r1", status: "refunded", currency: "MZN", commercialClass: "commercial", amount: "50.00", refundedAt: new Date(start + 3 * DAY) },
  { id: "r2", status: "refunded", currency: "MZN", commercialClass: "test", amount: "1.00", refundedAt: new Date(start + 3 * DAY) }
];
const attempts = [
  { id: "a1", status: "paid", currency: "MZN", commercialClass: "commercial", createdAt: new Date(start + DAY), paidAt: new Date(start + DAY) },
  { id: "a2", status: "failed", currency: "MZN", commercialClass: "commercial", createdAt: new Date(start + 2 * DAY) },
  { id: "a3", status: "refunded", currency: "MZN", commercialClass: "commercial", createdAt: new Date(start + 3 * DAY), paidAt: new Date(start + 3 * DAY) },
  { id: "a4", status: "cancelled", currency: "MZN", commercialClass: "commercial", createdAt: new Date(start + 4 * DAY) },
  { id: "a5", status: "failed", currency: "MZN", commercialClass: "test", createdAt: new Date(start + 5 * DAY) }
];
const result = analytics.buildAnalytics(users, payments, period, refunds, attempts);
const sum = series => series.reduce((total, point) => total + point.value, 0);
assert.equal(sum(result.users.series), 2, "a série de utilizadores deve contar os novos registos do período");
assert.equal(result.users.comparison.current, 2);
assert.equal(result.users.comparison.previous, 3);
assert.equal(result.users.comparison.percentage, -33.33);
assert.equal(sum(result.subscriptions.series), 1, "a série de assinaturas só deve contar pagamentos que activaram uma subscrição");
assert.equal(result.subscriptions.comparison.previous, 2, "as renovações pagas e activadas no período anterior também contam");
assert.equal(sum(result.payments.series), 3, "a série de pagamentos deve contar apenas pagamentos comerciais confirmados em MZN");
assert.equal(sum(result.revenue.series), 100, "a série de receita deve excluir pagamentos não activados e noutra moeda");
assert.notEqual(sum(result.subscriptions.series), sum(result.payments.series), "assinaturas e pagamentos não devem ser gráficos duplicados");
assert.equal(sum(result.revenue.series), 100, "a receita deve somar apenas pagamentos comerciais activados");
assert.equal(result.revenue.comparison.previous, 130);
assert.equal(result.revenue.epayFee, null, "não mostrar taxa parcial como se fosse total reconciliado");
assert.equal(result.revenue.epayNetAmount, null, "não mostrar líquido parcial como se fosse total reconciliado");
assert.equal(result.revenue.financialsReconciled, false);
assert.equal(result.refunds.transactions, 1);
assert.equal(sum(result.refunds.series), 1);
assert.equal(sum(result.refunds.amountSeries), 50);
assert.equal(result.approvalRate.attempts, 4);
assert.equal(result.approvalRate.approved, 2);
assert.equal(result.approvalRate.percentage, 50);
assert.deepEqual(result.approvalRate.series.map(point => point.value), [100, 0, 100, 0], "a série diária deve conter percentagens apenas dos dias com tentativas comerciais");
const down = analytics.buildAnalytics(
  [{ createdAt: new Date(start - DAY) }, { createdAt: new Date(start - 2 * DAY) }],
  [],
  period
);
assert.equal(sum(down.users.series), 0, "a linha deve permanecer com zero no período sem novos utilizadores");
assert.equal(down.users.comparison.percentage, -100, "a comparação deve mostrar a descida de 100%");
assert.match(app, /comparacao\.previous\)>0/, "o gráfico deve continuar visível como linha a zero quando o período anterior tinha actividade");
const empty = analytics.buildAnalytics([], [], period);
assert.equal(empty.users, undefined, "não desenhar a série de utilizadores quando os dois períodos não têm registos");
console.log("testar-admin-analytics: OK — séries independentes, tendências, comparações e receita bruta reconciliada.");
