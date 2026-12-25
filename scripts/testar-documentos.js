#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const ler = file => fs.readFileSync(path.join(root, file), "utf8");
const index = ler("index.html");
const app = ler("app.js");
const config = ler("config.js");
const ajuda = ler("public/ajuda/index.html");
const definicoes = ler("public/definicoes/index.html");
const definicoesJs = ler("public/definicoes/definicoes.js");
const planos = ler("public/assinaturas/planos.js");
const manifest = JSON.parse(ler("manifest.webmanifest"));
const styles = ler("styles.css");
const vercel = JSON.parse(ler("vercel.json"));

function verificarPdf(file) {
  const caminho = path.join(root, file);
  assert.ok(fs.existsSync(caminho), "PDF de consulta em falta: " + file);
  const fd = fs.openSync(caminho, "r");
  const header = Buffer.alloc(5);
  try { fs.readSync(fd, header, 0, 5, 0); } finally { fs.closeSync(fd); }
  assert.equal(header.toString("ascii"), "%PDF-", "Cabeçalho PDF inválido: " + file);
  assert.ok(fs.statSync(caminho).size > 1000, "PDF inesperadamente pequeno: " + file);
}

assert.match(index, /class="barra-inferior"/, "A barra inferior deve existir.");
assert.match(index, /href="#\/exames"/, "O troféu deve abrir o catálogo de exames.");
assert.match(index, /href="#\/codigo"/, "O livro deve abrir o Código da Estrada.");
assert.match(index, /href="#\/sinais"/, "O triângulo deve abrir os Sinais de Trânsito.");
assert.match(index, /href="#\/quiz-sinais"[^>]*aria-label="Quiz de Sinais"/, "O item do Quiz de Sinais deve abrir a rota correcta.");
assert.match(index, /<span>Quiz de Sinais<\/span>/, "A barra inferior deve identificar a funcionalidade como Quiz de Sinais.");
assert.match(app, /h === "\/quiz-sinais"/, "A rota do Quiz de Sinais deve estar integrada na aplicação.");
assert.match(index, /class="luz-vermelha"/, "O sinal triangular deve conter a luz vermelha.");
assert.match(index, /class="luz-amarela"/, "O sinal triangular deve conter a luz amarela.");
assert.match(index, /class="luz-verde"/, "O sinal triangular deve conter a luz verde.");

assert.match(app, /if \(h === "\/codigo"\) return codigoDaEstrada\(\);/);
assert.match(app, /if \(h === "\/sinais"\) return sinaisDeTransito\(\);/);
assert.ok(app.includes("pdf-paginas"));
assert.ok(app.includes("renderizarDocumentoPdf(caminho)"));
assert.ok(app.includes("pdfjsLib.getDocument"));
assert.ok(app.includes("pagina.render"));
assert.ok(app.includes("data-action='documento-download'"));
assert.ok(app.includes('"/downloads/codigo-da-estrada.pdf"'));
assert.ok(app.includes('"/downloads/sinais-de-transito.pdf"'));
assert.ok(app.includes("link.download = ficheiro"));
assert.ok(app.includes("link.click()"));
assert.ok(app.includes("fallbackNativo"));
assert.ok(app.includes("pdf-nativo"));
assert.ok(app.includes("leitor alternativo permanece incorporado"), "O fallback deve permanecer dentro do espaço do documento.");
assert.ok(!app.includes("Abrir o PDF no navegador"), "A consulta não deve encaminhar para um separador externo.");
assert.ok(app.includes("download-accionado"));
assert.ok(!app.includes("<iframe class='visualizador-pdf'"), "O leitor não deve depender do suporte PDF nativo do iframe.");
assert.match(app, /documento-toolbar/);
assert.match(app, /documento-voltar/);
assert.match(app, /documento-download/);
assert.doesNotMatch(app, /^\s*\+\s*$/m, "O cabeçalho do Código da Estrada não pode conter concatenação numérica solta que produza NaN.");\nassert.doesNotMatch(app, /^\\s*\\+\\s*$/m, "O cabeçalho do Código da Estrada não pode conter concatenação numérica solta que produza NaN.");
assert.ok(!index.includes("pdf.min.js"), "PDF.js não deve bloquear o carregamento inicial do site.");
assert.ok(app.includes("\"/vendor/pdfjs/pdf.min.js\""), "PDF.js deve ser carregado pelo domínio da própria plataforma.");
assert.ok(app.includes('"/vendor/pdfjs/pdf.worker.min.js"'), "O worker PDF.js deve ser servido pelo domínio da própria plataforma.");
assert.ok(vercel.rewrites.some(r => r.source === "/vendor/pdfjs/:path*" && r.destination === "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/:path*"), "O Vercel deve encaminhar os ficheiros oficiais do PDF.js pelo mesmo domínio.");
assert.ok(app.includes("carregarPdfJs().then"), "O leitor deve aguardar o carregamento sob procura.");
assert.ok(app.includes("tarefaPdf.onProgress") && app.includes("}, 30000);"), "O limite do PDF deve ser por falta de progresso (30 s) e não um tempo total fixo.");
assert.ok(app.includes("tarefaPdf.destroy()"), "O processamento PDF deve ser cancelado quando exceder o limite.");
assert.ok(app.includes("renderPagina(1)"), "A primeira página deve ser renderizada primeiro.");
assert.ok(app.includes("carregarSeguinte(2)"), "As restantes páginas devem ser processadas progressivamente.");
assert.ok(app.includes("window.setTimeout(function ()"), "O processamento das páginas seguintes deve ceder tempo ao navegador.");

