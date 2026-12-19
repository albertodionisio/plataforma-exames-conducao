"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const eventos = [];
const document = {
  documentElement: { setAttribute: (nome, valor) => { document.adPlan = valor; } },
  dispatchEvent: evento => eventos.push(evento),
  querySelectorAll: () => []
};
class CustomEvent {
  constructor(type, options) { this.type = type; this.detail = options && options.detail; }
}
const window = { document };
vm.runInNewContext(fs.readFileSync("public/ad-policy.js", "utf8"), {
  window, CustomEvent
}, { filename: "public/ad-policy.js" });

const policy = window.ESTRADA_PUBLICIDADE;
assert.ok(policy, "a política global deve ser exposta");
assert.equal(policy.obterPlano(), null, "não deve mostrar anúncios enquanto a subscrição está por validar");
assert.equal(policy.criarSlot("inicio-inferior"), "", "não deve criar slots antes da validação");

const esperados = {
  free: 13,
  weekly_basic: 9,
  weekly_full: 6,
  monthly_basic: 3,
  monthly_full: 0
};
for (const [plano, quantidade] of Object.entries(esperados)) {
  policy.definirPlano(plano, true);
  const autorizadas = Object.keys(policy.posicoes).filter(posicao => policy.podeMostrar(posicao));
  assert.equal(autorizadas.length, quantidade, plano + " deve ter " + quantidade + " posições");
  assert.equal(policy.obterPlano(), plano);
  assert.equal(policy.criarSlot("posicao-inexistente"), "");
  if (plano === "monthly_full") {
    for (const posicao of Object.keys(policy.posicoes)) {
      assert.equal(policy.criarSlot(posicao), "", "Mensal Completo não deve inserir " + posicao);
    }
  } else {
    const slot = policy.criarSlot(autorizadas[0]);
    assert.match(slot, /class='ad-slot ad-slot--/);
    assert.match(slot, /hidden><\/aside>$/);
  }
}
policy.definirPlano("plano-desconhecido", true);
assert.equal(policy.obterPlano(), "free", "código desconhecido deve aplicar política Free");
assert.equal(eventos.length, 7, "cada mudança de política deve emitir um evento");
assert.match(fs.readFileSync("index.html", "utf8"), /public\/ad-policy\.js[\s\S]*public\/adcash\.js[\s\S]*public\/quiz-sinais\.js/, "a política e o adaptador AdCash devem carregar antes do Quiz");
const adcash = fs.readFileSync("public/adcash.js", "utf8");
assert.match(adcash, /var ZONE_ID = "12576058"/, "a primeira zona 300x250 deve usar o ID fornecido pelo proprietário");
assert.match(adcash, /var POSICAO = "catalogo-superior"/, "a zona 300x250 deve ficar no topo do catálogo");
assert.match(adcash, /runBanner/, "a integração deve chamar o método oficial Display");
assert.equal(policy.posicoes["catalogo-superior"], "display-300x250", "o catálogo deve reservar o formato 300x250");
assert.equal(policy.posicoes["quiz-sinais-superior"], "display-728x90", "o Quiz deve reservar o formato 728x90");
const adcashQuiz = fs.readFileSync("public/adcash-quiz.js", "utf8");
assert.match(adcashQuiz, /var ZONE_ID = "12576042"/, "a segunda zona deve usar o ID 728x90 fornecido");
assert.match(adcashQuiz, /var POSICAO = "quiz-sinais-superior"/, "a segunda zona deve ficar exclusiva do Quiz de Sinais");
assert.match(adcashQuiz, /runBanner/, "a segunda zona deve chamar o método oficial Display");
assert.match(fs.readFileSync("app.js", "utf8"), /actualizarPoliticaPublicidade/, "a assinatura deve actualizar a política");
assert.match(fs.readFileSync("public/quiz-sinais.js", "utf8"), /criarSlot\(posicao\)/, "o Quiz deve usar os slots autorizados");
assert.match(fs.readFileSync("config.js", "utf8"), /Mensal Básico[^\n]*Muito reduzida/, "Mensal Básico deve manter publicidade reduzida");
console.log("Publicidade: 13 posições tipadas; 13/9/6/3/0 posições por plano; Mensal Completo sem contentores. OK.");
