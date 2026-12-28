"use strict";
const fs = require("node:fs");
const path = require("node:path");

let base = String(process.env.VITE_API_BASE_URL || "").trim();
if (base.endsWith("/")) base = base.slice(0, -1);
if (base && !/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(base)) {
  throw new Error("VITE_API_BASE_URL deve ser uma origem HTTPS sem caminho.");
}
function env(name) { return String(process.env[name] || "").trim(); }
const adsEnabled = /^(1|true|yes)$/i.test(env("VITE_ADS_ENABLED"));
const zones = {
  catalogTop: env("VITE_ADCASH_ZONE_CATALOGO_728X90") || env("VITE_ADCASH_ZONE_CATALOGO"),
  catalogBottom336: env("VITE_ADCASH_ZONE_CATALOGO_INFERIOR_336X280"),
  catalogMiddle300x100: env("VITE_ADCASH_ZONE_CATALOGO_MEIO_300X100"),
  quizConfig336: env("VITE_ADCASH_ZONE_QUIZ_CONFIGURACAO_336X280"),
  trafficSignsHeader: env("VITE_ADCASH_ZONE_SINAIS_TRANSITO_728X90"),
  roadCodeHeader: env("VITE_ADCASH_ZONE_CODIGO_ESTRADA_728X90"),
  quizBottom250: env("VITE_ADCASH_ZONE_QUIZ_INFERIOR_250X250"),
  quizInPagePush: env("VITE_ADCASH_ZONE_QUIZ_IN_PAGE_PUSH"),
  quizSigns: env("VITE_ADCASH_ZONE_QUIZ_SINAIS"),
  plansVideoSlider: env("VITE_ADCASH_ZONE_PLANOS_VIDEO_SLIDER")
};
const configured = Object.keys(zones).filter(key => Boolean(zones[key]));
const content = "window.ESTRADA_API_BASE_URL = " + JSON.stringify(base) + ";\n" +
  "window.ESTRADA_ADS_CONFIG = " + JSON.stringify({ enabled: adsEnabled, zones }) + ";\n";
fs.writeFileSync(path.join(__dirname, "..", "public", "api-config.js"), content, "utf8");
console.log("Configuração API gerada: " + (base ? "backend externo configurado" : "API relativa (desenvolvimento/local)") + ".");
console.log("AdCash: " + (adsEnabled ? "activo" : "desactivado") +
  "; zonas configuradas: " + (configured.length ? configured.join(", ") : "nenhuma") + ".");
