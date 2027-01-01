/* Espaços reservados. Ligados no Catálogo: AdCash 12608622 (300×250, fundo) e 12608614 (In-Page Push). */
(function (window) {
  "use strict";
  var slots = {
    "catalogo-entre-exames": { size: "300x100", plans: ["free"] },
    "catalogo-inferior": { size: "336x280", plans: ["free", "weekly_basic", "weekly_full"] },
    "catalogo-hilltop-300x250": { size: "300x250", plans: ["free", "weekly_basic", "weekly_full"] },
    "catalogo-hilltop-300x250-segundo": { size: "300x250", plans: ["free", "weekly_basic", "weekly_full"] },
    "codigo-estrada-cabecalho": { size: "468x60", plans: ["free", "weekly_basic"] },
    "sinais-transito-cabecalho": { size: "468x60", plans: ["free"] },
    "quiz-configuracao-inferior": { size: "336x280", plans: ["free", "weekly_basic", "weekly_full"] }
  };
  var planProvider = function () { return "free"; };
  function html(id) {
    var slot = slots[id], plan;
    try { plan = String(planProvider() || "free"); } catch (_) { plan = "free"; }
    if (!slot || !slot.plans.includes(plan)) return "";
    return "<div class='espaco-reservado espaco-reservado--" + slot.size +
      "' data-espaco-reservado='" + id + "' aria-hidden='true'></div>";
  }
  var biblioteca = null;
  var pushPedido = false;
  function carregarBiblioteca() {
    if (biblioteca) return biblioteca;
    biblioteca = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.id = "aclib";
      script.async = true;
      script.src = "https://www.acscdn.com/script/aclib.js";
      script.onload = resolve;
      script.onerror = function () { biblioteca = null; script.remove(); reject(); };
      document.head.appendChild(script);
    });
    return biblioteca;
  }

  function mount(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("[data-espaco-reservado='catalogo-inferior']").forEach(function (caixa) {
      if (caixa.dataset.anuncioPedido) return;
      caixa.dataset.anuncioPedido = "1";
      carregarBiblioteca().then(function () {
        if (!caixa.isConnected) return;
        var chamada = document.createElement("script");
        chamada.text = "aclib.runBanner({ zoneId: '12608622' });";
        caixa.appendChild(chamada);
        // O push é flutuante: pede-se uma única vez por visita, a partir do Catálogo.
        if (!pushPedido) {
          pushPedido = true;
          var push = document.createElement("script");
          push.text = "aclib.runInPagePush({ zoneId: '12608614', maxAds: 2 });";
          document.head.appendChild(push);
        }
      }, function () { delete caixa.dataset.anuncioPedido; });
    });
  }


  var referralBanners = {
    "sinais-referencia": "https://static.hilltopads.com/other/banners/pub/huge_income/728x90.gif",
    "codigo-referencia": "https://static.hilltopads.com/other/banners/pub/get_high_ecpm/728x90.gif",
    "quiz-referencia": "https://static.hilltopads.com/other/banners/pub/make_big_money/728x90.gif"
  };
  function referralHTML(id) {
    var src = referralBanners[id];
    if (!src) return "";
    return "<aside class='hilltop-referral hilltop-referral--" + id + "' aria-label='Publicidade e indicação HilltopAds'>" +
      "<a href='https://hilltopads.com/?ref=421829' target='_blank' rel='sponsored noopener noreferrer' aria-label='Conhecer a HilltopAds através do link de indicação'>" +
      "<img src='" + src + "' width='728' height='90' loading='lazy' decoding='async' alt='HilltopAds — conheça a plataforma de publicidade'>" +
      "</a></aside>";
  }
\n  window.ESTRADA_ADS = {
    slots: slots,
    html: html,\n    referralHTML: referralHTML,
    mount: mount,
    setPlanProvider: function (provider) {
      if (typeof provider === "function") planProvider = provider;
    }
  };
})(window);
