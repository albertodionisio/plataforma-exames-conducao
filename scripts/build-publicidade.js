"use strict";
const fs = require("node:fs");
const path = require("node:path");

function lerZona(nome) {
  const valor = String(process.env[nome] || "").trim();
  return /^\d+$/.test(valor) ? valor : "";
}

const enabled = /^(1|true|yes|on)$/i.test(String(process.env.VITE_ADS_ENABLED || "").trim());
const zones = {
  "catalogo-superior": lerZona("VITE_ADCASH_ZONE_CATALOGO_728X90"),
  "quiz-sinais-in-page-push": lerZona("VITE_ADCASH_ZONE_QUIZ_IN_PAGE_PUSH")
};
const config = { enabled: enabled && Object.values(zones).some(Boolean), zones };
const destino = path.join(__dirname, "..", "public", "adcash-config.js");
const conteudo = "window.ESTRADA_ADS_CONFIG = Object.freeze(" + JSON.stringify(config, null, 2) + ");\n";
fs.writeFileSync(destino, conteudo, "utf8");
console.log("Configuração AdCash gerada: " + (config.enabled ? "activada" : "desactivada") +
  "; zonas configuradas: " + Object.values(zones).filter(Boolean).length + ".");
