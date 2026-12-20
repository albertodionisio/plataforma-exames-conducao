#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "..", "api/admin/list.js"), "utf8");

const datasets = {
  users: [
    { id: "u3", data: { email: "carla@example.com", displayName: "Carla", createdAt: new Date("2026-12-03T00:00:00Z") } },
    { id: "u2", data: { email: "bruno@example.com", displayName: "Bruno", createdAt: new Date("2026-12-02T00:00:00Z") } },
    { id: "u1", data: { email: "ana@example.com", displayName: "Ana", createdAt: new Date("2026-12-01T00:00:00Z") } }
  ],
  subscriptions: [
    { id: "u2", data: { uid: "u2", planCode: "mensal-completo", status: "active", startsAt: new Date("2026-12-02T00:00:00Z"), updatedAt: new Date("2026-12-02T00:00:00Z") } }
  ],
  payment_transactions: [
    { id: "pay-1", data: { uid: "u2", planCode: "mensal-completo", status: "paid", amount: "150.00", currency: "MZN", providerFee: "0.00", providerNetAmount: "150.00", createdAt: new Date("2026-12-02T00:00:00Z") } }
  ]
};
function snapshot(record) { return { id: record.id, exists: !!record, data: () => record.data }; }
function makeCollection(name) {
  const records = datasets[name] || [];
  return {
    doc(id) {
      const record = records.find(item => item.id === id);
      return { get: async () => record ? snapshot(record) : { exists: false } };
    },
    orderBy(field) {
      let after = null, take = 25;
      const query = {
        startAfter(doc) { after = doc.id; return query; },
        limit(value) { take = value; return query; },
        async get() {
          let sorted = records.slice().sort((a,b) => b.data[field] - a.data[field]);
          if (after) sorted = sorted.slice(sorted.findIndex(x => x.id === after) + 1);
          return { docs: sorted.slice(0, take).map(snapshot) };
        }
      };
      return query;
    }
  };
}
let allow = true;
const db = { collection(name) { assert.ok(datasets[name]); return makeCollection(name); } };
const epay = {
  getDb() { return db; },
  json(res, status, body) { res.statusCode = status; res.body = body; return body; },
  safeError(error) { return error.status || 500; }
};
const admin = { async authenticatedOwner() { if (!allow) { const e = new Error("deny"); e.status = 403; throw e; } } };
const context = { module: { exports: {} }, require(name) {
  if (name === "../../lib/epay") return epay;
  if (name === "../../lib/admin") return admin;
  throw new Error("Unexpected dependency " + name);
}, console };
vm.runInNewContext(source, context);
const handler = context.module.exports;
function response() { return { setHeader() {} }; }
(async () => {
  let res = response();
  await handler({ method: "GET", query: { resource: "users", limit: "2" } }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(Array.from(res.body.items, x => x.uid), ["u3", "u2"]);
  assert.equal(res.body.hasMore, true);
  assert.equal(res.body.nextCursor, "u2");

  res = response();
  await handler({ method: "GET", query: { resource: "users", limit: "2", cursor: "u2" } }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(Array.from(res.body.items, x => x.uid), ["u1"]);
  assert.equal(res.body.hasMore, false);

  res = response();
  await handler({ method: "GET", query: { resource: "users", search: "ANA" } }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(Array.from(res.body.items, x => x.email), ["ana@example.com"]);

  res = response();
  await handler({ method: "GET", query: { resource: "users", id: "u2" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.item.displayName, "Bruno");

  res = response();
  await handler({ method: "GET", query: { resource: "subscriptions", id: "u2" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.item.planCode, "mensal-completo");

  res = response();
  await handler({ method: "GET", query: { resource: "payments", id: "pay-1" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.item.providerFee, "0.00");
  assert.equal(res.body.item.providerNetAmount, "150.00");

  res = response();
  await handler({ method: "GET", query: { resource: "users", limit: "101" } }, res);
  assert.equal(res.statusCode, 400);

  allow = false;
  res = response();
  await handler({ method: "GET", query: { resource: "users" } }, res);
  assert.equal(res.statusCode, 403);
  console.log("testar-admin-list: OK");
})().catch(error => { console.error(error); process.exit(1); });
