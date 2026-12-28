(function (window, document) {
  "use strict";
  var config = { enabled: true, zones: { catalogTop: "", quizSigns: "", catalogBottom336: "12605718", catalogMiddle300x100: "12606070", quizConfig336: "12605690", trafficSignsHeader: "12607682", roadCodeHeader: "12607690", quizBottom250: "", quizInPagePush: "", plansVideoSlider: "12606110" } };
  var slots = {
    "catalogo-superior": { zone: "catalogTop", width: 728, height: 90, plans: ["free", "weekly_basic", "weekly_full", "monthly_basic"] },
    "quiz-sinais-superior": { zone: "quizSigns", width: 728, height: 90, plans: ["free", "weekly_basic", "weekly_full", "monthly_basic"] },
    "catalogo-entre-exames": { zone: "catalogMiddle300x100", width: 300, height: 100, plans: ["free"] },
    "catalogo-inferior": { zone: "catalogBottom336", width: 336, height: 280, plans: ["free", "weekly_basic", "weekly_full"] },
    "planos-superior": { zone: null, width: 728, height: 90, plans: ["free", "weekly_basic", "weekly_full", "monthly_basic"] },
    "planos-entre-semanal-mensal": { zone: null, width: 728, height: 90, plans: ["free", "weekly_basic"] },
    "planos-inferior": { zone: "plansVideoSlider", format: "videoSlider", width: "100%", height: 0, plans: ["free"] },
    "resultado-exame-inferior": { zone: null, width: 300, height: 250, plans: ["free", "weekly_basic"] },
    "revisao-exame-superior": { zone: null, width: 300, height: 250, plans: ["free"] },
    "revisao-entre-perguntas": { zone: null, width: 300, height: 250, plans: ["free"] },
    "revisao-exame-inferior": { zone: null, width: 300, height: 250, plans: ["free"] },
    "codigo-estrada-cabecalho": { zone: "roadCodeHeader", width: 468, height: 60, plans: ["free", "weekly_basic"] },
    "sinais-transito-cabecalho": { zone: "trafficSignsHeader", width: 468, height: 60, plans: ["free"] },
    "quiz-configuracao-inferior": { zone: "quizConfig336", width: 336, height: 280, plans: ["free", "weekly_basic", "weekly_full"] },
    "quiz-resultado-inferior": { zone: "quizBottom250", width: 250, height: 250, plans: ["free", "weekly_basic", "weekly_full"] }
  };
  var planProvider = function () { return "free"; };
  var libraryPromise = null;

  function planCode() {
    try { return String(planProvider() || "free"); } catch (_) { return "free"; }
  }
  function zoneFor(slot) {
    return slot && slot.zone ? String(config.zones && config.zones[slot.zone] || "").trim() : "";
  }
  function html(slotId) {
    var slot = slots[slotId], plan = planCode();
    if (!config.enabled || !slot || !slot.plans.includes(plan) || !zoneFor(slot)) return "";
    var sizeClass = slot.format === "videoSlider" ? "adcash-slot--video-slider" : "adcash-slot--" + slot.width + "x" + slot.height;
    return "<div class='adcash-slot " + sizeClass +
      "' id='estrada-ad-" + slotId + "' data-adcash-slot='" + slotId +
      "' aria-label='Publicidade'></div>";
  }
  function loadLibrary() {
    if (window.aclib) return Promise.resolve(window.aclib);
    if (libraryPromise) return libraryPromise;
    libraryPromise = new Promise(function (resolve, reject) {
      var script = document.getElementById("adcash-library");
      // Uma etiqueta que já terminou sem disponibilizar aclib é substituída; a que ainda está a carregar é aguardada.
      if (script && script.dataset && script.dataset.estado) {
        script.parentNode.removeChild(script);
        script = null;
      }
      var criar = !script;
      if (criar) {
        script = document.createElement("script");
        script.id = "adcash-library";
        script.src = "https://www.acscdn.com/script/aclib.js";
        script.async = true;
      }
      function falhar(mensagem) {
        if (script.parentNode) script.parentNode.removeChild(script);
        reject(new Error(mensagem));
      }
      script.addEventListener("load", function () {
        if (window.aclib) resolve(window.aclib);
        else falhar("A biblioteca AdCash carregou sem disponibilizar aclib.");
      }, { once: true });
      script.addEventListener("error", function () {
        falhar("Não foi possível carregar a biblioteca AdCash.");
      }, { once: true });
      if (criar) document.head.appendChild(script);
    }).catch(function (error) {
      libraryPromise = null;
      throw error;
    });
    return libraryPromise;
  }
  function hasCreative(element, invocationScript) {
    if (!element || !element.children) return false;
    return Array.prototype.some.call(element.children, function (child) {
      return child !== invocationScript && String(child.tagName || "").toLowerCase() !== "script";
    });
  }
  function render(element) {
    var slotId = element && element.getAttribute("data-adcash-slot");
    var slot = slots[slotId], zoneId = zoneFor(slot);
    if (!config.enabled || !slot || !zoneId || !slot.plans.includes(planCode())) {
      if (element && element.parentNode) element.remove();
      return;
    }
    if (element.dataset.adcashStarted === "1") return;
    element.dataset.adcashStarted = "1";
    element.style.width = typeof slot.width === "number" ? slot.width + "px" : String(slot.width || "100%");
    element.style.maxWidth = "100%";
    element.style.minHeight = slot.height > 0 ? slot.height + "px" : "0";
    loadLibrary().then(function (aclib) {
      if (!element.isConnected) return;
      var method = slot.format === "videoSlider" ? "runVideoSlider" : "runBanner";
      if (!aclib || typeof aclib[method] !== "function") throw new Error(method + " não está disponível na biblioteca AdCash.");
      var invocationScript = document.createElement("script");
      invocationScript.type = "text/javascript";
      var observer = typeof MutationObserver === "function" ? new MutationObserver(function () {
        if (hasCreative(element, invocationScript)) {
          element.classList.add("adcash-slot--loaded");
          observer.disconnect();
        }
      }) : null;
      if (observer) observer.observe(element, { childList: true, subtree: true });
      // A etiqueta oficial AdCash executa dentro do contentor: o criativo é injectado no elemento pai do script.
      invocationScript.text = "aclib." + method + "({ zoneId: " + JSON.stringify(zoneId) + " });";
      element.appendChild(invocationScript);
      if (hasCreative(element, invocationScript)) {
        element.classList.add("adcash-slot--loaded");
        if (observer) observer.disconnect();
      }
      // A posição permanece reservada mesmo quando a AdCash demora ou não entrega criativo.
    }).catch(function (error) {
      if (window.console && console.warn) console.warn("AdCash [" + slotId + "]:", error.message);
    });
  }
  function mount(root) {
    if (!root || !config.enabled) return;
    Array.prototype.forEach.call(root.querySelectorAll("[data-adcash-slot]"), render);
  }

  window.ESTRADA_ADS = {
    slots: slots,
    html: html,
    mount: mount,
    setPlanProvider: function (provider) {
      if (typeof provider === "function") planProvider = provider;
    }
  };
})(window, document);