assert.match(config, /nome:\s*"ESTRADA-JB"/, "A configuração central deve usar a marca oficial.");
assert.match(app, /A\.nome \|\| "ESTRADA-JB"/, "O fallback da marca deve ser ESTRADA-JB.");
assert.match(index, /<title>ESTRADA-JB — Exames de condução<\/title>/);
assert.match(index, /ESTRADA-JB · Plataforma de preparação/);
assert.match(index, /ESTRADA-JB/);
assert.equal(manifest.name, "ESTRADA-JB — Exames de condução");
assert.equal(manifest.short_name, "ESTRADA-JB");
// GER-039: manifesto pronto para empacotamento Android (TWA).
assert.equal(manifest.id, "/"); assert.equal(manifest.scope, "/"); assert.equal(manifest.start_url, "/");
assert.equal(manifest.display, "standalone"); assert.equal(manifest.orientation, "any");
for (const purpose of ["any", "maskable"]) {
  assert.ok(manifest.icons.some((i) => i.purpose === purpose && i.sizes === "512x512"), "Falta ícone 512 com purpose " + purpose);
}
for (const i of manifest.icons) assert.ok(require("node:fs").existsSync(require("node:path").join(__dirname, "..", i.src)), "Ícone em falta: " + i.src);
for (const [label, html] of [["Ajuda", ajuda], ["Definições", definicoes]]) {
  assert.ok(html.includes("ESTRADA-JB"), label + " deve apresentar a marca oficial.");
  assert.doesNotMatch(html, /ESTRADA(?!-JB)/, label + " ainda contém a marca antiga.");
}
assert.ok(planos.includes("na ESTRADA-JB"), "Os cartões de planos devem usar a marca oficial.");
assert.ok(definicoesJs.includes("da ESTRADA-JB"), "As notificações devem usar a marca oficial.");
assert.ok(definicoesJs.includes('new Notification("ESTRADA-JB"'), "O título das notificações deve usar a marca oficial.");
assert.doesNotMatch(planos, /no ESTRADA\./, "Os cartões de planos ainda contêm a marca antiga.");
assert.match(app, /document\.body && document\.body\.classList/);
assert.doesNotMatch(app, /Abrir em separador/, "Não deve existir um botão de abertura que provoque saída do leitor.");
assert.match(app, /codigodeestrada\.pdf/);
assert.match(app, /sinais\.pdf/);
assert.match(styles, /body\.documento-aberto \.barra-inferior/);
assert.ok(styles.includes(".documento-toolbar"));
assert.ok(styles.includes(".pdf-paginas"));
assert.ok(styles.includes(".pdf-pagina"));
assert.ok(styles.includes(".documento-download:disabled"));
assert.match(vercel.headers.find(h => h.source === "/downloads/(.*)").headers.find(h => h.key === "Content-Disposition").value, /^attachment$/);
assert.ok(vercel.rewrites.find(r => r.source === "/downloads/codigo-da-estrada.pdf" && r.destination === "/original/referencia/codigodeestrada.pdf"));
assert.ok(vercel.rewrites.find(r => r.source === "/downloads/sinais-de-transito.pdf" && r.destination === "/original/referencia/sinais.pdf"));
const hRef = vercel.headers.find(h => h.source === "/original/referencia/(.*)");
assert.match(hRef.headers.find(h => h.key === "Content-Disposition").value, /^inline$/);
assert.match(hRef.headers.find(h => h.key === "Cache-Control").value, /public, max-age=86400, s-maxage=604800/);

verificarPdf("original/referencia/codigodeestrada.pdf");
verificarPdf("original/referencia/sinais.pdf");

