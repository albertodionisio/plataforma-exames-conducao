#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "..", "lib/admin.js"), "utf8");
const envOriginal = process.env.ADMIN_OWNER_UID;
let authenticatedUid = "owner-uid";
const epay = { async authenticatedUser(req) {
  if (req.headers.authorization !== "Bearer valid-token") {
    const error = new Error("Sessão inválida."); error.status = 401; throw error;
  }
  return { uid: authenticatedUid };
} };
const context = { module: { exports: {} }, require(name) {
  if (name === "./epay") return epay;
  throw new Error("Dependência inesperada: " + name);
}, process: { env: {} } };
vm.runInNewContext(source, context);
const admin = context.module.exports;
(async () => {
  delete process.env.ADMIN_OWNER_UID;
  await assert.rejects(() => admin.authenticatedOwner({ headers: {} }), e => e.status === 503);
  process.env.ADMIN_OWNER_UID = "owner-uid";
  context.process.env.ADMIN_OWNER_UID = "owner-uid";
  await assert.rejects(() => admin.authenticatedOwner({ headers: {} }), e => e.status === 401);
  assert.deepEqual(await admin.authenticatedOwner({ headers: { authorization: "Bearer valid-token" } }), { uid: "owner-uid" });
  authenticatedUid = "normal-user";
  await assert.rejects(() => admin.authenticatedOwner({ headers: { authorization: "Bearer valid-token" } }), e => e.status === 403);
  if (envOriginal === undefined) delete process.env.ADMIN_OWNER_UID; else process.env.ADMIN_OWNER_UID = envOriginal;
  console.log("testar-admin-auth: OK");
})().catch(error => { console.error(error); process.exit(1); });
