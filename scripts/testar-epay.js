#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const lib = require("../lib/epay");
const raw = Buffer.from(JSON.stringify({ external_reference: "estrada_123e4567-e89b-12d3-a456-426614174000", status: "paid", amount: "50.00", currency: "MZN" }));
const apiSecret = "sk_test_example_secret_for_unit_tests";
const whSecret = "whsec_example_secret_for_unit_tests";
const sig = crypto.createHmac("sha256", apiSecret).update(raw).digest("hex");
const t = String(Math.floor(Date.now()/1000));
const whSig = "t=" + t + ",v1=" + crypto.createHmac("sha256", whSecret).update(t + ".").update(raw).digest("hex");
assert.equal(lib.verifyPaymentCallback(raw, sig, apiSecret), true);
assert.equal(lib.verifyPaymentCallback(raw, sig, "wrong"), false);
assert.equal(lib.verifyStoreWebhook(raw, whSig, whSecret), true);
assert.equal(lib.verifyStoreWebhook(raw, whSig, "wrong"), false);
assert.equal(lib.verifyStoreWebhook(raw, whSig, whSecret, Number(t)+301), false);
// O retorno do checkout deve preservar o hostname que o browser utilizou,
 // e nunca confiar no hostname efémero VERCEL_URL quando existe Host estável.
const envAnterior = {
  APP_BASE_URL: process.env.APP_BASE_URL,
  VERCEL_ENV: process.env.VERCEL_ENV,
  VERCEL_URL: process.env.VERCEL_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL
};
delete process.env.APP_BASE_URL;
process.env.VERCEL_ENV = "preview";
process.env.VERCEL_URL = "plataforma-exames-conducao-q5fj96ik1-jjb18.vercel.app";
assert.equal(lib.baseUrl({ headers: { host: "plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app" } }),
  "https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app",
  "o retorno deve usar o alias estável da sessão, não o deployment efémero");
assert.equal(lib.baseUrl({ headers: { host: "plataforma-exames-conducao-q5fj96ik1-jjb18.vercel.app" } }),
  "https://plataforma-exames-conducao-q5fj96ik1-jjb18.vercel.app",
  "os hosts de Preview do próprio projecto continuam permitidos");
assert.throws(() => lib.baseUrl({ headers: { host: "dominio-malicioso.example" } }), /não autorizado/,
  "um Host externo não pode controlar o return_url");
process.env.VERCEL_ENV = "production";
process.env.VERCEL_PROJECT_PRODUCTION_URL = "plataforma-exames-conducao.vercel.app";
assert.equal(lib.baseUrl({ headers: { host: "plataforma-exames-conducao-git-feature-jjb18.vercel.app" } }),
  "https://plataforma-exames-conducao.vercel.app",
  "produção deve continuar a usar o domínio oficial configurado");
for (const [key, value] of Object.entries(envAnterior)) {
  if (value === undefined) delete process.env[key]; else process.env[key] = value;
}

const envOriginal = process.env.EPAY_SECRET_KEY;
process.env.EPAY_SECRET_KEY = "sk_test_example_secret_for_unit_tests";
assert.equal(lib.epayEnvironment(), "sandbox", "a chave de teste deve identificar o ambiente Sandbox");
process.env.EPAY_SECRET_KEY = "sk_live_example_secret_for_unit_tests";
assert.equal(lib.epayEnvironment(), "live", "a chave Live deve identificar o ambiente de produção");
if (envOriginal === undefined) delete process.env.EPAY_SECRET_KEY; else process.env.EPAY_SECRET_KEY = envOriginal;

assert.equal(lib.amountToCents("50"), 5000);
assert.equal(lib.amountToCents("50.0"), 5000);
assert.equal(lib.amountToCents("150.00"), 15000);
assert.equal(lib.amountToCents("1.005"), null);
assert.equal(lib.amountToCents("-1.00"), null);
assert.equal(lib.txIdFromReference("estrada_123e4567-e89b-12d3-a456-426614174000"), "123e4567-e89b-12d3-a456-426614174000");
assert.equal(lib.txIdFromReference("estrada_bad"), null);
assert.equal(lib.accountUidFromTransaction({ uid: "conta-joao", accountUid: "conta-joao" }), "conta-joao");
assert.equal(lib.accountUidFromTransaction({ uid: "conta-joao" }), "conta-joao", "transacções anteriores continuam compatíveis");
assert.equal(lib.accountUidFromTransaction({ uid: "conta-joao", accountUid: "conta-irma" }), null, "a conta de destino não pode ser alterada para outra conta");
assert.equal(lib.accountUidFromTransaction({ accountUid: "conta-joao" }), null, "a conta destinatária tem de ter UID autenticado");
const paymentSource = fs.readFileSync(require.resolve("../lib/epay"), "utf8");
const createSource = fs.readFileSync(require.resolve("../api/payments/create"), "utf8");
assert.ok(paymentSource.includes('db.collection("subscriptions").doc(accountUid)'), "a assinatura deve ser gravada no UID da conta iniciadora");
assert.ok(createSource.includes("uid: user.uid, accountUid: user.uid"), "o UID da conta deve ser fixado antes do checkout");
assert.ok(createSource.includes("providerEnvironment,") && createSource.includes("commercialClassification"), "cada transacção deve guardar ambiente e classe comercial no checkout");
assert.ok(createSource.includes("commercialClassifiedAt"), "a classificação comercial deve ter timestamp de auditoria");
assert.equal(lib.commercialClassForTransaction({planCode:"weekly_basic",amount:"2.00",providerEnvironment:"live"}).commercialClass,"commercial");
assert.equal(lib.commercialClassForTransaction({planCode:"weekly_basic",amount:"50.00",providerEnvironment:"live"}).commercialClass,"unclassified");
assert.equal(lib.commercialClassForTransaction({planCode:"weekly_basic",amount:"2.00",providerEnvironment:"sandbox"}).commercialClass,"test");
assert.equal(lib.commercialClassForTransaction({planCode:"weekly_basic",amount:"1.00",providerEnvironment:"live"}).commercialClass,"unclassified");
assert.equal(lib.commercialClassForTransaction({planCode:"unknown",amount:"50.00",providerEnvironment:"live"}).commercialClass,"unclassified");
assert.ok(paymentSource.includes('providerEnvironment: current.providerEnvironment || "legacy_unknown"'), "a subscrição deve conservar a origem do pagamento e identificar registos antigos sem origem");
assert.doesNotMatch(paymentSource, /payment\\.phone|payer\\.phone|customer\\.phone/, "o telefone do pagador não pode determinar a conta beneficiária");

