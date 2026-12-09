#!/usr/bin/env node
"use strict";
// GER-039: gera public/well-known/assetlinks.json (servido em /.well-known/assetlinks.json).
// Uso: node scripts/gerar-assetlinks.js <pacote> <SHA-256 da chave de assinatura, formato AA:BB:...> [<outra SHA-256>]
// A impressão digital é pública; a chave de assinatura (keystore) nunca entra no repositório.
const fs = require("node:fs");
const path = require("node:path");
function gerar(pacote, impressoes) {
  if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(pacote || "")) throw new Error("Nome de pacote inválido: " + pacote);
  if (!impressoes.length) throw new Error("Indique pelo menos uma impressão digital SHA-256.");
  for (const f of impressoes) if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(f)) throw new Error("Impressão SHA-256 inválida (esperado 32 pares hexadecimais separados por «:»): " + f);
  return [{ relation: ["delegate_permission/common.handle_all_urls"],
    target: { namespace: "android_app", package_name: pacote, sha256_cert_fingerprints: impressoes } }];
}
module.exports = { gerar };
if (require.main === module) {
  try {
    const [pacote, ...impressoes] = process.argv.slice(2).map((x) => x.toUpperCase().replace(/^$/, ""));
    const dados = gerar(pacote.toLowerCase(), impressoes);
    const destino = path.join(__dirname, "..", "public", "well-known", "assetlinks.json");
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, JSON.stringify(dados, null, 2) + "\n");
    console.log("Escrito " + path.relative(process.cwd(), destino));
  } catch (e) { console.error(e.message); process.exit(1); }
}
