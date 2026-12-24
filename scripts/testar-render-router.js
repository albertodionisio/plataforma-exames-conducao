"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");
const routes = [
  ["POST", "/api/affiliates/attribute", "./api/affiliates/attribute"],
  ["GET", "/api/affiliates/dashboard", "./api/affiliates/dashboard"],
  ["GET", "/api/affiliates/profile", "./api/affiliates/profile"],
  ["POST", "/api/affiliates/profile", "./api/affiliates/profile"],
  ["GET", "/api/affiliates/withdrawal", "./api/affiliates/withdrawal"],
  ["POST", "/api/affiliates/withdrawal", "./api/affiliates/withdrawal"],
  ["POST", "/api/admin/affiliates/reverse", "./api/admin/affiliates/reverse"],
  ["GET", "/api/admin/affiliates/withdrawal", "./api/admin/affiliates/withdrawal"],
  ["POST", "/api/admin/affiliates/withdrawal", "./api/admin/affiliates/withdrawal"]
];

for (const [method, route, modulePath] of routes) {
  const entry = JSON.stringify(method + " " + route) + ": " + JSON.stringify(modulePath);
  assert.ok(source.includes(entry), "Rota Render em falta: " + method + " " + route);
  assert.ok(fs.existsSync(path.join(__dirname, "..", modulePath + ".js")),
    "Módulo da rota não encontrado: " + modulePath);
}

assert.match(source, /const rawRoutes = new Set\(\["\/api\/payments\/callback", "\/api\/payments\/webhook", "\/api\/sync\/state"\]\)/,
  "O tratamento de corpo bruto dos callbacks/webhooks foi alterado.");
assert.match(source, /if \(req\.method === "OPTIONS"\)/,
  "O preflight CORS deve continuar activo.");
assert.match(source, /originAllowed\(origin\)/,
  "A validação de origens CORS deve continuar activa.");

console.log("INF-001: 9 rotas de afiliados mapeadas; módulos existentes; raw body e CORS preservados.");
