"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("public/ads/adcash.js", "utf8");
const sandbox = {
  window: { ESTRADA_ADS_CONFIG: { enabled: true, zones: {
    catalogTop: "zone-top", catalogBottom336: "zone-catalog-336", catalogMiddle300x100: "12606070",
    quizConfig336: "zone-quiz-config-336", trafficSignsHeader: "zone-signs-header",
    roadCodeHeader: "zone-road-header", quizBottom250: "zone-quiz-250", quizSigns: "zone-signs",
    quizInPagePush: "zone-push", plansVideoSlider: "12606110"
  } } },
  document: {}
};
vm.runInNewContext(source, sandbox);
const ads = sandbox.window.ESTRADA_ADS;
assert.ok(ads, "a API AdCash deve ser publicada");
assert.equal(typeof ads.runInterstitial, "undefined", "não expor nem executar o Interstitial de teste");
assert.equal(Object.keys(ads.slots).length, 15, "manter as 15 posições inventariadas");
const counts = {};
Object.keys(ads.slots).forEach(function (id) {
  ads.slots[id].plans.forEach(function (plan) { counts[plan] = (counts[plan] || 0) + 1; });
});
assert.equal(counts.free, 15);
assert.equal(counts.weekly_basic, 9);
assert.equal(counts.weekly_full, 6);
assert.equal(counts.monthly_basic, 3);
assert.equal(counts.monthly_full, undefined);

ads.setPlanProvider(function () { return "free"; });
assert.equal(ads.html("catalogo-superior"), "", "não criar posição superior sem zona AdCash confirmada");
assert.ok(ads.html("catalogo-inferior").includes("336x280"));
assert.ok(ads.html("catalogo-entre-exames").includes("300x100"), "o anúncio central do catálogo usa 300×100");
assert.equal(ads.slots["catalogo-entre-exames"].zone, "catalogMiddle300x100");
assert.equal(ads.slots["catalogo-entre-exames"].height, 100);
assert.equal(ads.slots["catalogo-entre-exames"].plans.join(","), "free");
assert.ok(ads.html("quiz-configuracao-inferior").includes("336x280"));
assert.ok(ads.html("sinais-transito-cabecalho"));
assert.ok(ads.html("codigo-estrada-cabecalho"));
assert.equal(ads.slots["sinais-transito-cabecalho"].zone, "trafficSignsHeader");
assert.equal(ads.slots["sinais-transito-cabecalho"].width, 468);
assert.equal(ads.slots["sinais-transito-cabecalho"].height, 60);
assert.equal(ads.slots["codigo-estrada-cabecalho"].zone, "roadCodeHeader");
assert.equal(ads.slots["codigo-estrada-cabecalho"].width, 468);
assert.equal(ads.slots["codigo-estrada-cabecalho"].height, 60);
assert.equal(ads.slots["quiz-configuracao-inferior"].zone, "quizConfig336");
assert.equal(ads.slots["quiz-resultado-inferior"].zone, "quizBottom250", "posição de resultado mantém zona separada ainda não configurada");
assert.equal(ads.slots["planos-inferior"].zone, "plansVideoSlider");
assert.equal(ads.slots["planos-inferior"].format, "videoSlider");
assert.ok(ads.html("planos-inferior").includes("adcash-slot--video-slider"));
ads.setPlanProvider(function () { return "monthly_full"; });
assert.equal(ads.html("catalogo-superior"), "", "Mensal Completo não deve criar qualquer contentor publicitário");
assert.equal(ads.html("quiz-configuracao-inferior"), "");
ads.setPlanProvider(function () { return "monthly_basic"; });
assert.equal(ads.html("catalogo-superior"), "", "Mensal Básico não recebe posição sem zona confirmada");
assert.equal(ads.html("catalogo-inferior"), "", "Mensal Básico não recebe a posição inferior do catálogo");
assert.equal(ads.html("planos-superior"), "", "sem zona confirmada não deve existir contentor vazio");
sandbox.window.ESTRADA_ADS_CONFIG.enabled = false;
assert.equal(ads.html("catalogo-superior"), "", "desactivar publicidade remove o contentor");

