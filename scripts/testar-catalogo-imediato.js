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
    window: {},
    A: { gratuitos: 3, totalExames: 5 },
    EX: { 1:[], 2:[], 3:[], 4:[], 5:[] },
    authUser: { uid: "uid-teste" },
    subscriptionReady: pronto,
    adSlotHTML: () => "",
    montarAnuncios: () => {},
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
// Executa a função real de subscrição com duas leituras Firestore sobrepostas.
// A resposta da conta anterior nunca pode concluir nem desbloquear a conta actual.
(async function testarCorridaDeSubscricoes() {
  const match = app.match(/  function carregarSubscricao\(user\) \{[\s\S]*?\n  \}/);
  assert.ok(match, "a função real carregarSubscricao deve existir");
  function adiada() {
    let resolve, reject;
    const promise = new Promise((ok, falhar) => { resolve = ok; reject = falhar; });
    return { promise, resolve, reject };
  }
  const leituras = { "uid-a": adiada(), "uid-b": adiada() };
  const contaA = { uid: "uid-a" }, contaB = { uid: "uid-b" };
  const contexto = {
    window: {},
    subscriptionRequestId: 0,
    subscriptionData: null,
    subscriptionReady: false,
    authUser: contaA,
    actualizarPoliticaPublicidade() {},
    firestoreDb: {
      collection(nome) {
        assert.equal(nome, "subscriptions");
        return { doc(uid) { return { get() { return leituras[uid].promise; } }; } };
      }
    },
    console: { warn() {} }
  };
  vm.createContext(contexto);
  const carregar = vm.runInContext("(" + match[0].trim() + ")", contexto);

  const pedidoA = carregar(contaA);
  assert.equal(contexto.subscriptionReady, false);
  contexto.authUser = contaB;
  const pedidoB = carregar(contaB);
  assert.equal(contexto.subscriptionReady, false);

  leituras["uid-a"].resolve({ exists: true, data: () => ({ uid: "uid-a", status: "active" }) });
  await pedidoA;
  assert.equal(contexto.subscriptionReady, false,
    "a resposta atrasada da primeira conta não pode concluir a leitura da segunda");
  assert.equal(contexto.subscriptionData, null,
    "a resposta atrasada não pode injectar a subscrição da primeira conta");

  leituras["uid-b"].resolve({ exists: true, data: () => ({ uid: "uid-b", status: "active" }) });
  await pedidoB;
  assert.equal(contexto.subscriptionReady, true,
    "a leitura da conta actual deve concluir normalmente");
  assert.equal(contexto.subscriptionData.uid, "uid-b",
    "só a subscrição da conta actual pode ficar activa");

  const falha = adiada();
  leituras["uid-b"] = falha;
  const pedidoComFalha = carregar(contaB);
  falha.reject(new Error("Firestore indisponível"));
  await pedidoComFalha;
  assert.equal(contexto.subscriptionReady, true,
    "uma falha da leitura actual deve terminar o estado de espera");
  assert.equal(contexto.subscriptionData, null,
    "uma falha de leitura deve manter o acesso pago fechado");
  console.log("GER-035: catálogo imediato, bloqueio seguro e concorrência de subscrições por UID aprovados.");
})().catch(error => { console.error(error); process.exitCode = 1; });

// A navegação para o catálogo deve usar a rota hash interna, sem recarregar o documento.
const indexHtml = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
assert.doesNotMatch(indexHtml, /href=["']\\/?\\?ir=exames#\\/exames["']/,
  "a navegação principal para Exames não deve forçar novo carregamento");
assert.match(indexHtml, /href=["']#\\/exames["']/,
  "o link principal de Exames deve usar a navegação interna");
assert.doesNotMatch(app, /href=["']\\/?\\?ir=exames#\\/exames["']/,
  "os links internos de regresso ao catálogo não devem recarregar a página");
