#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const banco = JSON.parse(fs.readFileSync(path.join(root, "original/extraido/quizz/quizz-corrigido.json"), "utf8"));
const motor = require(path.join(root, "public/quiz-sinais.js"));
const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "public/quiz-sinais.css"), "utf8");
const motorFonte = fs.readFileSync(path.join(root, "public/quiz-sinais.js"), "utf8");
assert.ok(!motorFonte.includes('cache: "no-store"'), "O pedido do banco deve permitir fallback do Service Worker offline.");
assert.equal(banco.perguntas.length, 417, "O banco deve conter 417 perguntas.");
assert.equal(motor.validarBanco(banco), true, "Todas as perguntas devem passar a validação do motor.");

const exemploAlternativas = {
  alternativas: ["Resposta A", "Resposta B", "Resposta C", "Resposta D"],
  resposta_correcta_texto: "Resposta C"
};
for (let i = 0; i < 100; i++) {
  const preparadas = motor.prepararAlternativas(exemploAlternativas);
  assert.equal(preparadas.alternativas.length, 4, "A ordem baralhada deve manter as quatro alternativas.");
  assert.equal(new Set(preparadas.alternativas).size, 4, "O baralhamento não pode duplicar alternativas.");
  assert.equal(preparadas.alternativas[preparadas.indiceCorrecto], exemploAlternativas.resposta_correcta_texto,
    "O índice da resposta correcta deve acompanhar a alternativa após o baralhamento.");
  assert.ok(preparadas.indiceCorrecto >= 0 && preparadas.indiceCorrecto < 4,
    "A resposta correcta deve permanecer numa das quatro posições.");
}

const grupos = motor.categorias(banco.perguntas);
assert.equal(grupos.length, 9, "O quiz deve apresentar as nove categorias.");
assert.equal(grupos.reduce((s, c) => s + c.total, 0), 417, "A soma das categorias deve ser 417.");
for (const q of banco.perguntas) {
  assert.equal(q.alternativas.length, 4, "Q" + q.numero + " deve ter quatro alternativas.");
  assert.equal(new Set(q.alternativas.map(x => x.trim().toLocaleLowerCase("pt"))).size, 4, "Q" + q.numero + " tem alternativas repetidas.");
  assert.equal(q.alternativas[q.resposta_correcta_indice], q.resposta_correcta_texto, "Resposta/índice incoerentes na Q" + q.numero);
  const imagem = path.join(root, "original/extraido/quizz", q.imagem.ficheiro);
  assert.ok(fs.existsSync(imagem), "Imagem em falta na Q" + q.numero + ": " + q.imagem.ficheiro);
}
assert.match(index, /href="#\/quiz-sinais"/, "A barra inferior deve apresentar o Quiz de Sinais.");
assert.match(index, /public\/quiz-sinais\.js/, "O motor deve ser carregado no site.");
assert.match(index, /public\/quiz-sinais\.css/, "Os estilos do Quiz devem ser carregados no site.");
assert.doesNotMatch(motorFonte, /^\\s*\\+\\s*$/m, "O ecrã inicial não pode conter concatenação numérica solta que produza zero.");\nassert.doesNotMatch(motorFonte, /^\s*\+\s*$/m, "O ecrã inicial não pode conter concatenação numérica solta que produza zero.");
assert.match(motorFonte, /TREINO DE SINALIZAÇÃO/, "A apresentação deve usar linguagem directa e própria da plataforma.");
assert.doesNotMatch(motorFonte, /extraídas do APK original|RESULTADO DO QUIZ|Não está correcto\.|Correcto!/, "A interface não deve expor notas técnicas nem mensagens inconsistentes.");
assert.match(motorFonte, /Sem limite de tempo/, "O temporizador deve ser apresentado de forma clara.");
assert.match(motorFonte, /Resposta correta:/, "O feedback deve identificar a resposta correta.");
assert.match(app, /h === "\/quiz-sinais"/, "A rota do Quiz deve estar registada.");
assert.match(app, /destruirQuizSinais/, "O temporizador deve ser limpo ao sair da rota.");
for (const classe of [".quiz-configuracao", ".quiz-opcao", ".quiz-feedback", ".quiz-resultado"]) {
  assert.ok(css.includes(classe), "Estilos em falta: " + classe);
}

assert.match(motorFonte, /estrada-jb-quiz-sinais-som/, "A preferência de som deve ser guardada entre sessões.");
assert.match(motorFonte, /data-quiz-acao='alternar-som'/, "O controlo de som deve estar no ecrã inicial.");
assert.match(motorFonte, /aria-pressed=/, "O estado do som deve ser acessível.");
assert.match(motorFonte, /AudioContext \|\| window\.webkitAudioContext/, "O feedback sonoro deve usar Web Audio quando disponível.");
assert.match(motorFonte, /var notas = acertou \? \[784, 1046\] : \[330, 247\]/, "Acerto e erro devem ter sequências sonoras distintas.");
assert.match(motorFonte, /tocarSom\(acertou\)/, "A resposta deve produzir o som correspondente.");
assert.match(motorFonte, /tocarSom\(false\)/, "O tempo esgotado deve produzir o som de erro.");
assert.match(css, /\.quiz-som\[aria-pressed="true"\]/, "O estado ligado deve ter indicação visual.");
assert.match(css, /\.quiz-som\[aria-pressed="false"\]/, "O estado desligado deve ter indicação visual.");

console.log("Quiz de Sinais: 417 perguntas, 9 categorias, 417 imagens e fluxo/rota verificados.");
