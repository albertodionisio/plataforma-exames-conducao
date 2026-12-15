"use strict";
(function () {
  var deferredPrompt = null;
  var overlay, installButton, closeButton, laterButton, neverButton;
  var isAndroid = /Android/i.test(navigator.userAgent);
  var isTwa = document.referrer.indexOf("android-app://app.vercel.plataforma_exames_conducao.twa") === 0;
  var isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true || isTwa;
  var dismissedKey = "estrada.install.dismissed.v1";
  var neverKey = "estrada.install.never.v1";

  function hidePrompt() {
    if (!overlay) return;
    overlay.classList.remove("is-visible");
    overlay.setAttribute("aria-hidden", "true");
  }
  function showPrompt() {
    if (!overlay || !isAndroid || isStandalone || !deferredPrompt) return;
    try {
      if (localStorage.getItem(neverKey) === "1" || sessionStorage.getItem(dismissedKey) === "1") return;
    } catch (_) {}
    overlay.classList.add("is-visible");
    overlay.setAttribute("aria-hidden", "false");
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    showPrompt();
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
    if (!overlay || !isAndroid || isStandalone) return;

    // Só mostrar o convite quando o navegador disponibilizar uma instalação real.
    // Evita um botão aparentemente ativo que não consegue abrir o diálogo de instalação.
    showPrompt();

    installButton.addEventListener("click", async function () {
      if (!deferredPrompt) {
        hidePrompt();
        return;
      }
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      if (choice && choice.outcome === "accepted") hidePrompt();
      else hidePrompt();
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
