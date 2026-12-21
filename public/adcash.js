(function (root) {
  "use strict";

  // PUB-003: zona AdCash Display 728x90. Associada apenas ao espaço
  // catalogo-superior, no topo do catálogo de exames.
  var POSICAO = "catalogo-superior";
  var LIMITE_ESPERA_MS = 12000;
  var observer = null;

  function temCriativo(slot) {
    return !!slot.querySelector("iframe, img, object, embed, video, [data-ad-content]");
  }

  function actualizar() {
    var policy = root.ESTRADA_PUBLICIDADE;
    var config = root.ESTRADA_ADS_CONFIG;
    var zoneId = config && config.enabled === true && config.zones ? String(config.zones[POSICAO] || "") : "";
    if (!/^\d+$/.test(zoneId) || !policy || !policy.podeMostrar(POSICAO)) return;
    var slot = root.document.getElementById("publicidade-catalogo-superior");
    if (!slot || slot.getAttribute("data-adcash-started") === "true") return;
    if (!root.aclib || typeof root.aclib.runBanner !== "function") return;

    slot.setAttribute("data-adcash-started", "true");
    slot.setAttribute("data-ad-request-started", "true");
    slot.hidden = false;

    try {
      // O AdCash procura o contentor pelo elemento pai do script que chama
      // runBanner(). Executar a etiqueta dentro do próprio slot segue o
      // código oficial e evita depender de uma opção renderIn não documentada.
      var etiqueta = root.document.createElement("script");
      etiqueta.type = "text/javascript";
      etiqueta.text = "window.aclib.runBanner({ zoneId: " + JSON.stringify(zoneId) + " });";
      slot.appendChild(etiqueta);
    } catch (error) {
      slot.removeAttribute("data-adcash-started");
      slot.removeAttribute("data-ad-request-started");
      var placeholder = slot.querySelector("[data-ad-placeholder]");
      if (placeholder) placeholder.hidden = false;
      slot.hidden = false;
      if (root.console && typeof root.console.error === "function") {
        root.console.error("Falha ao iniciar o anúncio AdCash do catálogo:", error);
      }
      return;
    }

    root.setTimeout(function () {
      if (!temCriativo(slot)) {
        // Sem criativo, o quadro de 728x90 deve permanecer visível.
        // Limpa o estado do pedido para permitir nova tentativa após actualização da política.
        slot.removeAttribute("data-ad-request-started");
        slot.removeAttribute("data-adcash-started");
        var placeholder = slot.querySelector("[data-ad-placeholder]");
        if (placeholder) placeholder.hidden = false;
        slot.hidden = false;
      }
    }, LIMITE_ESPERA_MS);
  }

  function observarCriativo() {
    if (observer || !root.MutationObserver || !root.document.body) return;
    observer = new root.MutationObserver(function () {
      var slot = root.document.getElementById("publicidade-catalogo-superior");
      if (slot && temCriativo(slot)) {
        slot.setAttribute("data-ad-filled", "true");
        slot.removeAttribute("data-ad-request-started");
        slot.hidden = false;
      }
      actualizar();
    });
    observer.observe(root.document.body, { childList: true, subtree: true });
  }

  function iniciar() {
    observarCriativo();
    actualizar();
    root.document.addEventListener("estrada:ad-policy-updated", actualizar);
    var biblioteca = root.document.getElementById("aclib");
    if (biblioteca) biblioteca.addEventListener("load", actualizar);
  }

  if (root.document.readyState === "loading") {
    root.document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  } else {
    iniciar();
  }
})(window);