// GER-031: cópia leve usada pelo leitor interno (original intacto em original/referencia).
const sinaisOpt = "public/documentos/sinais-de-transito-otimizado.pdf";
verificarPdf(sinaisOpt);
// O site é servido a partir da raiz do repositório (as imagens usam "public/..."): o URL tem de incluir /public/,
// senão a regra "/(.*)" -> index.html devolve HTML ao PDF.js («Invalid PDF structure»).
assert.ok(app.includes('"/public/documentos/sinais-de-transito-otimizado.pdf"'), "O leitor deve carregar a cópia optimizada dos Sinais pelo caminho real (/public/documentos/...).");
assert.ok(!app.includes('? "/documentos/sinais'), "Caminho antigo /documentos/... devolveria index.html.");
assert.ok(app.includes("renderizarPaginasSinais(caminho)") && app.includes("/public/documentos/sinais/pagina-"), "Os Sinais devem abrir como imagens leves, sem PDF.js.");
for (let n = 1; n <= 69; n++) {
  const f = "public/documentos/sinais/pagina-" + String(n).padStart(2, "0") + ".webp";
  assert.ok(fs.existsSync(path.join(root, f)) && fs.statSync(path.join(root, f)).size > 1000, "Página em falta: " + f);
}
const hDoc = vercel.headers.find(h => h.source === "/public/documentos/(.*)");
assert.ok(hDoc && hDoc.headers.some(h => h.key === "Content-Type" && h.value === "application/pdf"), "Cabeçalho PDF em falta para /public/documentos.");
assert.ok(!app.includes("window.open(") || !/window\.open\([^)]*sinais/.test(app), "Os Sinais não devem abrir em outro separador.");
const tamOriginal = fs.statSync(path.join(root, "original/referencia/sinais.pdf")).size;
const tamOpt = fs.statSync(path.join(root, sinaisOpt)).size;
assert.ok(tamOpt < tamOriginal * 0.75, "O PDF optimizado dos Sinais deve ser pelo menos 25% mais leve que o original.");
{
  const cp = require("node:child_process");
  const info = cp.spawnSync("pdfinfo", [path.join(root, sinaisOpt)], { encoding: "utf8" });
  if (info.status === 0) {
    assert.match(info.stdout, /Pages:\s+69\b/, "O PDF optimizado dos Sinais deve ter 69 páginas.");
    const chk = cp.spawnSync("qpdf", ["--check", path.join(root, sinaisOpt)], { encoding: "utf8" });
    if (chk.status !== null && !chk.error) assert.equal(chk.status, 0, "qpdf --check falhou no PDF optimizado dos Sinais.");
  }
}

assert.ok(vercel.rewrites.some(r => r.source === "/downloads/codigo-da-estrada.pdf"), "O Vercel deve encaminhar o PDF do Código da Estrada.");
assert.ok(vercel.rewrites.some(r => r.source === "/downloads/sinais-de-transito.pdf"), "O Vercel deve encaminhar o PDF dos Sinais.");
assert.ok(vercel.headers.some(h => h.source === "/downloads/(.*)"), "O Vercel deve definir Content-Disposition para downloads.");
assert.ok(vercel.headers.some(h => h.source === "/original/referencia/(.*)"), "O Vercel deve definir cabeçalhos para os PDFs originais.");

console.log("GER-029: barra inferior, rotas e dois PDFs de consulta validados.");

// GER-039: gerador do ficheiro de ligação site↔app Android.
{
  const { gerar } = require("./gerar-assetlinks.js");
  const f = Array.from({ length: 32 }, (_, i) => i.toString(16).padStart(2, "0").toUpperCase()).join(":");
  const r = gerar("mz.estradajb.app", [f]);
  assert.equal(r[0].target.package_name, "mz.estradajb.app");
  assert.deepEqual(r[0].target.sha256_cert_fingerprints, [f]);
  assert.throws(() => gerar("mz.estradajb.app", ["abc"]), /inválida/);
  assert.throws(() => gerar("Mau Nome", [f]), /pacote inválido/);
  assert.throws(() => gerar("mz.estradajb.app", []), /pelo menos uma/);
  const vercel = JSON.parse(require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "vercel.json"), "utf8"));
  assert.ok(vercel.rewrites.some((x) => x.source === "/.well-known/assetlinks.json"), "Falta o rewrite do assetlinks");
  assert.ok(vercel.rewrites.findIndex((x) => x.source === "/.well-known/assetlinks.json") < vercel.rewrites.findIndex((x) => x.source === "/(.*)"));
}
