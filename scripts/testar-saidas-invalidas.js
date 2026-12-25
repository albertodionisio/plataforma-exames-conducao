"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const files = [path.join(root, "app.js")];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "vendor") walk(full);
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      files.push(full);
    }
  }
}
walk(path.join(root, "public"));
const falhas = [];
for (const file of files) {
  const linhas = fs.readFileSync(file, "utf8").split(/\r?\n/);
  linhas.forEach((linha, indice) => {
    if (/^\s*\+\s*$/.test(linha)) {
      falhas.push(path.relative(root, file) + ":" + (indice + 1));
    }
  });
}
assert.deepEqual(falhas, [], "Foram encontradas concatenações numéricas isoladas que podem gerar 0/NaN: " + falhas.join(", "));
console.log("Saídas numéricas inválidas: " + files.length + " ficheiros JavaScript verificados; sem operadores isolados.");
