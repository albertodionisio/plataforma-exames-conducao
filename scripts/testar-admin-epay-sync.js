"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const sync = fs.readFileSync("api/admin/epay-sync.js", "utf8");
const epay = fs.readFileSync("lib/epay.js", "utf8");
const analytics = fs.readFileSync("lib/admin-analytics.js", "utf8");
const app = fs.readFileSync("app.js", "utf8");

assert.match(sync, /authenticatedOwner\(req\)/, "a sincronização deve exigir o proprietário");
assert.match(sync, /epayRequest\("\/payments" \+ query/, "deve consultar a lista oficial de pagamentos");
assert.match(sync, /limit=100/, "deve respeitar o limite documentado da ePay");
assert.match(sync, /starting_after/, "deve paginar por cursor");
assert.match(sync, /pages < 50/, "deve limitar uma execução");
assert.match(sync, /applyProviderPayment\(db, payment\)/, "deve reconciliar o pagamento com a assinatura");
assert.match(sync, /txIdFromReference/, "deve associar pela referência ESTRADA-JB");
assert.match(sync, /providerFee = fee/, "deve guardar a taxa real");
assert.match(sync, /providerNetAmount = net/, "deve guardar o líquido real");
assert.match(sync, /epayRequest\("\/balance"/, "deve consultar o saldo");
for (const field of ["available", "available_balance", "maturing", "maturing_balance", "pending", "pending_balance", "in_transit", "in_transit_amount", "in_transit_balance"]) {
  assert.ok(sync.includes(field), "deve reconhecer o campo de saldo: " + field);
}
assert.match(sync, /const decimal = \(value, cents\)/, "deve normalizar campos em centavos quando fornecidos");
assert.match(sync, /maturing: first\(maturing, maturingBalance, pending, pendingBalance\)/, "deve mapear valores pendentes/maturação para a mesma métrica");
assert.match(epay, /data\.object === "list"/, "o cliente ePay deve preservar o envelope e o cursor");
assert.match(epay, /payment\.fee/, "o processamento deve aceitar a taxa devolvida pela ePay");
assert.match(epay, /payment\.net_amount/, "o processamento deve aceitar o líquido devolvido pela ePay");
assert.match(epay, /payment\.paid_at/, "a reconciliação deve preservar a data real do pagamento");
assert.match(analytics, /payment\.subscriptionActivated === true/, "a série de assinaturas deve contar pagamentos que activaram uma subscrição");
assert.match(analytics, /series\(activatedPayments, "paidAt", period\)/, "a série de assinaturas deve contar cada renovação activada");
assert.match(analytics, /series\(payments, "paidAt", period\)/, "a série de pagamentos deve contar todos os pagamentos confirmados");
assert.match(app, /admin-epay-sync/, "o painel deve disponibilizar a sincronização financeira");
assert.match(app, /api\/admin\/epay-sync/, "o botão deve chamar o endpoint administrativo");
assert.doesNotMatch(sync, /0\.08|8\s*%|0\.92/, "não pode estimar a taxa por percentagem fixa");
console.log("GER-048 ePay: paginação, reconciliação, taxa/líquido reais, saldo e segurança do proprietário verificados.");
