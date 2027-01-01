/* HilltopAds — zona MultiTag Banner 300x250 fornecida pelo proprietário. */
(function (window) {
  "use strict";
  var selector = "[data-espaco-reservado='catalogo-hilltop-300x250']";
  var bootstrap = [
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

  function mount(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll(selector).forEach(function (slot) {
      if (slot.dataset.hilltopadsStarted) return;
      slot.dataset.hilltopadsStarted = "1";
      var script = document.createElement("script");
      script.text = bootstrap;
      slot.appendChild(script);
    });
  }

  window.ESTRADA_HILLTOPADS = { mount: mount };
})(window);
