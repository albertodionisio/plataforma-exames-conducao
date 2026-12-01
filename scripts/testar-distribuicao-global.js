"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const context = { window: { EXAMES: {} }, Math, JSON, Object, Array, Error };
vm.createContext(context);
for (let n = 1; n <= 51; n++) {
  const file = path.join(root, "data", "exames", "exame" + n + ".js");
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
}
const originais = context.window.EXAMES;
const snapshots = {};
for (let n = 1; n <= 51; n++) snapshots[n] = JSON.stringify(originais[n]);
const script = path.join(root, "data", "exames", "distribuicao-global.js");
vm.runInContext(fs.readFileSync(script, "utf8"), context, { filename: script });
const w = context.window, meta = w.EXAMES_DISTRIBUICAO_META;
assert.equal(meta.exames, 51);
assert.equal(meta.perguntasPorExame, 25);
assert.equal(meta.totalPerguntas, 1275);
assert.equal(Object.keys(w.EXAMES_DISTRIBUIDOS).length, 51);
assert.equal(Object.keys(w.EXAMES_POR_ORIGEM).length, 1275);
const vistos = new Set();
let totalImagem = 0, totalSemImagem = 0;
for (let n = 1; n <= 51; n++) {
  const qs = w.EXAMES_DISTRIBUIDOS[n], ids = w.EXAMES_DISTRIBUIDOS_ORIGENS[n];
  assert.equal(qs.length, 25, "Exame " + n + " tem 25 perguntas");
  assert.equal(ids.length, 25);
  let imagens = 0;
  for (let i = 0; i < 25; i++) {
    const id = ids[i];
    assert.ok(!vistos.has(id), "Pergunta duplicada: " + id);
    vistos.add(id);
    assert.equal(qs[i], w.EXAMES_POR_ORIGEM[id], "Objecto pergunta perdeu ligação à origem");
    if (qs[i].imagem && qs[i].imagem.src) { imagens++; totalImagem++; }
    else totalSemImagem++;
  }
  assert.ok(imagens === 14 || imagens === 15, "Distribuição de imagens fora da quota no exame " + n);
  assert.deepEqual(JSON.parse(JSON.stringify(originais[n])), JSON.parse(snapshots[n]),
    "O banco original do Exame " + n + " foi alterado");
}
assert.equal(vistos.size, 1275);
assert.equal(totalImagem, 759);
assert.equal(totalSemImagem, 516);
// Reexecutar com os mesmos dados deve produzir exactamente a mesma distribuição.
const first = JSON.stringify(w.EXAMES_DISTRIBUIDOS_ORIGENS);
const secondContext = { window: { EXAMES: originais }, Math, JSON, Object, Array, Error };
vm.createContext(secondContext);
vm.runInContext(fs.readFileSync(script, "utf8"), secondContext);
assert.equal(JSON.stringify(secondContext.window.EXAMES_DISTRIBUIDOS_ORIGENS), first,
  "A distribuição deve ser determinística");
console.log("OK — 51 exames, 1.275 perguntas únicas, 759 com imagem, 516 sem imagem; originais intactos e distribuição reproduzível.");
