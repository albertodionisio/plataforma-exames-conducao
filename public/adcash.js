(function () {
  "use strict";
  // PUB-002: zonas oficiais criadas na conta AdCash do proprietário.
  // O bloco 250x250 fica reservado às duas posições do Quiz; os restantes
  // espaços usam o formato responsivo 300x250.
  var ZONAS = {
    principal: "12575474",
    quadrado: "12575374",
    faixa: "12575502"
  };
  var selector = ".adcash-slot[data-adcash-placement]";
  var tentativas = 0;
  var maxTentativas = 100;

  function zonaPara(slot) {
    var posicao = slot.getAttribute("data-adcash-placement") || "";
    if (posicao.indexOf("quiz-") === 0) return ZONAS.quadrado;
    if (posicao.indexOf("cabecalho") !== -1) return ZONAS.faixa;
    return ZONAS.principal;
  }

  function activar(slot) {
    if (!slot || slot.dataset.adcashEstado || !document.documentElement.contains(slot)) return;
    var zona = zonaPara(slot);
    if (!slot.id) {
      var chave = (slot.getAttribute("data-adcash-placement") || "slot")
        .toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
      slot.id = "adcash-" + chave;
    }
    slot.dataset.adcashEstado = "a-preparar";
    slot.hidden = false;
    slot.classList.add("adcash-slot-activo");
    var contentor = document.createElement("div");
    contentor.className = "adcash-banner";
    contentor.style.width = "100%";
    contentor.id = slot.id + "-render";
    contentor.style.width = "100%";
    contentor.style.maxWidth = "300px";
    contentor.style.minHeight = zona === ZONAS.faixa ? "100px" : "250px";
    slot.appendChild(contentor);
    // O script tem de ser inserido num elemento já ligado ao documento;
    // scripts adicionados a contentores desligados podem nunca executar.
    var tag = document.createElement("script");
    tag.type = "text/javascript";
    tag.text = "aclib.runBanner({zoneId: '" + zona + "', renderIn: '#" + contentor.id + "'});";
    contentor.appendChild(tag);
    slot.dataset.adcashEstado = "activo";
  }

  function iniciarPopUnder() {
    if (window.__estradaAdcashPopUnderTentado) return;
    if (!window.aclib || typeof window.aclib.runPop !== "function") return;
    // A zona Pop-Under é global: não a voltar a executar em cada navegação SPA
    // nem em cada mutação do DOM.
    window.__estradaAdcashPopUnderTentado = true;
    try {
      window.aclib.runPop({ zoneId: "12575366" });
    } catch (erro) {
      console.warn("[ESTRADA-JB] Não foi possível iniciar a zona AdCash Pop-Under.", erro);
    }
  }

  function procurar() {
    if (!window.aclib || typeof window.aclib.runBanner !== "function") return false;
    document.querySelectorAll(selector).forEach(activar);
    iniciarPopUnder();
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
