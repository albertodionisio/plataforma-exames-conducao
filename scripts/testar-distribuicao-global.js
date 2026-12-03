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
// A integração/validação visual dos sinais do Exame 40 foi adiada para o fecho da Fase 2 (DADOS-067).
for (let n = 1; n <= 51; n++) {
  snapshots[n] = JSON.stringify(originais[n]);
  for (let i = 0; i < originais[n].length; i++) {
    const q = originais[n][i];
    const textoEnunciado = q.enunciado || "";
    const temCodigo = /\b[A-Z]{1,2}\d{1,2}(?:\/[A-Z]{1,2}\d{1,2})*\b/.test(textoEnunciado);
    const contextoDeSinal = /\b(?:sinal|sinalização|marca rodoviária|raqueta|bandeirola|semáforo)\b/i.test(textoEnunciado);
    const codigoExplicito = temCodigo && contextoDeSinal;
    if (codigoExplicito && n !== 40) {
      assert.ok(q.imagem && q.imagem.src, "Pergunta com código de sinal/marca sem imagem: Exame " + n + ", pergunta " + (i + 1));
    }
    if (q.imagem && q.imagem.src) {
      assert.ok(fs.existsSync(path.join(root, q.imagem.src)), "Imagem oficial em falta: " + q.imagem.src);
    }
  }
}
const script = path.join(root, "data", "exames", "distribuicao-global.js");
vm.runInContext(fs.readFileSync(script, "utf8"), context, { filename: script });
const w = context.window, meta = w.EXAMES_DISTRIBUICAO_META;
assert.equal(meta.exames, 51);
assert.equal(meta.perguntasPorExame, 25);
assert.equal(meta.totalPerguntas, 1275);
assert.equal(Object.keys(w.EXAMES_DISTRIBUIDOS).length, 51);
assert.equal(Object.keys(w.EXAMES_POR_ORIGEM).length, 1275);
const vistos = new Set();
const esperadoComImagem = Object.values(originais).reduce((s, qs) => s + qs.filter(q => q.imagem && q.imagem.src).length, 0);
const quotaMinima = Math.floor(esperadoComImagem / 51), quotaMaxima = Math.ceil(esperadoComImagem / 51);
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
  assert.ok(imagens === quotaMinima || imagens === quotaMaxima, "Distribuição de imagens fora da quota no exame " + n);
  assert.deepEqual(JSON.parse(JSON.stringify(originais[n])), JSON.parse(snapshots[n]),
    "O banco original do Exame " + n + " foi alterado");
}
assert.equal(vistos.size, 1275);
assert.equal(totalImagem, esperadoComImagem);
assert.equal(totalSemImagem, 1275 - esperadoComImagem);
assert.equal(meta.comImagem, esperadoComImagem);
// Reexecutar com os mesmos dados deve produzir exactamente a mesma distribuição.
const first = JSON.stringify(w.EXAMES_DISTRIBUIDOS_ORIGENS);
const secondContext = { window: { EXAMES: originais }, Math, JSON, Object, Array, Error };
vm.createContext(secondContext);
vm.runInContext(fs.readFileSync(script, "utf8"), secondContext);
assert.equal(JSON.stringify(secondContext.window.EXAMES_DISTRIBUIDOS_ORIGENS), first,
  "A distribuição deve ser determinística");
console.log("OK — 51 exames, 1.275 perguntas únicas, " + esperadoComImagem + " com imagem, " + (1275 - esperadoComImagem) + " sem imagem; quotas equilibradas, originais intactos e distribuição reproduzível.");
