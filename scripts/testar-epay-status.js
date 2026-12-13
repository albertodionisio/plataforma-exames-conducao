#!/usr/bin/env node
"use strict";
// Testa a consulta de estado e a recuperação de activação do checkout sem chamadas externas.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "api/payments/status.js"), "utf8");
const id = "123e4567-e89b-42d3-a456-426614174000";
let saved = null;
let authenticatedUid = "uid-account";
let providerResult = { id: "provider-1", status: "pending" };
let providerCalls = [];
let activationResult = { matched: true };
let reads = 0;

const ref = {
  async get() {
    reads++;
    const value = saved && { ...saved };
    return { exists: !!value, data: () => value && { ...value } };
  }
};
const db = {
  collection(name) {
    assert.equal(name, "payment_transactions");
    return { doc(key) { assert.equal(key, id); return ref; } };
  }
};
const lib = {
  json(res, status, body) { res.statusCode = status; res.body = body; return res; },
  async authenticatedUser(req) {
    if (req.headers.authorization !== "Bearer valid-token") {
      const error = new Error("Inicia sessão para continuar.");
      error.status = 401;
      throw error;
    }
    return { uid: authenticatedUid };
  },
  getDb() { return db; },
  accountUidFromTransaction(transaction) {
    if (!transaction || typeof transaction.uid !== "string") return null;
    if (transaction.accountUid != null && transaction.accountUid !== transaction.uid) return null;
    return transaction.accountUid || transaction.uid;
  },
  async epayRequest(pathname, options) {
    providerCalls.push({ pathname, options });
    return { ...providerResult };
  },
  async applyProviderPayment(actualDb, payment) {
    assert.equal(actualDb, db);
    if (!activationResult.matched) return activationResult;
    saved = { ...saved, status: payment.status, subscriptionActivated: true };
    return activationResult;
  },
  safeError(error) { return error && error.status ? error.status : 503; }
};
const context = {
  module: { exports: {} },
  require(name) {
    if (name === "../../lib/epay") return lib;
    throw new Error("Dependência inesperada: " + name);
  },
  console: { error() {} }
};
vm.runInNewContext(source, context);
const handler = context.module.exports;

function response() {
  return {
    statusCode: 0, headers: {}, body: null,
    status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name] = value; return this; },
    json(body) { this.body = body; return this; }
  };
}
function request(method = "GET", token = "Bearer valid-token") {
  return { method, headers: { authorization: token }, query: { transactionId: id } };
}
function seed(extra = {}) {
  saved = {
    uid: "uid-account", accountUid: "uid-account", status: "pending",
    planName: "Mensal Completo", providerPaymentId: "provider-1",
    subscriptionActivated: false, ...extra
  };
  reads = 0;
  providerCalls = [];
  providerResult = { id: "provider-1", status: "paid" };
  activationResult = { matched: true };
}

(async () => {
  let res = response();
  await handler(request("POST"), res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "GET");

  res = response();
  await handler({ method: "GET", headers: { authorization: "Bearer valid-token" }, query: { transactionId: "inválido" } }, res);
  assert.equal(res.statusCode, 400);

  seed();
  saved = null;
  res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 404);
  assert.equal(providerCalls.length, 0);

  seed({ uid: "uid-outra-conta", accountUid: "uid-outra-conta" });
  res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 404, "uma conta não pode consultar transacções de outra conta");
  assert.equal(providerCalls.length, 0);

  authenticatedUid = "uid-account";
  seed({ subscriptionActivated: true, status: "paid" });
  res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.subscriptionActivated, true);
  assert.equal(res.body.activationPending, false);
  assert.equal(providerCalls.length, 0, "uma transacção já activada não deve consultar novamente o fornecedor");

  seed();
  res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.status, "paid");
  assert.equal(res.body.subscriptionActivated, true);
  assert.equal(res.body.activationPending, false);
  assert.equal(providerCalls.length, 1);
  assert.equal(providerCalls[0].pathname, "/payments/provider-1");
  assert.equal(reads, 2, "depois da activação, o estado deve ser relido no Firestore");

  seed();
  activationResult = { matched: false };
  res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 409, "dados divergentes do fornecedor não podem activar a subscrição");
  assert.equal(res.body.error, "Os dados devolvidos pela ePay não correspondem ao pedido.");

  seed({ providerPaymentId: null, status: "creating" });
  res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.subscriptionActivated, false);
  assert.equal(providerCalls.length, 0, "sem identificador do fornecedor não pode haver consulta externa");

  seed();
  res = response();
  await handler(request("GET", "Bearer inválido"), res);
  assert.equal(res.statusCode, 401);

  console.log("testar-epay-status: OK");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
