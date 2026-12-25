"use strict";
const assert = require("node:assert/strict");
const Module = require("node:module");
const epay = require("../lib/epay");

const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === "firebase-admin") return { firestore: { FieldValue: { serverTimestamp: () => "SERVER_TIME" } } };
  return originalLoad.call(this, request, parent, isMain);
};

class FakeDb {
  constructor() { this.data = new Map(); this.sequence = 0; }
  collection(name) {
    const db = this;
    return { doc(id) {
      const key = id || "generated_" + (++db.sequence);
      return { id: key, path: name + "/" + key };
    } };
  }
  async runTransaction(fn) {
    const writes = [];
    const tx = {
      get: async ref => {
        const value = this.data.get(ref.path);
        return { exists: value !== undefined, data: () => value };
      },
      set: (ref, data) => writes.push({ kind: "set", ref, data }),
      create: (ref, data) => writes.push({ kind: "create", ref, data })
    };
    const result = await fn(tx);
    for (const write of writes) {
      if (write.kind === "create" && this.data.has(write.ref.path)) throw new Error("duplicate");
      this.data.set(write.ref.path, write.data);
    }
    return result;
  }
}

const db = new FakeDb();
epay.authenticatedUser = async req => {
  if (req.headers.authorization !== "Bearer valid") { const error = new Error("Inicia sessão."); error.status = 401; throw error; }
  return { uid: "user-1" };
};
epay.getDb = () => db;
epay.safeError = error => error.status || 500;
epay.json = (res, status, data) => { res.statusCode = status; res.data = data; return data; };
const handler = require("../lib/feedback").submit;

async function call(body, authorization) {
  const req = { method: "POST", headers: { authorization: authorization === undefined ? "Bearer valid" : authorization }, body: body || {} };
  const res = { statusCode: 200, headers: {}, status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name] = value; return this; }, json(data) { this.data = data; return this; } };
  await handler(req, res);
  return res;
}

(async function main() {
  const valid = { category: "sugestao", rating: 5, message: "Gostaria de sugerir uma melhoria para a área de exames.", privacyAccepted: true };
  const unauthorized = await call(valid, "");
  assert.equal(unauthorized.statusCode, 401);
  assert.equal((await call({ ...valid, category: "inventado" })).statusCode, 400);
  assert.equal((await call({ ...valid, message: "curto" })).statusCode, 400);
  assert.equal((await call({ ...valid, privacyAccepted: false })).statusCode, 400);
  for (let i = 0; i < 5; i++) {
    const response = await call(valid);
    assert.equal(response.statusCode, 201);
    assert.equal(response.data.ok, true);
  }
  const limited = await call(valid);
  assert.equal(limited.statusCode, 429);
  assert.equal([...db.data.keys()].filter(key => key.startsWith("user_feedback/")).length, 5);
  assert.equal([...db.data.keys()].filter(key => key.startsWith("feedback_rate_limits/")).length, 1);
  console.log("testar-feedback: OK — autenticação, validação, consentimento, persistência e limite diário.");
})().catch(error => { console.error(error); process.exitCode = 1; });
