#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const app=fs.readFileSync(path.join(__dirname,"..","app.js"),"utf8");
const overview=fs.readFileSync(path.join(__dirname,"..","api/admin/overview.js"),"utf8");
const helper=fs.readFileSync(path.join(__dirname,"..","lib/adcash-reporting.js"),"utf8");
assert.ok(app.includes('["adcash","AdCash · Publicidade","◎"]'),"separador AdCash");
assert.ok(app.includes('if(adminModule==="adcash")'),"vista AdCash");
assert.ok(app.includes("source=adcash"),"usa rota administrativa existente");
assert.ok(app.includes("date,zone")&&app.includes("date,device_type"),"agrupamentos por dimensão");
assert.ok(app.includes("admin-adcash-csv"),"exportação CSV");
assert.ok(app.includes("report.coverage"),"assinala cobertura incompleta de métricas");
assert.ok(overview.includes('req.query && req.query.source || "") === "adcash"'),"dispatcher AdCash no overview existente");
assert.ok(overview.includes("ADCASH_REPORTING_API_TOKEN"),"segredo apenas no servidor");
assert.ok(helper.includes("/auth/token")&&helper.includes("/publishers/reports")&&helper.includes("/publishers/balance"),"endpoints oficiais AdCash");
console.log("testar-adcash-dashboard-ui: OK");
