/* Espaços reservados: caixas vazias, sem rede de anúncios nem scripts de terceiros. */
(function (window) {
  "use strict";
  var slots = {
    "catalogo-entre-exames": { size: "300x100", plans: ["free"] },
    "catalogo-inferior": { size: "336x280", plans: ["free", "weekly_basic", "weekly_full"] },
    "codigo-estrada-cabecalho": { size: "468x60", plans: ["free", "weekly_basic"] },
    "sinais-transito-cabecalho": { size: "468x60", plans: ["free"] },
    "quiz-configuracao-inferior": { size: "336x280", plans: ["free", "weekly_basic", "weekly_full"] }
  };
  var planProvider = function () { return "free"; };
  function html(id) {
    var slot = slots[id], plan;
    try { plan = String(planProvider() || "free"); } catch (_) { plan = "free"; }
    if (!slot || !slot.plans.includes(plan)) return "";
    return "<div class='espaco-reservado espaco-reservado--" + slot.size +
      "' data-espaco-reservado='" + id + "' aria-hidden='true'></div>";
  }
  window.ESTRADA_ADS = {
    slots: slots,
    html: html,
    mount: function () {},
    setPlanProvider: function (provider) {
      if (typeof provider === "function") planProvider = provider;
    }
  };
})(window);
