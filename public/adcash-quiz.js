(function (root) {
  "use strict";
  var POSICOES = ["quiz-configuracao-inferior", "quiz-resultado-inferior"];
  var ZONA = "quiz-inferior-250x250";
  var iniciados = Object.create(null);
  function noQuiz() {
    return String(root.location.hash || "").replace(/^#/, "").split("?")[0] === "/quiz-sinais";
  }
  function actualizar() {
    if (!noQuiz()) return;
    var policy = root.ESTRADA_PUBLICIDADE;
    var config = root.ESTRADA_ADS_CONFIG;
    var zoneId = config && config.enabled === true && config.zones ? String(config.zones[ZONA] || "") : "";
    if (!/^\d+$/.test(zoneId) || !policy || !root.aclib || typeof root.aclib.runBanner !== "function") return;
    POSICOES.forEach(function (posicion) {
      if (iniciados[posicion] || !policy.podeMostrar(posicion)) return;
      var chave = posicion.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
      var slot = root.document.getElementById("publicidade-" + chave);
      if (!slot) return;
      try {
        iniciados[posicion] = true;
        slot.hidden = false;
        var etiqueta = root.document.createElement("script");
        etiqueta.type = "text/javascript";
        etiqueta.text = "window.aclib.runBanner({ zoneId: " + JSON.stringify(zoneId) + " });";
        slot.appendChild(etiqueta);
      } catch (error) {
        iniciados[posicion] = false;
        if (root.console && root.console.error) root.console.error("Falha ao iniciar anúncio AdCash inferior do Quiz:", error);
      }
    });
  }
  function iniciar() {
    actualizar();
    root.document.addEventListener("estrada:ad-policy-updated", actualizar);
    root.addEventListener("hashchange", actualizar);
    var biblioteca = root.document.getElementById("aclib");
    if (biblioteca) biblioteca.addEventListener("load", actualizar);
    if (root.MutationObserver && root.document.body) {
      var observer = new root.MutationObserver(actualizar);
      observer.observe(root.document.body, { childList: true, subtree: true });
    }
  }
  if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})(window);
