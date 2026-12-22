"use strict";
const fs = require("node:fs");
const path = require("node:path");
function lerZona(nome) {
  const valor = String(process.env[nome] || "").trim();
  return /^\d+$/.test(valor) ? valor : "";
}
const enabled = /^(1|true|yes|on)$/i.test(String(process.env.VITE_ADS_ENABLED || "").trim());
const zones = {
  "catalogo-inferior-300x250": lerZona("VITE_ADCASH_ZONE_CATALOGO_INFERIOR_250X250"),
  "quiz-inferior-300x250": lerZona("VITE_ADCASH_ZONE_QUIZ_INFERIOR_250X250")
};
const config = { enabled: enabled && Object.values(zones).some(Boolean), zones };
const destino = path.join(__dirname, "..", "public", "adcash-config.js");
const conteudo = "window.ESTRADA_ADS_CONFIG = Object.freeze(" + JSON.stringify(config, null, 2) + ");\n";
fs.writeFileSync(destino, conteudo, "utf8");
console.log("Configuração AdCash gerada: " + (config.enabled ? "activada" : "desactivada") +
  "; zonas Display 300x250 configuradas: " + Object.values(zones).filter(Boolean).length + ".");
