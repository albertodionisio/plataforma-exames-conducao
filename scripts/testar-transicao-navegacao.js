"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");

const app = fs.readFileSync("app.js", "utf8");
const ads = fs.readFileSync("public/ads/adcash.js", "utf8");
const quiz = fs.readFileSync("public/quiz-sinais.js", "utf8");

assert.ok(app.includes("function renderizarRota()"), "a função de renderização deve ficar separada do coordenador global");
assert.ok(app.includes("function rota()"), "todas as entradas na rota devem passar pelo coordenador global");
assert.ok(app.includes("function finalizarRota(token, animar)"), "a conclusão da rota deve centralizar a montagem dos anúncios");
assert.ok(app.includes("montarAnuncios(app);"), "a rota deve montar todos os espaços AdCash após inserir o conteúdo");
assert.ok(app.includes("new window.MutationObserver"), "slots inseridos por componentes assíncronos devem ser detectados");
assert.ok(app.includes('observadorAnuncios.observe(app, { childList: true, subtree: true })'), "o observador deve cobrir a árvore da página");
assert.ok(app.includes('app.classList.add("estrada-page-enter")') && app.includes("estradaPageEnter 140ms ease-out"), "a transição deve ser apenas uma passagem visual curta e discreta");
assert.ok(!app.includes('app.classList.add("estrada-page-exit")'), "não deve existir animação de saída que atrase a navegação");
assert.ok(app.includes('window.matchMedia("(prefers-reduced-motion: reduce)")'), "respeitar a preferência de movimento reduzido");
assert.ok(app.includes('app.setAttribute("aria-busy", "false")') && !app.includes('app.setAttribute("aria-busy", "true")'), "a navegação não deve activar um estado de espera visual");
assert.ok(ads.includes("element.dataset.adcashStarted"), "uma zona já iniciada não pode receber chamadas duplicadas no mesmo elemento");
assert.ok(ads.includes("libraryPromise"), "a biblioteca AdCash deve ser reutilizada");
assert.ok(quiz.includes('window.ESTRADA_ADS.mount(app)'), "o Quiz conserva a montagem dos slots das etapas internas assíncronas");

const coordenador = app.slice(app.indexOf("function rota() {"), app.indexOf("function graficoLinhaAdmin"));
assert.ok(coordenador.includes("renderizarRota();"), "o coordenador deve delegar o conteúdo à função de renderização");
const finalizador = app.slice(app.indexOf("function finalizarRota(token, animar)"), app.indexOf("function rota() {"));
assert.ok(finalizador.includes("montarAnuncios(app);"), "o finalizador deve montar anúncios depois de renderizar a página");
assert.ok(coordenador.includes("finalizarRota(token, !primeiraRenderizacao && !mesmaRota && !movimentoReduzido)"), "a transição deve ser aplicada apenas entre rotas diferentes");
assert.ok(coordenador.indexOf("renderizarRota();") < coordenador.indexOf("finalizarRota(token,"), "o conteúdo de destino deve ser renderizado imediatamente, antes do acabamento visual");
assert.ok(!coordenador.includes("setTimeout("), "a navegação não pode esperar por um temporizador antes de mostrar a página");
assert.ok(!coordenador.includes("await ") && !coordenador.includes(".then(function () { return window.ESTRADA_ADS"), "a navegação não pode aguardar pela resposta publicitária");

console.log("testar-transicao-navegacao: OK — transição imediata e discreta, acessibilidade, montagem assíncrona e AdCash sem bloqueio.");