assert.equal(typeof lib.checkoutTransactionId, "function", "a biblioteca deve exportar a função usada pelo endpoint de checkout");
const chaveTeste = "123e4567-e89b-42d3-a456-426614174000";
const txDeterministica = lib.checkoutTransactionId("uid-teste", chaveTeste);
assert.match(txDeterministica, /^[a-f0-9-]{36}$/i);
assert.equal(lib.checkoutTransactionId("uid-teste", chaveTeste), txDeterministica, "a mesma conta e chave devem gerar a mesma transacção");
assert.notEqual(lib.checkoutTransactionId("outro-uid", chaveTeste), txDeterministica, "contas diferentes não podem partilhar a referência");
assert.notEqual(lib.checkoutTransactionId("uid-teste", "123e4567-e89b-42d3-a456-426614174001"), txDeterministica, "tentativas diferentes devem gerar referências diferentes");
assert.throws(() => lib.checkoutTransactionId("uid-teste", "chave-inválida"), /idempotência inválida/);
const frontendSource = fs.readFileSync(require.resolve("../public/assinaturas/planos.js"), "utf8");
assert.ok(frontendSource.includes('"Idempotency-Key": chaveIdempotencia'), "o frontend deve enviar a chave de idempotência exigida pelo endpoint");
assert.ok(frontendSource.includes("obterChaveCheckout(codigo)"), "o frontend deve reutilizar a mesma chave durante o retry");
assert.ok(frontendSource.includes('dados.subscriptionActivated === true'), "o frontend só deve anunciar activação depois da confirmação no Firestore");

assert.ok(frontendSource.includes("function estadoDaAssinatura(assinatura, uid)"), "a interface deve validar a subscrição activa e a conta beneficiária");
assert.ok(frontendSource.includes('"Mudar para " + nomeDestino'), "os cartões devem apresentar a acção de mudança quando existe plano activo");
assert.ok(frontendSource.includes('acao.textContent = estado === "EM CARÊNCIA" ? "Plano em carência" : "Plano activo"'), "o cartão do plano activo deve indicar o seu estado");
assert.deepEqual(Object.keys(lib.PLANS).sort(), ["monthly_basic","monthly_full","weekly_basic","weekly_full"].sort());
assert.equal(lib.PLANS.weekly_basic.amount, 2, "O Semanal Básico deve cobrar temporariamente 2 MT durante o teste");
assert.equal(lib.PLANS.weekly_basic.days, 7, "O Semanal Básico mantém os sete dias de validade");
assert.equal(lib.PLANS.weekly_basic.exams, 25, "O Semanal Básico mantém o acesso aos Exames 1–25");
const configSource = fs.readFileSync(require.resolve("../config.js"), "utf8");
assert.match(configSource, /nome: "Semanal Básico", preco: "2 MT", validade: "7 dias", exames: "25"/,
  "o preço público apresentado deve corresponder ao valor cobrado no servidor");
assert.equal(lib.PLANS.weekly_full.amount, 80);
assert.equal(lib.PLANS.monthly_basic.amount, 80);
assert.equal(lib.PLANS.monthly_basic.graceDays, 5);
assert.equal(lib.PLANS.monthly_full.amount, 150);
assert.equal(lib.PLANS.weekly_full.exams, 51, "Novas subscrições Semanais Completas devem registar acesso aos 51 exames");
assert.equal(lib.PLANS.monthly_full.exams, 51, "Novas subscrições Mensais Completas devem registar acesso aos 51 exames");
assert.equal(lib.PLANS.monthly_full.graceDays, 5);
assert.equal(lib.PLANS.weekly_basic.description, "ESTRADA-JB — Subscrição Semanal Básica");
assert.equal(lib.PLANS.weekly_full.description, "ESTRADA-JB — Subscrição Semanal Completa");
assert.equal(lib.PLANS.monthly_basic.description, "ESTRADA-JB — Subscrição Mensal Básica");
assert.equal(lib.PLANS.monthly_full.description, "ESTRADA-JB — Subscrição Mensal Completa");
console.log("APROVADO: ePay — HMAC, janela temporal, valores MZN, referências únicas e catálogo de planos.");
