#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "splash.css"), "utf8");

const duracao = html.match(/window\.setTimeout\(\(\) => \{\s*splash\.classList\.add\("a-sair"\);[\s\S]*?\},\s*(\d+)\);/);
assert.ok(duracao, "o início da saída do splash deve estar declarado de forma verificável");
assert.equal(Number(duracao[1]), 2840, "a abertura normal deve iniciar a saída após 2,84 segundos");
const fade = css.match(/\.splash-abertura\s*\{[^}]*transition:\s*[^;]*?(\.\d+|\d+(?:\.\d+)?)s/s);
assert.ok(fade, "a duração do fade do splash deve estar declarada no CSS");
assert.equal(Number(fade[1]), 0.35, "o fade deve durar 350 ms, totalizando cerca de 3,19 segundos");
assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?animation-duration:\s*\.01ms/,
  "o splash deve respeitar movimento reduzido");

const animacoes = [...css.matchAll(/animation:\s*([^;]+);/g)].map(match => match[1]);
assert.ok(animacoes.length >= 5, "as animações da marca devem continuar presentes");
assert.match(css, /background:\s*#000(?:000)?;/i, "a apresentação deve ter fundo preto");
assert.match(css, /\.splash-marca\s*\{[^}]*width:\s*clamp\(56px,\s*13vw,\s*76px\)/s,
  "o ícone da apresentação deve ser pequeno e centrado");
assert.match(css, /\.splash-assinatura\s*\{[^}]*position:\s*absolute[^}]*bottom:\s*calc\(6vh/s,
  "a assinatura deve ficar centrada horizontalmente na zona inferior do splash, separada do ícone central");

function tempoMs(token) {
  if (/^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)ms$/.test(token)) return Number.parseFloat(token);
  if (/^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)s$/.test(token)) return Number.parseFloat(token) * 1000;
  return null;
}
let fimMaisTardio = 0;
for (const animacao of animacoes) {
  const tempos = animacao.split(/\s+/).map(tempoMs).filter(value => value !== null);
  assert.ok(tempos.length >= 2, "cada animação deve declarar duração e atraso");
  fimMaisTardio = Math.max(fimMaisTardio, tempos[0] + tempos[1]);
}
assert.ok(fimMaisTardio <= 1800,
  "todas as animações devem terminar antes do fim da abertura (máximo 1,8 s)");

const examScripts = [...html.matchAll(/<script\b[^>]*src="(data\/exames\/exame\d+\.js)"[^>]*><\/script>/g)]
  .map(match => match[1]);
assert.equal(examScripts.length, 51, "a optimização não pode retirar nenhum dos 51 exames");
const numerosExames = examScripts.map(source => Number(source.match(/exame(\d+)\.js$/)[1])).sort((a, b) => a - b);
assert.deepEqual(numerosExames, Array.from({ length: 51 }, (_, i) => i + 1),
  "cada exame de 1 a 51 deve ser carregado exactamente uma vez");
let totalBytes = 0;
for (const source of examScripts) {
  const file = path.join(root, source);
  assert.ok(fs.existsSync(file), "ficheiro de exame em falta: " + source);
  totalBytes += fs.statSync(file).size;
}
// A política de carregamento não pode voltar a introduzir scripts externos bloqueantes.
const tagsScript = [...html.matchAll(new RegExp("<script" + String.fromCharCode(92) + "b([^>]*)></script>", "g"))].map(match => match[1]);
const fontesScript = tagsScript.filter(attrs => attrs.includes("src="));
const fontesVistas = new Set();
for (const attrs of fontesScript) {
  const src = attrs.match(/src="([^"]+)"/);
  assert.ok(src, "scripts externos devem usar src entre aspas para auditoria");
  assert.ok(!fontesVistas.has(src[1]), "script carregado mais de uma vez: " + src[1]);
  fontesVistas.add(src[1]);
  if (src[1] === "https://accounts.google.com/gsi/client") {
    assert.ok(attrs.includes("async"), "Google Identity Services deve continuar assíncrono");
    assert.ok(attrs.includes("defer"), "Google Identity Services deve manter defer");
  } else if (src[1] === "https://www.acscdn.com/script/aclib.js") {
    // Terceiro sem dependências na ordem: adcash.js espera por ele, e com defer atrasaria o arranque.
    assert.ok(attrs.includes("async"), "a biblioteca AdCash não pode bloquear o arranque");
  } else {
    assert.ok(attrs.includes("defer"), "script externo deve usar defer: " + src[1]);
    assert.ok(!attrs.includes("async"), "não usar async em scripts cuja ordem de dependência deve ser preservada: " + src[1]);
  }
}
assert.ok(fontesScript.length > 55, "a auditoria deve abranger scripts da aplicação, Firebase, cache e exames");
const indiceDistribuicao = html.indexOf('src="data/exames/distribuicao-global.js"');
const indicePlanos = html.indexOf('src="public/assinaturas/planos.js"');
const indiceFirebase = html.indexOf('src="/vendor/firebase/firebase-app-compat.js"');
const indiceApp = html.indexOf('src="app.js"');
const indiceCache = html.indexOf('src="public/cache-manager.js"');
assert.ok(indiceDistribuicao < indicePlanos && indicePlanos < indiceFirebase && indiceFirebase < indiceApp && indiceApp < indiceCache,
  "a ordem dos scripts com dependências deve ser preservada");

console.log("GER-035 — abertura normal: " + duracao[1] + " ms antes do fade (cerca de 3,19 s no total); movimento reduzido respeitado pelo CSS.");
console.log("GER-035 — animações concluídas até " + fimMaisTardio + " ms; 51 ficheiros de exames: " + totalBytes + " bytes.");
