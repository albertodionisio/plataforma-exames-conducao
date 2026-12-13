"use strict";
(function () {
  var deferredPrompt = null;
  var overlay, installButton, closeButton, laterButton, neverButton, subtitle;
  var isAndroid = /Android/i.test(navigator.userAgent);
  var isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  var dismissedKey = "estrada.install.dismissed.v1";
  var neverKey = "estrada.install.never.v1";

  function hidePrompt() {
    if (!overlay) return;
    overlay.classList.remove("is-visible");
    overlay.setAttribute("aria-hidden", "true");
  }
  function showPrompt() {
    if (!overlay || !isAndroid || isStandalone) return;
    try {
      if (localStorage.getItem(neverKey) === "1" || sessionStorage.getItem(dismissedKey) === "1") return;
    } catch (_) {}
    overlay.classList.add("is-visible");
    overlay.setAttribute("aria-hidden", "false");
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
  });
  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    isStandalone = true;
    hidePrompt();
  });

  document.addEventListener("DOMContentLoaded", function () {
    overlay = document.getElementById("estrada-install-overlay");
    installButton = document.getElementById("estrada-install-button");
    closeButton = document.getElementById("estrada-install-close");
    laterButton = document.getElementById("estrada-install-later");
    neverButton = document.getElementById("estrada-install-never");
    subtitle = document.getElementById("estrada-install-subtitle");
    if (!overlay || !isAndroid || isStandalone) return;

    window.setTimeout(showPrompt, 1400);

    installButton.addEventListener("click", async function () {
      if (!deferredPrompt) {
        if (subtitle) subtitle.textContent = "Se o pedido de instalação do navegador não estiver disponível, abre o menu ⋮ do Chrome e escolhe «Instalar aplicação», se essa opção aparecer.";
        return;
      }
      deferredPrompt.prompt();
      var choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") hidePrompt();
      else if (subtitle) subtitle.textContent = "Podes instalar mais tarde. A plataforma continuará disponível no navegador.";
    });

    function dismissForSession() {
      try { sessionStorage.setItem(dismissedKey, "1"); } catch (_) {}
      hidePrompt();
    }
    closeButton.addEventListener("click", dismissForSession);
    laterButton.addEventListener("click", dismissForSession);
    neverButton.addEventListener("click", function () {
      try { localStorage.setItem(neverKey, "1"); } catch (_) {}
      hidePrompt();
    });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) dismissForSession();
    });
  });
})();
