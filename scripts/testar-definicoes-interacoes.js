#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const settingsHtml = read("public/definicoes/index.html");
const settingsJs = read("public/definicoes/definicoes.js");
const helpHtml = read("public/ajuda/index.html");
const helpJs = read("public/ajuda/ajuda.js");
const plansJs = read("public/assinaturas/planos.js");
const feedback = read("lib/feedback.js");
const app = read("app.js");

function verifyAnchors(html, label) {
  const ids = new Set(Array.from(html.matchAll(/\bid=["']([^"']+)["']/g), match => match[1]));
  for (const match of html.matchAll(/href=["']#([^"'#]+)["']/g)) {
    assert.ok(ids.has(match[1]), label + ": o atalho #" + match[1] + " não tem destino.");
  }
}
verifyAnchors(settingsHtml, "Definições");
verifyAnchors(helpHtml, "Ajuda");

function verifyLocalLinks(html, file, label) {
  for (const match of html.matchAll(/href=["']([^"']+)["']/g)) {
    const href = match[1];
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
    const pathname = href.split("#")[0].split("?")[0];
    if (!pathname) continue;
    const target = path.resolve(path.dirname(path.join(root, file)), decodeURIComponent(pathname));
    assert.ok(fs.existsSync(target), label + ": destino local inexistente: " + href);
  }
}
verifyLocalLinks(settingsHtml, "public/definicoes/index.html", "Definições");
verifyLocalLinks(helpHtml, "public/ajuda/index.html", "Ajuda");

const settingsButtons = Array.from(settingsHtml.matchAll(/<button\b[^>]*>/g), match => match[0]);
assert.ok(settingsButtons.length >= 5, "Os controlos de definições esperados devem existir.");
assert.match(settingsJs, /botoesTema\.forEach\(function\(b\)\{b\.addEventListener\("click"/);
assert.match(settingsJs, /activarNotificacoes\.addEventListener\("click"/);
assert.match(settingsJs, /desactivarNotificacoes\.addEventListener\("click"/);
assert.match(settingsJs, /testarNotificacao\.addEventListener\("click"/);
assert.match(settingsJs, /localStorage\.setItem\(CHAVE_TEMA/);
assert.match(settingsJs, /localStorage\.setItem\(CHAVE_NOTIFICACOES/);
assert.match(settingsJs, /auth\.onAuthStateChanged/);
assert.match(settingsJs, /collection\("subscriptions"\)/);
assert.match(settingsJs, /Plano activo/);
assert.match(settingsJs, /Plano em período de tolerância/);
assert.match(settingsHtml, /Perguntas guardadas/);
assert.match(settingsHtml, /Ainda não existe uma função para guardar perguntas/);

assert.match(helpHtml, /href="\.\.\/\.\.\/#\/entrar"/, "O formulário deve oferecer acesso directo ao login.");
assert.match(helpHtml, /id="feedback-form"/);
assert.match(helpHtml, /id="feedback-submit"/);
assert.match(helpHtml, /href="#privacidade">Política de Privacidade/);
assert.match(helpJs, /form\.addEventListener\("submit"/);
assert.match(helpJs, /enviando/);
assert.match(helpJs, /form\.setAttribute\("aria-busy", "true"\)/);
assert.match(helpJs, /submit\.disabled = !user/);
assert.match(helpJs, /getIdToken\(\)/);
assert.match(helpJs, /api\/admin\/overview\?source=feedback/);
assert.match(helpJs, /privacyAccepted/);
assert.match(feedback, /authenticatedUser/);
assert.match(feedback, /count >= 5/);
assert.match(feedback, /message.length > 2000/);
assert.match(feedback, /body\.privacyAccepted !== true/);
assert.match(app, /"reports","feedback","payment-providers"\]\.indexOf\(modulo\)/, "O proprietário deve ter acesso ao módulo de feedback.");

assert.match(plansJs, /assinaturas-resumo-toggle/);
assert.match(plansJs, /abrirResumo\.addEventListener\("click"/);
assert.match(plansJs, /aria-expanded/);
assert.match(plansJs, /botao\.addEventListener\("click"/);
assert.match(plansJs, /iniciarCheckout\(CODIGOS_PLANOS\[indice\], botao, aviso\)/);
assert.match(plansJs, /apiUrl\("\/api\/payments\/create"\)/);
assert.match(plansJs, /Idempotency-Key/);
assert.match(plansJs, /destino\.protocol !== "https:"/);
assert.match(plansJs, /destino\.hostname !== "checkout\.epay\.co\.mz"/);
assert.match(plansJs, /botao\.disabled = false/);
assert.match(plansJs, /Aderir ao plano/);
assert.match(plansJs, /Aceder aos exames gratuitos/);
assert.match(plansJs, /verificarRetornoPagamento/);
assert.match(plansJs, /subscriptionActivated === true/);

assert.match(helpHtml, /A aplicação e a API são alojadas no Render\./);
assert.match(read("config.js"), /authDomain: "plataforma-exames-conducao\.firebaseapp\.com"/);
assert.doesNotMatch(read("config.js") + app, /vercel\.app|vercel\.json/i);
assert.doesNotMatch(helpHtml, /alojadas no Render e\/ou Vercel/i);
assert.match(read("render.yaml"), /name: estrada-jb/);
assert.match(read("render.yaml"), /source: \/__\/auth\/\*/);
assert.match(read(".github/workflows/testar-definicoes.yml"), /Validar configuração de alojamento Render/);

console.log("testar-definicoes-interacoes: OK — atalhos, temas, notificações, feedback, planos, checkout e alojamento Render.");
