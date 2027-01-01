/* HilltopAds — duas zonas MultiTag Banner fornecidas pelo proprietário. */
(function (window) {
  "use strict";
  var firstSelector = "[data-espaco-reservado='catalogo-hilltop-300x250']";
  var secondSelector = "[data-espaco-reservado='catalogo-hilltop-300x250-segundo']";
  var quizSelector = "[data-espaco-reservado='quiz-hilltop-terceiro']";
  var firstBootstrap = [
    "(function(nvk){",
    "var d = document,",
    "    s = d.createElement('script'),",
    "    l = d.currentScript || d.scripts[d.scripts.length - 1];",
    "s.settings = nvk || {};",
    "s.src = \"//agonizingenthusiasm.com/bRX/VesQd.G/lx0yYRW/cR/eepmH9fu/ZmUOlFkFPBTLcc4CMzTpE/1/O/DPk_tzNyzSgbxtMSTEUJ5fMmwj\";",
    "s.async = true;",
    "s.referrerPolicy = 'no-referrer-when-downgrade';",
    "l.parentNode.insertBefore(s, l);",
    "})({})"
  ].join("\n");
  var secondBootstrap = [
    "(function(zwid){",
    "var d = document,",
    "    s = d.createElement('script'),",
    "    l = d.currentScript || d.scripts[d.scripts.length - 1];",
    "s.settings = zwid || {};",
    "s.src = \"//agonizingenthusiasm.com/bEX.VBsfdwGvlp0fY/WAce/ledmM9-uWZtUKlZkiP/TLcD4dMJTDEr2jMuD/ExtQNlzfgox_MyTzYzwSNoQR\";",
    "s.async = true;",
    "s.referrerPolicy = 'no-referrer-when-downgrade';",
    "l.parentNode.insertBefore(s, l);",
    "})({})"
  ].join("\n");

  function mountSelector(root, selector, bootstrap) {
    root.querySelectorAll(selector).forEach(function (slot) {
      if (slot.dataset.hilltopadsStarted) return;
      slot.dataset.hilltopadsStarted = "1";
      var script = document.createElement("script");
      script.text = bootstrap;
      slot.appendChild(script);
    });
  }
  var quizBootstrap = [
    "(function(tcgkuh){",
    "var d = document,",
    "    s = d.createElement('script'),",
    "    l = d.currentScript || d.scripts[d.scripts.length - 1];",
    "s.settings = tcgkuh || {};",
    "s.src = \"//agonizingenthusiasm.com/bPXBVjs/d.GTlK0QY/WYca/xe/mJ9vu-ZpULlpk/PMTdcl4xM/TfEL5/M/zrMgtaNBzQgtxRMKTykizJNGww\";",
    "s.async = true;",
    "s.referrerPolicy = 'no-referrer-when-downgrade';",
    "l.parentNode.insertBefore(s, l);",
    "})({})"
  ].join("\n");

  function mount(root) {
    if (!root || !root.querySelectorAll) return;
    mountSelector(root, firstSelector, firstBootstrap);
    mountSelector(root, secondSelector, secondBootstrap);
    mountSelector(root, quizSelector, quizBootstrap);
  }
  window.ESTRADA_HILLTOPADS = { mount: mount };
})(window);
