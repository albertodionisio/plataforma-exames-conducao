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
  free: 15,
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
    assert.match(slot, /class='ad-placeholder'/, "cada posição autorizada deve mostrar um quadro ilustrativo");
    assert.match(slot, /ADS · PUBLICIDADE/, "o quadro deve identificar publicidade");
    assert.match(slot, /<strong class='ad-placeholder-size'>\d+ × \d+ px<\/strong>/, "o quadro deve indicar largura e altura em píxeis");
    assert.doesNotMatch(slot, / aria-label='Espaço reservado para publicidade' hidden/, "o marcador não deve nascer oculto");
  }
}
policy.definirPlano("plano-desconhecido", true);
assert.equal(policy.obterPlano(), "free", "código desconhecido deve aplicar política Free");
assert.equal(eventos.length, 7, "cada mudança de política deve emitir um evento");
assert.match(fs.readFileSync("index.html", "utf8"), /public\/ad-policy\.js[\s\S]*public\/adcash\.js[\s\S]*public\/quiz-sinais\.js/, "a política e o adaptador AdCash devem carregar antes do Quiz");
const adcash = fs.readFileSync("public/adcash.js", "utf8");
assert.match(adcash, /config\.zones\[POSICAO\]/, "a zona do catálogo deve vir da configuração de ambiente");
assert.doesNotMatch(adcash, /12576058/, "o ID da zona não deve ficar hardcoded no adaptador");
assert.match(adcash, /var POSICAO = "catalogo-superior"/, "a zona deve ficar no topo do catálogo");
assert.match(adcash, /Sem criativo, o quadro de 728x90 deve permanecer visível/, "o quadro do catálogo deve permanecer visível quando o anúncio não carrega");
assert.match(adcash, /placeholder\.hidden = false/, "a ausência de criativo deve restaurar o quadro ilustrativo");
assert.doesNotMatch(adcash, /slot\.hidden = true/, "o adaptador não deve ocultar o espaço do catálogo por falta de criativo");
assert.match(adcash, /root\.aclib\.runBanner\(/, "a integração deve chamar directamente o método oficial Display");
assert.match(adcash, /etiqueta\.text\s*=.*aclib\.runBanner/, "a etiqueta oficial deve ser executada dentro do contentor do catálogo");
assert.match(adcash, /slot\.appendChild\(etiqueta\)/, "o script da etiqueta deve ter o slot como elemento pai");
assert.doesNotMatch(adcash, /renderIn:/, "não deve depender de uma opção renderIn não documentada");
assert.equal(policy.posicoes["catalogo-superior"], "display-728x90", "o primeiro anúncio do catálogo deve reservar o formato 728x90");
assert.equal(policy.posicoes["codigo-estrada-cabecalho"], "display-728x90", "o Código da Estrada deve reservar o formato 728x90");
assert.equal(policy.posicoes["sinais-transito-cabecalho"], "display-728x90", "os Sinais de Trânsito devem reservar o formato 728x90");
assert.equal(policy.posicoes["quiz-sinais-superior"], "display-728x90", "o Quiz deve reservar o formato 728x90");
assert.equal(policy.posicoes["planos-superior"], "display-728x90", "a página de planos deve reservar 728x90 no topo");
assert.equal(policy.posicoes["planos-entre-semanal-mensal"], "display-728x90", "a página de planos deve reservar 728x90 entre os pacotes semanais e mensais");
assert.equal(policy.posicoes["planos-inferior"], "display-350x220", "a página de planos deve reservar 350x220 na parte inferior");
assert.deepEqual(JSON.parse(JSON.stringify(policy.dimensoes["display-300x250"])), { largura: 300, altura: 250 });
assert.deepEqual(JSON.parse(JSON.stringify(policy.dimensoes["display-728x90"])), { largura: 728, altura: 90 });
assert.deepEqual(JSON.parse(JSON.stringify(policy.dimensoes["display-300x100"])), { largura: 300, altura: 100 });
assert.deepEqual(JSON.parse(JSON.stringify(policy.dimensoes["display-250x250"])), { largura: 250, altura: 250 });
assert.deepEqual(JSON.parse(JSON.stringify(policy.dimensoes["display-350x220"])), { largura: 350, altura: 220 });
const adcashQuiz = fs.readFileSync("public/adcash-quiz.js", "utf8");
assert.match(adcashQuiz, /config\.zones\[POSICAO\]/, "a zona do Quiz deve vir da configuração de ambiente");
assert.doesNotMatch(adcashQuiz, /12576042/, "o ID da zona do Quiz não deve ficar hardcoded no adaptador");
assert.match(adcashQuiz, /var POSICAO = "quiz-sinais-superior"/, "a segunda zona deve ficar exclusiva do Quiz de Sinais");
assert.match(adcashQuiz, /root\.aclib\.runBanner\(/, "a segunda zona deve chamar directamente o método oficial Display");
assert.match(adcashQuiz, /placeholder\.hidden = false/, "o Quiz deve manter o espaço reservado quando o anúncio falha");
assert.doesNotMatch(adcashQuiz, /slot\.hidden = true/, "o Quiz não deve esconder o espaço por falta de criativo");
assert.match(adcashQuiz, /etiqueta\.text\s*=.*aclib\.runBanner/, "a etiqueta oficial do Quiz deve ser executada dentro do seu contentor");
assert.match(adcashQuiz, /slot\.appendChild\(etiqueta\)/, "o script da etiqueta do Quiz deve ter o slot como elemento pai");
assert.doesNotMatch(adcashQuiz, /renderIn:/, "o Quiz não deve depender de uma opção renderIn não documentada");
const configAds = fs.readFileSync("public/adcash-config.js", "utf8");
const buildAds = fs.readFileSync("scripts/build-publicidade.js", "utf8");
assert.match(configAds, /enabled: false/, "a configuração versionada deve manter anúncios desligados fora do build");
assert.match(buildAds, /VITE_ADS_ENABLED/, "o build deve ler o interruptor geral do Vercel");
assert.match(buildAds, /VITE_ADCASH_ZONE_CATALOGO_728X90/, "o build deve ler uma zona 728x90 compatível com o catálogo");
assert.match(buildAds, /VITE_ADCASH_ZONE_QUIZ_SINAIS/, "o build deve ler a zona do Quiz");
assert.match(buildAds, /function lerZona/, "o build deve validar os IDs das zonas");
assert.match(fs.readFileSync("app.js", "utf8"), /actualizarPoliticaPublicidade/, "a assinatura deve actualizar a política");
assert.match(fs.readFileSync("public/quiz-sinais.js", "utf8"), /criarSlot\(posicao\)/, "o Quiz deve usar os slots autorizados");
assert.match(fs.readFileSync("config.js", "utf8"), /Mensal Básico[^\n]*Muito reduzida/, "Mensal Básico deve manter publicidade reduzida");
console.log("Publicidade: 15 posições tipadas; 15/9/6/3/0 posições por plano; Mensal Completo sem contentores. OK.");
