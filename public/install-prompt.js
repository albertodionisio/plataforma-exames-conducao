"use strict";
(function () {
  var deferredPrompt = null;
  var banner, installButton, closeButton, subtitle;
  var isAndroid = /Android/i.test(navigator.userAgent);
  var isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  function hideBanner() {
    if (banner) banner.classList.remove("is-visible");
  }
  function showBanner() {
    if (!banner || !isAndroid || isStandalone) return;
    banner.classList.add("is-visible");
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    if (subtitle) subtitle.textContent = "Instale no telemóvel para abrir como uma aplicação.";
    showBanner();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    isStandalone = true;
    hideBanner();
  });

  document.addEventListener("DOMContentLoaded", function () {
    banner = document.getElementById("estrada-install-banner");
    installButton = document.getElementById("estrada-install-button");
    closeButton = document.getElementById("estrada-install-close");
    subtitle = document.getElementById("estrada-install-subtitle");
    if (!banner || !isAndroid || isStandalone) return;

    showBanner();

    installButton.addEventListener("click", async function () {
      if (!deferredPrompt) {
        if (subtitle) subtitle.textContent = "No Chrome, abre o menu ⋮ e escolhe «Instalar aplicação» ou «Adicionar ao ecrã inicial», se essa opção estiver disponível.";
        return;
      }
      deferredPrompt.prompt();
      var choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") hideBanner();
      else if (subtitle) subtitle.textContent = "Podes instalar mais tarde pelo menu ⋮ do Chrome.";
    });

    closeButton.addEventListener("click", hideBanner);
  });
})();
