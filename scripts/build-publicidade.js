"use strict";
const fs = require("node:fs");
const path = require("node:path");

// IDs AdCash definidos directamente no código, sem variáveis de ambiente.
const config = {
  enabled: true,
  zones: {
    "catalogo-inferior-300x250": "12586502",
    "quiz-inferior-300x250": "12586494"
  }
};
const destino = path.join(__dirname, "..", "public", "adcash-config.js");
const conteudo = "window.ESTRADA_ADS_CONFIG = Object.freeze(" + JSON.stringify(config, null, 2) + ");\n";
fs.writeFileSync(destino, conteudo, "utf8");
console.log("Configuração AdCash gerada: activada; duas zonas Display 300x250 definidas directamente no código.");
