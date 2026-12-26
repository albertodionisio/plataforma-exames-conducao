(function () {
  "use strict";
  var PROMO_ROUTES = ["/exames", "/quiz-sinais", "/resultado", "/rever", "/planos"];
  var CATALOG_ROUTE = "/exames";
  var root = document.getElementById("app");
  var banner = null;
  var currentUser;
  var checkedUid = null;
  var profileState = "pending";
  var requestVersion = 0;
  var lastRoute = route();
  var currentSlot = readSlot();

  function route() {
    return (window.location.hash.replace(/^#/, "") || "/").split("?")[0];
  }
  function slotKey() {
    return "estrada.promo.rotation.v1." +
      (currentUser && currentUser.uid ? currentUser.uid : "visitor");
  }
  function readSlot() {
    try { return window.localStorage.getItem(slotKey()) === "affiliate" ? "affiliate" : "upgrade"; }
    catch (_) { return "upgrade"; }
  }
  function hasSavedSlot() {
    try { return window.localStorage.getItem(slotKey()) !== null; } catch (_) { return false; }
  }
  function saveSlot() {
    try { window.localStorage.setItem(slotKey(), currentSlot); } catch (_) {}
  }
  function allowed() {
    if (PROMO_ROUTES.indexOf(route()) === -1) return false;
    // Não mostrar publicidade durante a resolução das perguntas.
    return !(route() === "/quiz-sinais" && document.querySelector(".quiz-em-curso"));
  }
  function ensureBanner() {
    if (!root || !root.parentNode) return false;
    if (!banner) {
      banner = document.createElement("section");
      banner.id = "estrada-banner-afiliado";
      banner.className = "estrada-affiliate-promo";
      banner.hidden = true;
      banner.setAttribute("aria-label", "Programa de afiliados ESTRADA-JB");
      banner.innerHTML =
        "<div class='estrada-affiliate-promo-copy'>" +
          "<p class='estrada-affiliate-promo-kicker'>PROGRAMA DE AFILIADOS</p>" +
          "<h2 class='estrada-affiliate-promo-title'>Ganhe comissões indicando novos assinantes</h2>" +
          "<p class='estrada-affiliate-promo-description'>Partilhe a ESTRADA-JB e receba uma comissão pela primeira assinatura paga de cada pessoa que indicar.</p>" +
        "</div>" +
        "<a class='estrada-affiliate-promo-action' href='/public/afiliados/'>Aceder ao Centro de Afiliados</a>";
    }
    var upgrade = document.getElementById("estrada-banner-upgrade");
    if (upgrade && upgrade.parentNode) {
      if (banner.previousElementSibling !== upgrade) upgrade.insertAdjacentElement("afterend", banner);
    } else if (banner.parentNode !== root.parentNode || banner.nextElementSibling !== root) {
      root.parentNode.insertBefore(banner, root);
    }
    return true;
  }
  function updateVisibility() {
    if (!ensureBanner()) return;
    var upgrade = document.getElementById("estrada-banner-upgrade");
    var show = allowed() && currentUser !== undefined;
    if (route() === CATALOG_ROUTE && !hasSavedSlot()) saveSlot();
    var plansRoute = route() === "/planos";
    var affiliateEligible = !currentUser || profileState === "inactive" ||
      (plansRoute && profileState === "active");
    if (currentUser && profileState !== "inactive" &&
        !(plansRoute && profileState === "active")) affiliateEligible = false;
    if (currentUser && profileState === "active") {
      currentSlot = "upgrade";
      saveSlot();
    }
    // Em Planos, o convite de afiliados é obrigatório e substitui o upgrade,
    // inclusive para quem já aderiu ao programa (atalho para o seu centro).
    var showAffiliate = show && affiliateEligible &&
      (plansRoute || currentSlot === "affiliate");
    if (upgrade) {
      if (!show || plansRoute || showAffiliate) upgrade.hidden = true;
      else if (upgrade.innerHTML.trim()) {
        // Se o perfil não puder ser confirmado, nunca mostrar o convite de
        // afiliado: manter a recomendação de plano que app.js já calculou.
        // Um plano máximo ou uma dispensa continuam ocultos porque app.js
        // deixa o contentor vazio nesses casos.
        upgrade.hidden = false;
      }
    }
    banner.hidden = !showAffiliate;
  }
  async function checkProfile(user) {
    var version = ++requestVersion;
    if (!user) {
      checkedUid = null;
      profileState = "inactive";
      currentSlot = readSlot();
      updateVisibility();
      return;
    }
    if (checkedUid === user.uid && (profileState === "active" || profileState === "inactive")) {
      updateVisibility();
      return;
    }
    checkedUid = user.uid;
    currentSlot = readSlot();
    profileState = "pending";
    updateVisibility();
    try {
      var token = await user.getIdToken();
      var response = await fetch((window.ESTRADA_API_BASE_URL || "") + "/api/affiliates/profile", {
        method: "GET",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" }
      });
      if (!response.ok) throw new Error("Não foi possível confirmar o perfil de afiliado.");
      var data = await response.json();
      if (version !== requestVersion || !currentUser || currentUser.uid !== user.uid) return;
      profileState = data.active ? "active" : "inactive";
    } catch (error) {
      if (version !== requestVersion) return;
      profileState = "unknown";
      console.warn("Não foi possível verificar a adesão ao programa de afiliados.", error && error.message);
    }
    updateVisibility();
  }
  function syncRoute() {
    var nextRoute = route();
    if (nextRoute === CATALOG_ROUTE && lastRoute !== CATALOG_ROUTE) {
      currentSlot = hasSavedSlot() ? (currentSlot === "upgrade" ? "affiliate" : "upgrade") : "upgrade";
      if (currentUser && profileState === "active") currentSlot = "upgrade";
      saveSlot();
    }
    lastRoute = nextRoute;
    updateVisibility();
  }
  function start() {
    if (!root || !window.firebase) return;
    try {
      var config = window.APP && window.APP.firebase;
      var appInstance = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(config);
      window.firebase.auth(appInstance).onAuthStateChanged(function (user) {
        currentUser = user || null;
        checkedUid = null;
        profileState = "pending";
        checkProfile(currentUser);
      });
    } catch (error) {
      console.warn("O sistema de banners não pôde ser inicializado.", error && error.message);
    }
    window.addEventListener("hashchange", syncRoute);
    if (typeof MutationObserver !== "undefined" && document.body) {
      new MutationObserver(function () {
        if (!banner || !banner.isConnected) ensureBanner();
        updateVisibility();
      }).observe(document.body, { childList: true, subtree: true });
    }
    updateVisibility();
  }
  start();
})();