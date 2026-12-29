"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "server.js"), "utf8");
const routeBlock = source.match(/const routes = \{([\s\S]*?)\n\};/);
assert.ok(routeBlock, "Não foi possível localizar o mapa de rotas do dispatcher Render.");

const expected = [
  ["POST", "/api/auth/phone", "./api/auth/phone"],
  ["POST", "/api/auth/email-check", "./api/auth/email-check"],
  ["POST", "/api/payments/create", "./api/payments/create"],
  ["POST", "/api/payments/payted-create", "./api/payments/payted-create"],
  ["POST", "/api/payments/payted-webhook", "./api/payments/payted-webhook"],
  ["POST", "/api/admin/affiliates/payted-payout", "./api/admin/affiliates/payted-payout"],
  ["GET", "/api/payments/status", "./api/payments/status"],
  ["POST", "/api/payments/callback", "./api/payments/callback"],
  ["POST", "/api/payments/webhook", "./api/payments/webhook"],
  ["POST", "/api/affiliates/attribute", "./api/affiliates/attribute"],
  ["GET", "/api/affiliates/dashboard", "./api/affiliates/dashboard"],
  ["GET", "/api/affiliates/profile", "./api/affiliates/profile"],
  ["POST", "/api/affiliates/profile", "./api/affiliates/profile"],
  ["GET", "/api/affiliates/withdrawal", "./api/affiliates/withdrawal"],
  ["POST", "/api/affiliates/withdrawal", "./api/affiliates/withdrawal"],
  ["POST", "/api/admin/affiliates/reverse", "./api/admin/affiliates/reverse"],
  ["GET", "/api/admin/affiliates/withdrawal", "./api/admin/affiliates/withdrawal"],
  ["POST", "/api/admin/affiliates/withdrawal", "./api/admin/affiliates/withdrawal"],
  ["GET", "/api/sync/state", "./api/sync/state"],
  ["POST", "/api/sync/state", "./api/sync/state"],
  ["GET", "/api/admin/overview", "./api/admin/overview"],
  ["POST", "/api/admin/overview", "./api/admin/overview"],
  ["GET", "/api/admin/analytics", "./api/admin/analytics"],
  ["GET", "/api/admin/list", "./api/admin/list"],
  ["POST", "/api/admin/epay-sync", "./api/admin/epay-sync"],
  ["GET", "/api/admin/payment-providers", "./api/admin/payment-providers"],
  ["POST", "/api/admin/payment-providers", "./api/admin/payment-providers"]
];

const actual = [];
const routePattern = /^\s*"([A-Z]+) (\/[^"]+)":\s*"(\.\/[^"]+)"\s*,?\s*$/gm;
let match;
while ((match = routePattern.exec(routeBlock[1]))) actual.push([match[1], match[2], match[3]]);

assert.equal(actual.length, expected.length,
  "O dispatcher deve declarar exactamente as 27 combinações método/rota esperadas.");
const actualKeys = new Set();
for (const [method, route, modulePath] of actual) {
  const key = method + " " + route;
  assert.ok(!actualKeys.has(key), "Rota duplicada: " + key);
  actualKeys.add(key);
  const wanted = expected.find(item => item[0] === method && item[1] === route);
  assert.ok(wanted, "Rota inesperada no dispatcher: " + key);
  assert.equal(modulePath, wanted[2], "Módulo incorrecto para " + key);
  assert.ok(fs.existsSync(path.join(root, modulePath + ".js")),
    "Módulo da rota não encontrado: " + modulePath);
}
for (const [method, route, modulePath] of expected) {
  assert.ok(actualKeys.has(method + " " + route), "Rota Render em falta: " + method + " " + route);
  assert.ok(fs.existsSync(path.join(root, modulePath + ".js")), "Ficheiro API em falta: " + modulePath);
}

function apiFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? apiFiles(full) : (entry.isFile() && entry.name.endsWith(".js") ? [full] : []);
  });
}
const mappedModules = new Set(actual.map(item => path.resolve(root, item[2] + ".js")));
const allApiFiles = apiFiles(path.join(root, "api")).map(file => path.resolve(file));
for (const file of allApiFiles) {
  assert.ok(mappedModules.has(file), "Ficheiro API sem entrada no dispatcher Render: " + path.relative(root, file));
}
for (const file of mappedModules) {
  assert.ok(allApiFiles.includes(file), "O dispatcher aponta para um módulo que não existe na árvore API: " + path.relative(root, file));
}

assert.match(source, /const rawRoutes = new Set\(\["\/api\/payments\/callback", "\/api\/payments\/webhook", "\/api\/payments\/payted-webhook", "\/api\/sync\/state"\]\)/,
  "O tratamento de corpo bruto dos callbacks/webhooks foi alterado.");
assert.match(source, /X-Payted-Signature/, "O preflight CORS deve aceitar a assinatura do webhook PayTED.");
assert.match(source, /if \(req\.method === "OPTIONS"\)/, "O preflight CORS deve continuar activo.");
assert.match(source, /originAllowed\(origin\)/, "A validação de origens CORS deve continuar activa.");
assert.match(source, /size > 32768/, "O limite de 32 KiB para JSON deve continuar activo.");
assert.match(source, /url\.pathname === "\/healthz"/, "O health endpoint deve continuar activo.");

console.log("INF-001: " + actual.length + " combinações método/rota verificadas; " +
  allApiFiles.length + " módulos API mapeados; raw body, CORS, limite JSON e health check preservados.");
