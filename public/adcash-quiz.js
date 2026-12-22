(function (root) {
  "use strict";
  var POSICOES = ["quiz-configuracao-inferior", "quiz-resultado-inferior"];
  var ZONA = "quiz-inferior-250x250";
  var LIMITE_ESPERA_MS = 12000;
  var iniciados = Object.create(null);

  function noQuiz() {
    return String(root.location.hash || "").replace(/^#/, "").split("?")[0] === "/quiz-sinais";
  }

  function obterSeletor(posicion) {
    var chave = posicion.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
    return "#publicidade-" + chave;
  }

  function temCriativo(slot) {
    return !!slot.querySelector("iframe, img, object, embed, video, [data-ad-content]");
  }

  function restaurarMarcador(slot, posicion) {
    iniciados[posicion] = false;
    slot.removeAttribute("data-ad-request-started");
    slot.removeAttribute("data-adcash-started");
    var placeholder = slot.querySelector("[data-ad-placeholder]");
    if (placeholder) placeholder.hidden = false;
    slot.hidden = false;
  }

  function actualizar() {
    if (!noQuiz()) return;

    var policy = root.ESTRADA_PUBLICIDADE;
    var config = root.ESTRADA_ADS_CONFIG;
    var zoneId = config && config.enabled === true && config.zones
      ? String(config.zones[ZONA] || "")
      : "";
    if (!/^\d+$/.test(zoneId) || !policy ||
        !root.aclib || typeof root.aclib.runBanner !== "function") return;

    POSICOES.forEach(function (posicion) {
      if (iniciados[posicion] || !policy.podeMostrar(posicion)) return;

      var seletor = obterSeletor(posicion);
      var slot = root.document.querySelector(seletor);
      if (!slot) return;

      try {
        iniciados[posicion] = true;
        slot.setAttribute("data-adcash-started", "true");
        slot.setAttribute("data-ad-request-started", "true");
        slot.hidden = false;

        root.aclib.runBanner({
          zoneId: zoneId,
          renderIn: seletor
        });

        root.setTimeout(function () {
          if (!temCriativo(slot)) restaurarMarcador(slot, posicion);
        }, LIMITE_ESPERA_MS);
      } catch (error) {
        restaurarMarcador(slot, posicion);
        if (root.console && root.console.error) {
          root.console.error("Falha ao iniciar anúncio AdCash inferior do Quiz:", error);
        }
      }
    });
  }

  function observarCriativo() {
    if (!root.MutationObserver || !root.document.body) return;
    var observer = new root.MutationObserver(function () {
      POSICOES.forEach(function (posicion) {
        var slot = root.document.querySelector(obterSeletor(posicion));
        if (slot && temCriativo(slot)) {
          slot.setAttribute("data-ad-filled", "true");
          slot.removeAttribute("data-ad-request-started");
          var placeholder = slot.querySelector("[data-ad-placeholder]");
          if (placeholder) placeholder.hidden = true;
          slot.hidden = false;
        }
      });
      actualizar();
    });
    observer.observe(root.document.body, { childList: true, subtree: true });
  }

  function iniciar() {
    actualizar();
    observarCriativo();
    root.document.addEventListener("estrada:ad-policy-updated", actualizar);
    root.addEventListener("hashchange", actualizar);
    var biblioteca = root.document.getElementById("aclib");
    if (biblioteca) biblioteca.addEventListener("load", actualizar);
  }

  if (root.document.readyState === "loading") {
    root.document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  } else {
    iniciar();
  }
})(window);
