(function () {
  "use strict";
  // PUB-002: zonas oficiais criadas na conta AdCash do proprietário.
  // O bloco 250x250 fica reservado às duas posições do Quiz; os restantes
  // espaços usam o formato responsivo 300x250.
  var ZONAS = {
    principal: "12575474",
    quadrado: "12575374"
  };
  var selector = ".adcash-slot[data-adcash-placement]";
  var tentativas = 0;
  var maxTentativas = 100;

  function zonaPara(slot) {
    var posicao = slot.getAttribute("data-adcash-placement") || "";
    return posicao.indexOf("quiz-") === 0 ? ZONAS.quadrado : ZONAS.principal;
  }

  function activar(slot) {
    if (!slot || slot.dataset.adcashEstado || !document.documentElement.contains(slot)) return;
    var zona = zonaPara(slot);
    slot.dataset.adcashEstado = "a-preparar";
    slot.hidden = false;
    slot.classList.add("adcash-slot-activo");
    var contentor = document.createElement("div");
    contentor.className = "adcash-banner";
    contentor.style.width = "100%";
    contentor.style.maxWidth = zona === ZONAS.quadrado ? "250px" : "300px";
    contentor.style.minHeight = zona === ZONAS.quadrado ? "250px" : "250px";
    slot.appendChild(contentor);
    // O script tem de ser inserido num elemento já ligado ao documento;
    // scripts adicionados a contentores desligados podem nunca executar.
    var tag = document.createElement("script");
    tag.type = "text/javascript";
    tag.text = "aclib.runBanner({zoneId: '" + zona + "'});";
    contentor.appendChild(tag);
    slot.dataset.adcashEstado = "activo";
  }

  function procurar() {
    if (!window.aclib || typeof window.aclib.runBanner !== "function") return false;
    document.querySelectorAll(selector).forEach(activar);
    return true;
  }

  function iniciar() {
    if (procurar()) return;
    if (tentativas >= maxTentativas) return;
    tentativas += 1;
    window.setTimeout(iniciar, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  } else {
    iniciar();
  }
  var observador = new MutationObserver(function () {
    procurar();
  });
  observador.observe(document.documentElement, { childList: true, subtree: true });
})();