const build = fs.readFileSync("scripts/build-api-config.js", "utf8");
const index = fs.readFileSync("index.html", "utf8");
const app = fs.readFileSync("app.js", "utf8");
const quiz = fs.readFileSync("public/quiz-sinais.js", "utf8");
const css = fs.readFileSync("public/ads/adcash.css", "utf8");
const globalCss = fs.readFileSync("styles.css", "utf8");
const plans = fs.readFileSync("public/assinaturas/planos.js", "utf8");
assert.ok(!build.includes("VITE_ADS_ENABLED") && !build.includes("VITE_ADCASH_ZONE_"), "a publicidade não depende de variáveis de ambiente");
assert.ok(source.includes('catalogBottom336: "12605718"'));
assert.ok(source.includes('catalogMiddle300x100: "12606070"'));
assert.ok(source.includes('quizConfig336: "12605690"'));
assert.ok(source.includes('trafficSignsHeader: "12607682"'));
assert.ok(source.includes('roadCodeHeader: "12607690"'));
assert.ok(source.includes('plansVideoSlider: "12606110"'));
assert.ok(source.includes("enabled: true"), "as zonas confirmadas ficam activas directamente no código");
assert.ok(index.includes('defer id="adcash-library"') && index.includes("https://www.acscdn.com/script/aclib.js"), "biblioteca carregada no head");
assert.ok(index.includes("public/ads/adcash.js") && index.includes("public/ads/adcash.css"));
assert.ok(app.includes('adSlotHTML("catalogo-superior")') && app.includes('adSlotHTML("catalogo-inferior")'));
assert.ok(app.includes("</div><div class='catalogo-anuncio-intervalo'>") && app.includes("if (n === 24)") && app.includes("anuncioIntermedio"), "o anúncio entre os Exames 24 e 25 fica fora da grelha de cartões");
assert.ok(globalCss.includes(".catalogo-anuncio-intervalo{display:flex") && globalCss.includes("justify-content:center"), "o anúncio intermédio fica centrado sem esticar as linhas da grelha");
assert.ok(app.includes('adSlotHTML("planos-inferior")'), "o Video Slider deve ficar no último espaço da rota Planos");
assert.ok(globalCss.includes("grid-template-columns:repeat(3,minmax(0,1fr))") && !globalCss.includes(".grelha{grid-template-columns:1fr}"), "o catálogo mantém pelo menos três colunas mesmo em ecrãs estreitos");
assert.ok(app.includes('adSlotHTML("resultado-exame-inferior")') && app.includes('adSlotHTML("revisao-entre-perguntas")'));
assert.ok(quiz.includes('html("quiz-configuracao-inferior")') && quiz.includes('html("quiz-resultado-inferior")'));
assert.ok(source.includes('quizInPagePush: ""'), "In-Page Push não é activado sem etiqueta confirmada");
assert.ok(!source.includes("runInPagePush"), "não executar um método de In-Page Push sem a etiqueta oficial verificada");
assert.ok(plans.includes('html("planos-entre-semanal-mensal")'));
assert.ok(source.includes('invocationScript.text = "aclib." + method + "({ zoneId: " + JSON.stringify(zoneId) + " });"'), "executar a etiqueta oficial correspondente ao formato dentro do contentor pai");
assert.ok(source.includes('slot.format === "videoSlider" ? "runVideoSlider" : "runBanner"'), "usar runVideoSlider apenas para a zona de Planos");
assert.ok(!source.includes("renderIn"), "não usar parâmetro ausente da etiqueta oficial AdCash");
assert.ok(source.includes("element.appendChild(invocationScript)"), "o script de execução deve ser filho do contentor da posição");
assert.ok(source.includes('element.style.minHeight = slot.height > 0 ? slot.height + "px" : "0"'), "reservar altura Display sem forçar uma caixa para Video Slider");
assert.ok(!source.includes("window.setTimeout"), "não apagar posições por timeout sem criativo");
assert.ok(source.includes("A posição permanece reservada mesmo quando a AdCash demora ou não entrega criativo."), "falha de entrega mantém o espaço reservado");
assert.ok(css.includes("min-height: 1px"), "o espaço reservado não pode colapsar quando o AdCash não entrega criativo");
assert.ok(!css.includes("opacity: 0"), "a posição reservada não pode ficar invisível por falta de criativo");
assert.ok(!source.includes("runInterstitial"), "o Interstitial temporário não pode permanecer na integração");
assert.ok(!app.includes("12605082"), "a zona de teste não pode ser chamada pela aplicação");

assert.ok(!source.includes("AdSense") && !source.includes("AdMob"));
require("./testar-transicao-navegacao.js");
console.log("testar-adcash-placements: OK — 15 posições, cinco zonas Display, Video Slider, dimensões, política por plano e sem Interstitial/placeholder.");
