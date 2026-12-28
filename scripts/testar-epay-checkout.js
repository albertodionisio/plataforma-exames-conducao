#!/usr/bin/env node
"use strict";
// Testa o endpoint de checkout e a repetição idempotente sem chamadas externas.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "api/payments/create.js"), "utf8");
const store = new Map();
const providerCalls = [];
const providerResults = [];
const db = {
  collection(name) {
    assert.equal(name, "payment_transactions");
    return { doc(id) {
      return {
        id,
        async update(patch) { store.set(id, { ...store.get(id), ...patch }); }
      };
    } };
  },
  async runTransaction(work) {
    const tx = {
      async get(ref) {
        const value = store.get(ref.id);
        return { exists: value !== undefined, data: () => value && { ...value } };
      },
      create(ref, value) { store.set(ref.id, { ...value }); },
      update(ref, patch) { store.set(ref.id, { ...store.get(ref.id), ...patch }); }
    };
    return work(tx);
  }
};
const plans = {
  weekly_basic: { name: "Semanal Básico", description: "Plano teste", amount: 50, days: 7, graceDays: 0, exams: 25 },
  weekly_full: { name: "Semanal Completo", description: "Plano completo teste", amount: 80, days: 7, graceDays: 0, exams: 51 }
};
const lib = {
  PLANS: plans,
  async authenticatedUser(req) {
    if (req.headers.authorization !== "Bearer valid-token") {
      const error = new Error("Inicia sessão para continuar.");
      error.status = 401;
      throw error;
    }
    return { uid: "uid-from-token" };
  },
  checkoutTransactionId(uid, key) { return "tx-" + uid + "-" + key.slice(-12); },
  getDb() { return db; },
  serverTimestamp() { return new Date(); },
  epayEnvironment() { return "sandbox"; },
  commercialClassForTransaction(data) { return data.providerEnvironment === "sandbox" ? { commercialClass: "test", commercialClassificationReason: "sandbox_environment" } : { commercialClass: "commercial", commercialClassificationReason: "live_plan_and_amount_match" }; },
  baseUrl() { return "https://estrada-jb.onrender.com"; },
  epayCallbackUrl() { return "https://estrada-jb-api.onrender.com/api/payments/callback"; },
  async epayRequest(pathname, options) {
    providerCalls.push({ pathname, headers: { ...options.headers }, body: JSON.parse(options.body) });
    const result = providerResults.length ? providerResults.shift() : null;
    if (result instanceof Error) throw result;
    return result || { id: "provider-payment-" + providerCalls.length,
      payment_url: "https://checkout.example/pay/" + providerCalls.length, status: "pending" };
  },
  async applyProviderPayment() { return { matched: true }; },
  json(res, status, body) { res.statusCode = status; res.body = body; return res; },
  safeError(error) { return error && error.status ? error.status : 502; }
};
const context = {
  module: { exports: {} },
  require(name) {
    if (name === "../../lib/epay") return lib;
    throw new Error("Dependência inesperada: " + name);
  },
  console: { error() {} },
  process: { env: {} }
};
vm.runInNewContext(source, context);
const handler = context.module.exports;

function response() { return { statusCode: 0, body: null }; }
function request(key, planCode, spoofedUid) {
  return { method: "POST",
    headers: { authorization: "Bearer valid-token", "idempotency-key": key },
    body: { planCode, uid: spoofedUid || "uid-injectado" } };
}
function uuid(last) { return "123e4567-e89b-42d3-a456-" + last.padStart(12, "0"); }
function seed(key, planCode, status, updatedAt) {
  const id = lib.checkoutTransactionId("uid-from-token", key);
  store.set(id, {
    uid: "uid-from-token", accountUid: "uid-from-token", planCode,
    planName: plans[planCode].name, exams: plans[planCode].exams,
    amount: plans[planCode].amount.toFixed(2), currency: "MZN",
    durationDays: plans[planCode].days, graceDays: plans[planCode].graceDays,
    status, provider: "epay", providerEnvironment: "sandbox",
    externalReference: "estrada_" + id, idempotencyKey: key,
    updatedAt: { toMillis: () => updatedAt.getTime() }
  });
  return id;
}

