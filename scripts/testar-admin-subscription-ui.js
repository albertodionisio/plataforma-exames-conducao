#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const api = fs.readFileSync(path.join(__dirname, "..", "api/admin/overview.js"), "utf8");
assert.ok(app.includes('["subscription-finance","Receitas","¤"]'), "tab Receitas no painel");
assert.ok(app.includes('if(adminModule==="subscription-finance")'), "vista do dashboard de assinaturas");
assert.ok(app.includes('queryPeriodoAdmin("/api/admin/overview")'), "usa endpoint administrativo existente");
assert.ok(app.includes("finance.byPlan"), "apresenta receita por plano");
assert.ok(app.includes("finance.byYear"), "apresenta pagamentos e receitas por ano");
assert.ok(app.includes("admin-subscription-refresh"), "permite actualizar a receita de assinaturas");
assert.ok(app.includes("admin-subscription-csv"), "exportação CSV");
assert.ok(api.includes('const subscriptionFinance = require("../../lib/admin-subscription-finance")'), "agregador no backend");
assert.ok(api.includes("subscriptionRevenue:"), "resumo financeiro devolvido pela API");
console.log("testar-admin-subscription-ui: OK");
