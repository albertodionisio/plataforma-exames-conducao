#!/usr/bin/env node
"use strict";
// GER-037: contrato HTTP da API de sincronização, com dependências simuladas.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "api/sync/state.js"), "utf8");
const db = {};
const calls = { readUid: null, writeUid: null, payload: null };
const lib = {
  json(res, status, body) {
    res.status(status).setHeader("Cache-Control", "no-store").json(body);
  },
  async authenticatedUser(req) {
    if (req.headers.authorization !== "Bearer valid-token") {
      const error = new Error("Inicia sessão para continuar.");
      error.status = 401;
      throw error;
    }
    return { uid: "uid-from-token" };
  },
  getDb() { return db; },
  async readRawBody(req) { return req.raw || Buffer.from("{}"); },
  parseJson(raw) {
    try { return JSON.parse(raw.toString("utf8")); }
    catch (_) { const error = new Error("JSON inválido."); error.status = 400; throw error; }
  },
  safeError(error) { return error && error.status ? error.status : 503; }
};
const sync = {
  MAX_BODY: 24 * 1024,
  async ler(actualDb, uid) {
    assert.equal(actualDb, db);
    calls.readUid = uid;
    return { progress: {}, history: [], last: null, finished: {} };
  },
  async aplicar(actualDb, uid, payload) {
    assert.equal(actualDb, db);
    calls.writeUid = uid;
    calls.payload = payload;
    return { status: 200, body: { ok: true } };
  }
};
const context = {
  module: { exports: {} },
  require(name) {
    if (name === "../../lib/epay") return lib;
    if (name === "../../lib/sync") return sync;
    throw new Error("Dependência inesperada: " + name);
  },
  console: { error() {} },
  Buffer
};
vm.runInNewContext(source, context);
const handler = context.module.exports;

function responseMock() {
  return {
    statusCode: 0, headers: {}, body: null,
    status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name] = value; return this; },
    json(body) { this.body = body; return this; }
  };
}
(async () => {
  let res = responseMock();
  await handler({ method: "GET", headers: { authorization: "Bearer valid-token" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(calls.readUid, "uid-from-token", "GET deve ler apenas o UID validado pelo token");
  assert.equal(res.headers["Cache-Control"], "no-store");

  res = responseMock();
  await handler({ method: "POST", headers: { authorization: "Bearer valid-token" },
    raw: Buffer.from(JSON.stringify({ type: "progress", uid: "uid-injected", n: 1 })) }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(calls.writeUid, "uid-from-token", "POST não pode aceitar UID indicado no corpo");
  assert.equal(calls.payload.uid, "uid-injected", "o teste deve provar que o corpo foi recebido sem controlar o UID proprietário");

  const writesBeforeOversize = calls.writeUid;
  res = responseMock();
  await handler({ method: "POST", headers: { authorization: "Bearer valid-token" },
    raw: Buffer.alloc(sync.MAX_BODY + 1) }, res);
  assert.equal(res.statusCode, 413, "corpos acima do limite devem ser rejeitados");
  assert.equal(calls.writeUid, writesBeforeOversize, "um corpo demasiado grande não pode chegar à lógica de escrita");

  res = responseMock();
  await handler({ method: "DELETE", headers: {} }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "GET, POST");

  res = responseMock();
  await handler({ method: "GET", headers: {} }, res);
  assert.equal(res.statusCode, 401, "sem token válido, a API deve rejeitar o pedido");
  assert.equal(calls.readUid, "uid-from-token", "um pedido não autenticado não pode chegar à leitura");

  res = responseMock();
  await handler({ method: "POST", headers: { authorization: "Bearer valid-token" },
    raw: Buffer.from("{inválido") }, res);
  assert.equal(res.statusCode, 400, "JSON malformado deve ser rejeitado");

  console.log("testar-sync-api: OK");
})().catch(error => { console.error(error); process.exit(1); });
