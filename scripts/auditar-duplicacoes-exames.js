#!/usr/bin/env node
"use strict";

// Auditoria exploratória de duplicações entre os 51 exames.
// Detecta enunciados iguais e pares lexicalmente semelhantes para revisão humana.
// Não altera conteúdo e não decide sozinho se duas perguntas avaliam a mesma competência.

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const dir = path.join(root, "data", "exames");
const window = { EXAMES: {} };
const sandbox = { window };
vm.createContext(sandbox);

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const stop = new Set(("a ao aos as com como da das de do dos e em entre esta este " +
  "foi na nas no nos o os ou para pela pelas pelo pelos por que se sem sua suas " +
  "um uma uns umas qual quais quando onde").split(/\s+/));

function tokens(texto) {
  return new Set(normalizar(texto).split(/\s+/).filter(t => t.length > 2 && !stop.has(t)));
}

function jaccard(a, b) {
  const A = tokens(a), B = tokens(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const t of A) if (B.has(t)) inter++;
  return inter / (A.size + B.size - inter);
}

const ficheiros = fs.readdirSync(dir)
  .filter(f => /^exame\d+\.js$/.test(f))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

const perguntas = [];
const problemas = [];

for (const ficheiro of ficheiros) {
  const numero = Number(ficheiro.match(/\d+/)[0]);
  try {
    vm.runInContext(fs.readFileSync(path.join(dir, ficheiro), "utf8"), sandbox,
      { filename: ficheiro, timeout: 5000 });
    const lista = window.EXAMES[numero];
    if (!Array.isArray(lista) || lista.length !== 25) {
      problemas.push(ficheiro + ": esperado 25 perguntas");
      continue;
    }
    lista.forEach((q, i) => perguntas.push({
      ref: "E" + numero + "Q" + (i + 1),
      enunciado: String(q.enunciado || ""),
      opcoes: Array.isArray(q.opcoes) ? q.opcoes.join(" ") : "",
      tema: String(q.tema || ""),
      correcta: Array.isArray(q.opcoes) ? String(q.opcoes[q.correta] || "") : "",
      imagem: q.imagem && typeof q.imagem === "object"
        ? String(q.imagem.descricao || q.imagem.src || "")
        : String(q.imagem || "")
    }));
  } catch (e) {
    problemas.push(ficheiro + ": " + e.message);
  }
}

console.log("AUDITORIA DE DUPLICAÇÕES — ESTRADA-JB");
console.log("Ficheiros: " + ficheiros.length + " | Perguntas lidas: " + perguntas.length);
if (problemas.length) {
  console.log("\nPROBLEMAS DE LEITURA:");
  problemas.forEach(x => console.log("- " + x));
}

const exact = new Map();
for (const q of perguntas) {
  const key = normalizar(q.enunciado + " " + q.opcoes);
  if (!exact.has(key)) exact.set(key, []);
  exact.get(key).push(q.ref);
}
const gruposExactos = [...exact.entries()]
  .filter(([key, refs]) => key && refs.length > 1)
  .sort((a, b) => b[1].length - a[1].length);

console.log("\nPERGUNTAS COM ENUNCIADO E ALTERNATIVAS EXACTAMENTE IGUAIS: " + gruposExactos.length);
for (const [texto, refs] of gruposExactos) {
  console.log("- " + refs.join(" / ") + " :: " + texto.slice(0, 260));
}

const candidatos = [];
const candidatos31a51 = [];
for (let i = 0; i < perguntas.length; i++) {
  for (let j = i + 1; j < perguntas.length; j++) {
    const a = perguntas[i], b = perguntas[j];
    if (a.ref.split("Q")[0] === b.ref.split("Q")[0]) continue;
    const palavrasEnunciado = tokens(a.enunciado).size;
    const palavrasEnunciadoB = tokens(b.enunciado).size;
    const enunciado = jaccard(a.enunciado, b.enunciado);
    const combinado = jaccard(a.enunciado + " " + a.opcoes, b.enunciado + " " + b.opcoes);
    const score = enunciado * 0.65 + combinado * 0.35;
    const enunciadoInformativo = palavrasEnunciado >= 4 && palavrasEnunciadoB >= 4;
    const exameA = Number(a.ref.match(/^E(\d+)/)[1]);
    const exameB = Number(b.ref.match(/^E(\d+)/)[1]);
    if ((exameA >= 31 || exameB >= 31) &&
        ((enunciadoInformativo && score >= 0.38 && enunciado >= 0.25) || combinado >= 0.48)) {
      candidatos31a51.push({ a, b, enunciado, combinado, score });
    }
    if ((enunciadoInformativo && score >= 0.62 && enunciado >= 0.42) ||
        combinado >= 0.72) {
      candidatos.push({ a, b, enunciado, combinado, score });
    }
  }
}
candidatos.sort((a, b) => b.score - a.score);

console.log("\nCANDIDATOS A REVISÃO SEMÂNTICA (não são duplicações confirmadas; modelos genéricos de pergunta sobre sinais são filtrados): " + candidatos.length);
for (const p of candidatos.slice(0, 250)) {
  console.log("- " + p.a.ref + " <> " + p.b.ref +
    " | score=" + p.score.toFixed(3) +
    " | enunciado=" + p.enunciado.toFixed(3) +
    " | texto+opções=" + p.combinado.toFixed(3));
  console.log("  A: " + p.a.enunciado);
  console.log("  B: " + p.b.enunciado);
}
if (candidatos.length > 250) {
  console.log("... " + (candidatos.length - 250) + " candidatos adicionais omitidos; aumentar o limite para inspecção.");
}

const novos = candidatos31a51;
console.log("\nCANDIDATOS ENVOLVENDO EXAMES 31–51 (prioridade para revisão humana): " + novos.length);
for (const p of novos.slice(0, 250)) {
  console.log("- " + p.a.ref + " <> " + p.b.ref +
    " | score=" + p.score.toFixed(3) +
    " | enunciado=" + p.enunciado.toFixed(3) +
    " | texto+opções=" + p.combinado.toFixed(3));
  console.log("  A [" + p.a.tema + "] " + p.a.enunciado);
  console.log("  B [" + p.b.tema + "] " + p.b.enunciado);
  console.log("  Correctas: A=" + p.a.correcta + " | B=" + p.b.correcta);
  if (p.a.imagem || p.b.imagem) console.log("  Imagens: A=" + p.a.imagem + " | B=" + p.b.imagem);
}
if (novos.length > 250) {
  console.log("... " + (novos.length - 250) + " candidatos adicionais envolvendo 31–51 omitidos.");
}
console.log("\nNOTA: a semelhança lexical serve apenas para triagem. A decisão final exige comparar a regra, o cenário, as alternativas e a competência avaliada.");
