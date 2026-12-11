#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");

// A confirmação da sessão deve iniciar a leitura Firestore e desenhar a rota
// antes de esperar pela Promise da subscrição.
const inicioLeitura = app.indexOf("var pedidoSubscricao = carregarSubscricao(authUser);");
const primeiraRota = app.indexOf("              rota();", inicioLeitura);
const esperaSubscricao = app.indexOf("pedidoSubscricao.then(function ()", primeiraRota);
assert.ok(inicioLeitura >= 0 && primeiraRota > inicioLeitura && esperaSubscricao > primeiraRota,
  "o catálogo/rota deve ser desenhado antes de aguardar a leitura da subscrição");
assert.ok(app.indexOf("retomarExamePendente()", esperaSubscricao) > esperaSubscricao,
  "a recuperação do exame pendente deve continuar depois da confirmação da subscrição");

// Enquanto a leitura está pendente, a rota de exame não pode avançar.
assert.match(app, /if \(h\.indexOf\("\/exame\/"\) === 0 && authUser && !subscriptionReady\)/,
  "a rota de exame deve continuar bloqueada durante a validação do plano");
assert.match(app, /if \(!subscriptionReady \|\| !authUser \|\| !subscriptionData \|\|/,
  "temAcesso deve continuar a negar acesso antes da validação e da confirmação da conta");

// Executa a função real do catálogo com dependências mínimas simuladas.
const inicioCatalogo = app.indexOf("  function catalogo() {");
const fimCatalogo = app.indexOf("\n  function planos()", inicioCatalogo);
assert.ok(inicioCatalogo >= 0 && fimCatalogo > inicioCatalogo, "função catalogo deve existir");
const fonteCatalogo = app.slice(inicioCatalogo, fimCatalogo);
function renderCatalogo(pronto) {
  const contexto = {
    A: { gratuitos: 3, totalExames: 5 },
    EX: { 1:[], 2:[], 3:[], 4:[], 5:[] },
    authUser: { uid: "uid-teste" },
    subscriptionReady: pronto,
    app: { innerHTML: "" },
    esc: value => String(value),
    temAcesso: n => n <= 3 || (pronto && n === 4)
  };
  vm.createContext(contexto);
  vm.runInContext(fonteCatalogo + "\ncatalogo();", contexto);
  return contexto.app.innerHTML;
}
const duranteLeitura = renderCatalogo(false);
assert.match(duranteLeitura, /Exame 1<\/b><small>Grátis<\/small>/,
  "os exames gratuitos devem aparecer imediatamente");
assert.equal((duranteLeitura.match(/A verificar o plano\.\.\./g) || []).length, 2,
  "os exames pagos disponíveis devem indicar que o plano está a ser verificado");
assert.doesNotMatch(duranteLeitura, /Exame 4<\/b><small>Desbloqueado pelo plano<\/small>/,
  "nenhum exame pago pode parecer desbloqueado durante a leitura");
const depoisLeitura = renderCatalogo(true);
assert.match(depoisLeitura, /Exame 4<\/b><small>Desbloqueado pelo plano<\/small>/,
  "um plano confirmado deve desbloquear o exame correspondente");
assert.match(depoisLeitura, /Exame 5<\/b><small>Bloqueado — requer plano<\/small>/,
  "um exame acima do limite do plano deve continuar bloqueado");
console.log("GER-035: catálogo imediato, estado de verificação e bloqueio de acesso aprovados.");
