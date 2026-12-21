#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "..", "lib/admin.js"), "utf8");
const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const stylesSource = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
assert.match(appSource, /data-action='admin-entry'>ADM; JJB/);
assert.match(appSource, /Continuar com Google/);
assert.match(appSource, /authUser\.getIdToken\(true\)/);
assert.ok(appSource.includes('if (adminMode) { authMode = "login"; registo = false; }'));
assert.ok(appSource.includes('if (h === "/entrar") {\n      adminMode = false;'));
assert.match(appSource, /api\/admin\/overview/);
assert.match(appSource, /api\/admin\/list/);
assert.doesNotMatch(appSource, /calculatedCommission8Percent|calculatedNet92Percent/);
assert.match(appSource, /data-action='admin-module' data-module='users'/);
assert.match(appSource, /data-action='admin-module' data-module='subscriptions'/);
assert.match(appSource, /data-action='admin-module' data-module='payments'/);
assert.match(appSource, /data-action='admin-module' data-module='reports'/);
assert.match(appSource, /admin-list-search/);
assert.match(appSource, /admin-list-next/);
assert.match(appSource, /admin-period-apply/);
assert.match(appSource, /admin-report-csv/);
assert.match(appSource, /Exportar relatório CSV/);
assert.doesNotMatch(appSource, /data-action='admin-module' data-module='exams'/);
assert.match(stylesSource, /\.admin-entry/);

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
  assert.equal((await admin.authenticatedOwner({ headers: { authorization: "Bearer valid-token" } })).uid, "owner-uid");
  authenticatedUid = "normal-user";
  await assert.rejects(() => admin.authenticatedOwner({ headers: { authorization: "Bearer valid-token" } }), e => e.status === 403);
  if (envOriginal === undefined) delete process.env.ADMIN_OWNER_UID; else process.env.ADMIN_OWNER_UID = envOriginal;
  console.log("testar-admin-auth: OK");
})().catch(error => { console.error(error); process.exit(1); });
