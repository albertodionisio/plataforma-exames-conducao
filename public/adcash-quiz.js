(function (root) {
  "use strict";
  var POSICAO = "quiz-sinais-superior";
  var ZONA = "quiz-sinais-in-page-push";
  var iniciado = false;
  function noQuiz() {
    return String(root.location.hash || "").replace(/^#/, "").split("?")[0] === "/quiz-sinais";
  }
  function actualizar() {
    var policy = root.ESTRADA_PUBLICIDADE;
    var config = root.ESTRADA_ADS_CONFIG;
    var zoneId = config && config.enabled === true && config.zones ? String(config.zones[ZONA] || "") : "";
    if (iniciado || !noQuiz() || !/^\d+$/.test(zoneId) || !policy ||
        !policy.podeMostrar(POSICAO) || !root.aclib || typeof root.aclib.runInPagePush !== "function") return;
    try {
      iniciado = true;
      root.aclib.runInPagePush({ zoneId: zoneId, maxAds: 2 });
    } catch (error) {
      iniciado = false;
      if (root.console && typeof root.console.error === "function") root.console.error("Falha ao iniciar o In-Page Push AdCash do Quiz de Sinais:", error);
    }
  }
  function iniciar() {
    actualizar();
    root.document.addEventListener("estrada:ad-policy-updated", actualizar);
    root.addEventListener("hashchange", actualizar);
    var biblioteca = root.document.getElementById("aclib");
    if (biblioteca) biblioteca.addEventListener("load", actualizar);
  }
  if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})(window);
