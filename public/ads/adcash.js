(function (window, document) {
  "use strict";
  var config = window.ESTRADA_ADS_CONFIG || { enabled: false, zones: {} };
  var slots = {
    "catalogo-superior": { zone: "catalogTop", width: 728, height: 90, plans: ["free", "weekly_basic", "weekly_full", "monthly_basic"] },
    "quiz-sinais-superior": { zone: "quizSigns", width: 728, height: 90, plans: ["free", "weekly_basic", "weekly_full", "monthly_basic"] },
    "catalogo-entre-exames": { zone: null, width: 300, height: 250, plans: ["free"] },
    "catalogo-inferior": { zone: "catalogBottom250", width: 250, height: 250, plans: ["free", "weekly_basic", "weekly_full"] },
    "planos-superior": { zone: null, width: 728, height: 90, plans: ["free", "weekly_basic", "weekly_full", "monthly_basic"] },
    "planos-entre-semanal-mensal": { zone: null, width: 728, height: 90, plans: ["free", "weekly_basic"] },
    "planos-inferior": { zone: null, width: 350, height: 220, plans: ["free"] },
    "resultado-exame-inferior": { zone: null, width: 300, height: 250, plans: ["free", "weekly_basic"] },
    "revisao-exame-superior": { zone: null, width: 300, height: 250, plans: ["free"] },
    "revisao-entre-perguntas": { zone: null, width: 300, height: 250, plans: ["free"] },
    "revisao-exame-inferior": { zone: null, width: 300, height: 250, plans: ["free"] },
    "codigo-estrada-cabecalho": { zone: null, width: 728, height: 90, plans: ["free", "weekly_basic"] },
    "sinais-transito-cabecalho": { zone: null, width: 728, height: 90, plans: ["free"] },
    "quiz-configuracao-inferior": { zone: "quizBottom250", width: 250, height: 250, plans: ["free", "weekly_basic", "weekly_full"] },
    "quiz-resultado-inferior": { zone: "quizBottom250", width: 250, height: 250, plans: ["free", "weekly_basic", "weekly_full"] }
  };
  var planProvider = function () { return "free"; };
  var libraryPromise = null;
  var pushRoutes = Object.create(null);

  function planCode() {
    try { return String(planProvider() || "free"); } catch (_) { return "free"; }
  }
  function zoneFor(slot) {
    return slot && slot.zone ? String(config.zones && config.zones[slot.zone] || "").trim() : "";
  }
  function html(slotId) {
    var slot = slots[slotId], plan = planCode();
    if (!config.enabled || !slot || !slot.plans.includes(plan) || !zoneFor(slot)) return "";
    return "<div class='adcash-slot adcash-slot--" + slot.width + "x" + slot.height +
      "' id='estrada-ad-" + slotId + "' data-adcash-slot='" + slotId +
      "' aria-label='Publicidade'></div>";
  }
  function loadLibrary() {
    if (window.aclib) return Promise.resolve(window.aclib);
    if (libraryPromise) return libraryPromise;
    libraryPromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "https://www.acscdn.com/script/aclib.js";
      script.async = true;
      script.onload = function () {
        if (window.aclib) resolve(window.aclib);
        else reject(new Error("A biblioteca AdCash carregou sem disponibilizar aclib."));
      };
      script.onerror = function () { reject(new Error("Não foi possível carregar a biblioteca AdCash.")); };
      document.head.appendChild(script);
    }).catch(function (error) {
      libraryPromise = null;
      throw error;
    });
    return libraryPromise;
  }
  function hasCreative(element) {
    return !!(element && element.children && element.children.length);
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
    element.style.width = slot.width + "px";
    element.style.maxWidth = "100%";
    loadLibrary().then(function (aclib) {
      if (!element.isConnected) return;
      if (!aclib || typeof aclib.runBanner !== "function") throw new Error("runBanner não está disponível na biblioteca AdCash.");
      var observer = typeof MutationObserver === "function" ? new MutationObserver(function () {
        if (hasCreative(element)) {
          element.classList.add("adcash-slot--loaded");
          observer.disconnect();
        }
      }) : null;
      if (observer) observer.observe(element, { childList: true, subtree: true });
      aclib.runBanner({ zoneId: zoneId, renderIn: "#" + element.id });
      window.setTimeout(function () {
        if (observer) observer.disconnect();
        if (!hasCreative(element) && element.parentNode) element.remove();
        else if (hasCreative(element)) element.classList.add("adcash-slot--loaded");
      }, 12000);
    }).catch(function (error) {
      if (element.parentNode) element.remove();
      if (window.console && console.warn) console.warn("AdCash [" + slotId + "]:", error.message);
    });
  }
  function mount(root) {
    if (!root || !config.enabled) return;
    Array.prototype.forEach.call(root.querySelectorAll("[data-adcash-slot]"), render);
  }


  function runInterstitial(zoneId, allowedPlans) {
    if (!config.enabled || !String(zoneId || "").trim()) return Promise.resolve(false);
    if (Array.isArray(allowedPlans) && allowedPlans.indexOf(planCode()) === -1) return Promise.resolve(false);
    return loadLibrary().then(function (aclib) {
      if (!aclib || typeof aclib.runInterstitial !== "function")
        throw new Error("runInterstitial não está disponível na biblioteca AdCash.");
      aclib.runInterstitial({ zoneId: String(zoneId).trim() });
      return true;
    }).catch(function (error) {
      if (window.console && console.warn) console.warn("AdCash [interstitial]:", error.message);
      return false;
    });
  }

  window.ESTRADA_ADS = {
    slots: slots,
    html: html,
    mount: mount,
    runInterstitial: runInterstitial,
    interstitialHintHTML: function (zoneId, allowedPlans) {
      if (!config.enabled || !String(zoneId || "").trim()) return "";
      if (Array.isArray(allowedPlans) && allowedPlans.indexOf(planCode()) === -1) return "";
      return "<div class='adcash-espera-interstitial' role='status' aria-live='polite'>" +
        "<span class='adcash-espera-seta' aria-hidden='true'>↓</span>" +
        "<span class='adcash-espera-texto'>Aguarde aqui pelo anúncio</span></div>";
    },
    setPlanProvider: function (provider) {
      if (typeof provider === "function") planProvider = provider;
    }
  };
})(window, document);
