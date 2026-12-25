(function () {
  "use strict";
  var ROUTES = ["/", "/exames", "/quiz-sinais", "/resultado", "/rever"];
  var root = document.getElementById("app");
  var banner = null;
  var currentUser;
  var checkedUid = null;
  var profileState = "pending";
  var requestVersion = 0;

  function route() {
    return (window.location.hash.replace(/^#/, "") || "/").split("?")[0];
  }
  function allowed() {
    return ROUTES.indexOf(route()) !== -1;
  }
  function dismissedKey() {
    return "estrada.affiliate-promo.dismissed." + (currentUser && currentUser.uid ? currentUser.uid : "visitor");
  }
  function isDismissed() {
    try { return window.localStorage.getItem(dismissedKey()) === "1"; } catch (_) { return false; }
  }
  function ensureBanner() {
    if (!root || !root.parentNode) return false;
    if (!banner) {
      banner = document.createElement("section");
      banner.id = "estrada-banner-afiliado";
      banner.className = "estrada-affiliate-promo";
      banner.hidden = true;
      banner.setAttribute("aria-label", "Convite para o programa de afiliados ESTRADA-JB");
      banner.innerHTML =
        "<div class='estrada-affiliate-promo-copy'>" +
          "<p class='estrada-affiliate-promo-kicker'>PROGRAMA DE AFILIADOS</p>" +
          "<h2 class='estrada-affiliate-promo-title'>Partilha a ESTRADA-JB e ganha comissões</h2>" +
          "<p class='estrada-affiliate-promo-description'>Convida novos utilizadores e recebe 15% a 25% pela primeira assinatura paga de cada pessoa indicada.</p>" +
        "</div>" +
        "<a class='estrada-affiliate-promo-action' href='/public/afiliados/'>Tornar-me afiliado</a>" +
        "<button class='estrada-affiliate-promo-close' type='button' aria-label='Fechar convite'>×</button>";
      banner.querySelector(".estrada-affiliate-promo-close").addEventListener("click", function () {
        try { window.localStorage.setItem(dismissedKey(), "1"); } catch (_) {}
        banner.hidden = true;
      });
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
    if (!allowed() || currentUser === undefined || isDismissed()) {
      banner.hidden = true;
      return;
    }
    if (currentUser && profileState !== "inactive") {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;
  }
  async function checkProfile(user) {
    var version = ++requestVersion;
    if (!user) {
      checkedUid = null;
      profileState = "inactive";
      updateVisibility();
      return;
    }
    if (checkedUid === user.uid && (profileState === "active" || profileState === "inactive")) {
      updateVisibility();
      return;
    }
    checkedUid = user.uid;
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
      console.warn("O convite de afiliados não pôde ser inicializado.", error && error.message);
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