(async () => {
  const key1 = uuid("000000000001");
  let res = response();
  await handler(request(key1, "weekly_basic", "uid-de-outra-pessoa"), res);
  assert.equal(res.statusCode, 201, "o primeiro checkout deve criar o pagamento");
  const id1 = lib.checkoutTransactionId("uid-from-token", key1);
  const saved1 = store.get(id1);
  assert.equal(saved1.uid, "uid-from-token", "o beneficiário deve vir do token, não do corpo");
  assert.equal(saved1.accountUid, "uid-from-token");
  assert.equal(saved1.providerEnvironment, "sandbox");
  assert.equal(saved1.commercialClass, "test", "checkouts Sandbox devem ser classificados como testes");
  assert.equal(providerCalls.length, 1);
  assert.equal(providerCalls[0].headers["Idempotency-Key"], id1);
  assert.equal(providerCalls[0].body.external_reference, "estrada_" + id1);

  res = response();
  await handler(request(key1, "weekly_basic"), res);
  assert.equal(res.statusCode, 200, "repetir uma chave com checkout criado deve devolver o mesmo pagamento");
  assert.equal(res.body.transactionId, id1);
  assert.equal(providerCalls.length, 1, "repetição não pode criar outro pagamento no fornecedor");

  res = response();
  await handler(request(key1, "weekly_full"), res);
  assert.equal(res.statusCode, 409, "a mesma chave não pode ser reutilizada para outro plano");
  assert.equal(providerCalls.length, 1);

  const key2 = uuid("000000000002");
  const id2 = seed(key2, "weekly_basic", "failed", new Date());
  providerResults.push(new Error("timeout simulado"));
  res = response();
  await handler(request(key2, "weekly_basic"), res);
  assert.equal(res.statusCode, 502, "uma falha temporária deve ser apresentada sem expor detalhes do fornecedor");
  assert.equal(store.get(id2).status, "failed", "uma falha deve permitir retry posterior");
  const callsBeforeRetry = providerCalls.length;
  providerResults.push({ id: "provider-retry", payment_url: "https://checkout.example/retry", status: "pending" });
  res = response();
  await handler(request(key2, "weekly_basic"), res);
  assert.equal(res.statusCode, 201, "a mesma chave deve poder repetir uma transacção falhada");
  assert.equal(providerCalls.length, callsBeforeRetry + 1);
  assert.equal(providerCalls.at(-1).headers["Idempotency-Key"], id2, "o retry deve conservar a chave do fornecedor");
  assert.equal(providerCalls.at(-1).body.external_reference, "estrada_" + id2, "o retry deve conservar a referência externa");

  const key3 = uuid("000000000003");
  const id3 = seed(key3, "weekly_basic", "creating", new Date(Date.now() - 121000));
  res = response();
  await handler(request(key3, "weekly_basic"), res);
  assert.equal(res.statusCode, 201, "um estado creating parado há mais de dois minutos deve permitir retry");
  assert.equal(providerCalls.at(-1).headers["Idempotency-Key"], id3);

  const key4 = uuid("000000000004");
  seed(key4, "weekly_basic", "creating", new Date(Date.now() - 1000));
  const callsBeforePending = providerCalls.length;
  res = response();
  await handler(request(key4, "weekly_basic"), res);
  assert.equal(res.statusCode, 409, "um checkout ainda recente em creating não pode iniciar outro pedido");
  assert.equal(providerCalls.length, callsBeforePending, "o estado creating recente não deve chamar a ePay");

  console.log("testar-epay-checkout: OK");
})().catch(error => { console.error(error); process.exit(1); });
