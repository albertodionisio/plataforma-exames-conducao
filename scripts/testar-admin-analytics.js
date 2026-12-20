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
  { id: "p1", status: "paid", currency: "MZN", amount: "80.00", providerFee: "6.00", providerNetAmount: "74.00", paidAt: new Date(start + DAY), subscriptionActivated: true },
  { id: "p2", status: "paid", currency: "MZN", amount: "50.00", paidAt: new Date(start + 2 * DAY), subscriptionActivated: false },
  { id: "p3", status: "paid", currency: "MZN", amount: "80.00", providerFee: "6.00", providerNetAmount: "74.00", paidAt: new Date(start - 6 * DAY), subscriptionActivated: true },
  { id: "p4", status: "paid", currency: "MZN", amount: "50.00", providerFee: "4.00", providerNetAmount: "46.00", paidAt: new Date(start - 5 * DAY), subscriptionActivated: true },
  { id: "p5", status: "paid", currency: "MZN", amount: "30.00", paidAt: new Date(start - 4 * DAY), subscriptionActivated: false },
  { id: "p6", status: "paid", currency: "USD", amount: "999.00", paidAt: new Date(start + 3 * DAY), subscriptionActivated: false }
];
const result = analytics.buildAnalytics(users, payments, period);
const sum = series => series.reduce((total, point) => total + point.value, 0);
assert.equal(sum(result.users.series), 2, "a série de utilizadores deve contar os novos registos do período");
assert.equal(result.users.comparison.current, 2);
assert.equal(result.users.comparison.previous, 3);
assert.equal(result.users.comparison.percentage, -33.33);
assert.equal(sum(result.subscriptions.series), 1, "a série de assinaturas só deve contar pagamentos que activaram uma subscrição");
assert.equal(result.subscriptions.comparison.previous, 2, "as renovações pagas e activadas no período anterior também contam");
assert.equal(sum(result.payments.series), 3, "a série de pagamentos deve contar todos os pagamentos confirmados");
assert.equal(sum(result.revenue.series), 130, "a série de receita deve excluir pagamentos noutra moeda");
assert.notEqual(sum(result.subscriptions.series), sum(result.payments.series), "assinaturas e pagamentos não devem ser gráficos duplicados");
assert.equal(sum(result.revenue.series), 130, "a receita deve somar o valor bruto confirmado");
assert.equal(result.revenue.comparison.previous, 160);
assert.equal(result.revenue.epayFee, null, "não mostrar taxa parcial como se fosse total reconciliado");
assert.equal(result.revenue.epayNetAmount, null, "não mostrar líquido parcial como se fosse total reconciliado");
assert.equal(result.revenue.financialsReconciled, false);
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
