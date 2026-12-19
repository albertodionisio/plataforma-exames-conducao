"use strict";
const fs = require("node:fs");
const path = require("node:path");
let base = String(process.env.VITE_API_BASE_URL || "").trim();
if (base.endsWith("/")) base = base.slice(0, -1);
if (base && !/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(base)) {
  throw new Error("VITE_API_BASE_URL deve ser uma origem HTTPS sem caminho.");
}
const content = "window.ESTRADA_API_BASE_URL = " + JSON.stringify(base) + ";\n";
fs.writeFileSync(path.join(__dirname, "..", "public", "api-config.js"), content, "utf8");
console.log("Configuração API gerada: " + (base ? "backend externo configurado" : "API relativa (Vercel/local)") + ".");
