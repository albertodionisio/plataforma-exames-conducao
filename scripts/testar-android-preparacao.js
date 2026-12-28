#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const ler = p => fs.readFileSync(path.join(root, p), "utf8");
const manifest = JSON.parse(ler("manifest.webmanifest"));
const render = ler("render.yaml");
const guide = ler("docs/android/GUIA-GERAR-APK.md");
const strategy = ler("docs/android/ESTRATEGIA-EMPACOTAMENTO.md");
const serviceWorker = ler("service-worker.js");
const assetlinks = JSON.parse(ler("public/well-known/assetlinks.json"));
const { gerar } = require("./gerar-assetlinks.js");
assert.equal(manifest.id, "/");
assert.equal(manifest.start_url, "/");
assert.equal(manifest.scope, "/");
assert.equal(manifest.orientation, "any");
assert.match(guide, /https:\/\/estrada-jb\.onrender\.com/);
assert.match(guide, /mz\.estradajb\.app/);
assert.doesNotMatch(guide, /plataforma-exames-conducao\.vercel\.app/);
assert.match(render, /source: \/\.well-known\/assetlinks\.json/);
assert.match(render, /destination: \/public\/well-known\/assetlinks\.json/);
assert.ok(Array.isArray(assetlinks), "assetlinks.json deve ser uma lista JSON.");
if (assetlinks.length) {
  assert.equal(assetlinks.length, 1, "A associação actual deve ter um único pacote Android aprovado.");
  assert.equal(assetlinks[0].target.package_name, "mz.estradajb.app", "Não associar o site a um Package ID antigo.");
  assert.deepEqual(assetlinks[0].relation, ["delegate_permission/common.handle_all_urls"]);
  assert.ok(assetlinks[0].target.sha256_cert_fingerprints.length > 0);
  for (const value of assetlinks[0].target.sha256_cert_fingerprints) {
    assert.match(value, /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/);
  }
} else {
  assert.deepEqual(assetlinks, [], "Sem SHA-256 do APK definitivo, manter a associação vazia.");
}
for (const bundle of ["firebase-app-compat.js", "firebase-auth-compat.js", "firebase-firestore-compat.js"]) {
  assert.ok(serviceWorker.includes("/vendor/firebase/" + bundle), "O SDK Firebase deve estar no shell/cache Android: " + bundle);
}
const fingerprint = Array.from({ length: 32 }, (_, i) => i.toString(16).padStart(2, "0").toUpperCase()).join(":");
const resultado = gerar("mz.estradajb.app", [fingerprint]);
assert.equal(resultado[0].target.package_name, "mz.estradajb.app");
assert.deepEqual(resultado[0].target.sha256_cert_fingerprints, [fingerprint]);
assert.throws(() => gerar("mz.estradajb.app", ["AA:BB"]), /inválida/);
assert.match(strategy, /Render/);
console.log("GER-039/GER-049: manifesto TWA, origem Render, Package ID, gerador e estado seguro de assetlinks verificados.");
