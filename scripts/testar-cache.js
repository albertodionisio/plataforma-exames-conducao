#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const sw = read("service-worker.js");
const manager = read("public/cache-manager.js");
const index = read("index.html");
const scriptTags = [...index.matchAll(/<script\b([^>]*)src="([^"]+)"([^>]*)><\/script>/g)];
assert.ok(scriptTags.length > 50, "todos os ficheiros JavaScript externos devem continuar incluídos");
for (const [, before, src, after] of scriptTags) {
  const attrs = before + " " + after;
  if (!/\basync\b/.test(attrs)) assert.match(attrs, /\bdefer\b/, src + " deve usar defer para não bloquear o parser");
}
const scriptSources = scriptTags.map(match => match[2]);
assert.match(index, /id="aclib"[^>]*src="https:\/\/acscdn\.com\/script\/aclib\.js"/, "a biblioteca AdCash oficial deve ser carregada uma única vez");
assert.equal(scriptSources.filter(src => src === "public/adcash.js").length, 1, "o adaptador da primeira zona deve ser carregado uma única vez");
assert.equal(scriptSources.filter(src => src === "public/adcash-config.js").length, 1, "a configuração de ambiente deve ser carregada uma única vez");
assert.ok(scriptSources.indexOf("public/adcash-config.js") < scriptSources.indexOf("public/adcash.js"), "a configuração deve carregar antes dos adaptadores");
assert.equal(scriptSources.filter(src => src === "public/adcash-quiz.js").length, 1, "o adaptador 728x90 do Quiz deve ser carregado uma única vez");
assert.ok(scriptSources.indexOf("config.js") < scriptSources.indexOf("data/exames/exame1.js"), "configuração deve executar antes dos exames");
assert.ok(scriptSources.indexOf("data/exames/distribuicao-global.js") < scriptSources.indexOf("app.js"), "distribuição global deve executar antes da aplicação");
assert.ok(scriptSources.indexOf("firebase-firestore-compat.js") < scriptSources.indexOf("app.js"), "Firebase deve estar disponível antes da aplicação");
assert.ok(scriptSources.indexOf("app.js") < scriptSources.indexOf("public/cache-manager.js"), "gestor de cache deve manter a ordem depois da aplicação");

const vercel = JSON.parse(read("vercel.json"));
const app = read("app.js");
const estilos = read("styles.css");
const estilosQuiz = read("public/quiz-sinais.css");
const quiz = read("public/quiz-sinais.js");
const planos = read("public/assinaturas/planos.js");
assert.match(index, /id="aclib"[^>]*src="https:\/\/acscdn\.com\/script\/aclib\.js"/, "a biblioteca AdCash oficial deve ser carregada uma única vez");
assert.equal(scriptSources.filter(src => src === "public/adcash.js").length, 1, "o adaptador da zona deve ser carregado uma única vez");
assert.ok(!app.includes("adcash-slot") && !app.includes("espacoAdCash"), "a aplicação não deve manter o markup antigo AdCash");
assert.ok(!quiz.includes("adcash-slot") && !planos.includes("adcash-slot"), "Quiz e planos não devem manter o markup antigo AdCash");
assert.match(estilos, /\.ad-slot--display-300x250\{[^}]*aspect-ratio:(?:6\/5|300\/250)/, "o rectângulo 300×250 deve reservar a proporção exacta");
assert.match(estilos, /\.ad-slot--display-250x250\{[^}]*aspect-ratio:1\/1/, "o quadrado 250×250 deve reservar a proporção exacta");
assert.match(estilos, /\.ad-slot--display-300x100\{[^}]*aspect-ratio:3\/1/, "a faixa 300×100 deve reservar a proporção exacta");
assert.match(estilos, /\.ad-slot--display-728x90\{[^}]*aspect-ratio:728\/90/, "a faixa 728×90 deve reservar a proporção exacta");
assert.match(estilos, /\.ad-slot--display-350x220\{[^}]*aspect-ratio:350\/220/, "o thumbnail 350×220 deve reservar a proporção exacta");
assert.match(estilos, /\.ad-placeholder-label/, "os espaços devem identificar ADS/Publicidade");
assert.match(estilos, /\.ad-placeholder-size/, "as dimensões devem ficar visíveis no centro do quadro");
assert.match(estilosQuiz, /\.quiz-sinais \.ad-slot,\.quiz-em-curso \.ad-slot\{margin:12px auto\}/, "os espaços do Quiz não devem acrescentar margens excessivas");

assert.ok(!app.includes("adcash-slot") && !app.includes("espacoAdCash"), "a aplicação não deve manter o carregador/markup antigo AdCash");

assert.match(index, /public\/cache-manager\.js/, "index.html deve carregar o gestor de cache");
assert.match(manager, /serviceWorker\.register\("\/service-worker\.js"/, "o gestor deve registar o Service Worker");
assert.match(manager, /https:|localhost/, "o registo deve exigir contexto seguro");
assert.match(sw, /CACHE_VERSION = "v18-20261221-firebase-sdk-proxy"/, "a cache deve ter versão explícita e actualizada");
const shellMatch = sw.match(/const SHELL = \[([\s\S]*?)\];/);
assert.ok(shellMatch, "o Service Worker deve declarar os recursos essenciais do shell");
assert.ok(shellMatch[1].includes('"/vendor/firebase/firebase-app-compat.js"'), "Firebase App deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/vendor/firebase/firebase-auth-compat.js"'), "Firebase Auth deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/vendor/firebase/firebase-firestore-compat.js"'), "Firestore deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/splash.css"'), "os estilos da apresentação inicial devem estar disponíveis no shell offline");
assert.ok(shellMatch[1].includes('"/public/adcash-config.js"'), "a configuração AdCash deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/public/ad-policy.js"'), "a política de publicidade deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/public/adcash.js"'), "o adaptador AdCash inicial deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/public/adcash-quiz.js"'), "o adaptador 728x90 do Quiz deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/public/quiz-sinais.js"'), "o motor do Quiz deve estar disponível no shell offline");
assert.ok(shellMatch[1].includes('"/public/quiz-sinais.css"'), "os estilos do Quiz devem estar disponíveis no shell offline");
assert.ok(shellMatch[1].includes('"/original/extraido/quizz/quizz-corrigido.json"'), "o banco do Quiz deve estar disponível no shell offline");
assert.match(sw, /request\.method !== "GET"/, "apenas pedidos GET podem ser considerados");
assert.match(sw, /url\.search/, "URLs com parâmetros não devem entrar na cache");
assert.match(sw, /MAX_ENTRIES = 800/, "a cache deve ter limite de entradas");
assert.ok(app.includes("fim:estado.fim"), "o prazo absoluto da tentativa deve permanecer guardado");
assert.match(sw, /url\.origin !== self\.location\.origin/, "recursos externos não entram na cache local");
assert.ok(sw.includes('path.startsWith("/api")'), "API deve ser excluída");
assert.match(sw, /firestore|identitytoolkit|securetoken|payment|callback|webhook|auth/, "serviços privados devem ser excluídos");
assert.match(sw, /request\.headers\.has\("authorization"\)/, "pedidos autenticados devem ser excluídos");
const privadoMatch = sw.match(/function isPrivateOrDynamic\(url\) \{[\s\S]*?\n\}/);
const cacheavelMatch = sw.match(/function isCacheableStatic\(request, url\) \{[\s\S]*?\n\}/);
assert.ok(privadoMatch && cacheavelMatch, "as funções reais de política da cache devem existir");
const politicaCache = vm.runInNewContext("const SHELL = [" + shellMatch[1] + "];\n" +
  privadoMatch[0] + "\n" + cacheavelMatch[0] +
  "\n({ isPrivateOrDynamic, isCacheableStatic })", { self: { location: { origin: "https://estrada.test" } } });
function pedidoTeste(options) {
  const o = options || {};
  const url = new URL(o.url || "https://estrada.test/app.js");
  return { request: { method: o.method || "GET", destination: o.destination || "script",
      cache: o.cache || "default", headers: { has: name => Boolean(o.authorization && String(name).toLowerCase() === "authorization") } },
    url };
}
let pedido = pedidoTeste();
assert.equal(politicaCache.isCacheableStatic(pedido.request, pedido.url), true,
  "um script GET da mesma origem pode entrar na cache");
for (const nome of ["firebase-app-compat.js","firebase-auth-compat.js","firebase-firestore-compat.js"]) {
  const sdk = pedidoTeste({url:"https://estrada.test/vendor/firebase/"+nome});
  assert.equal(politicaCache.isPrivateOrDynamic(sdk.url), false, "SDK Firebase público não deve ser confundido com endpoint privado: "+nome);
  assert.equal(politicaCache.isCacheableStatic(sdk.request,sdk.url), true, "SDK Firebase same-origin deve entrar na cache: "+nome);
}
for (const options of [
  { method: "POST" },
  { url: "https://externo.example/app.js" },
  { url: "https://estrada.test/app.js?v=2" },
  { url: "https://estrada.test/api/sync/state" },
  { authorization: true },
  { cache: "no-store" }
]) {
  pedido = pedidoTeste(options);
  assert.equal(politicaCache.isCacheableStatic(pedido.request, pedido.url), false,
    "pedido privado, dinâmico ou não elegível deve ficar fora da cache: " + JSON.stringify(options));
}
assert.match(sw, /Cache-Control.*no-store/s, "respostas no-store não devem ser guardadas");
const guardaMatch = sw.match(/function respostaPodeSerGuardada\(response\) \{[\s\S]*?\n\}/);
assert.ok(guardaMatch, "a validação comum de respostas da cache deve existir");
const respostaPodeSerGuardada = vm.runInNewContext("(" + guardaMatch[0] + ")");
function respostaTeste(headers, status, type) {
  const values = Object.fromEntries(Object.entries(headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
  const code = status === undefined ? 200 : status;
  return { ok: code >= 200 && code < 300, type: type || "basic",
    headers: { get: key => values[String(key).toLowerCase()] || null,
      has: key => Object.prototype.hasOwnProperty.call(values, String(key).toLowerCase()) } };
}
assert.equal(respostaPodeSerGuardada(respostaTeste({ "Cache-Control": "public, max-age=300" })), true,
  "uma resposta estática pública e válida pode ser guardada");
assert.equal(respostaPodeSerGuardada(respostaTeste({ "Cache-Control": "No-Store" })), false,
  "no-store deve ser reconhecido sem depender de maiúsculas/minúsculas");
assert.equal(respostaPodeSerGuardada(respostaTeste({ "Set-Cookie": "sessao=privada" })), false,
  "respostas com Set-Cookie nunca podem entrar na cache");
assert.equal(respostaPodeSerGuardada(respostaTeste({}, 404)), false,
  "respostas HTTP falhadas não podem entrar na cache");
assert.equal(respostaPodeSerGuardada(respostaTeste({}, 200, "opaque")), false,
  "respostas opacas não podem entrar na cache");
assert.match(sw, /if \(respostaPodeSerGuardada\(response\)\) \{[\s\S]*?await cache\.put\(request, response\.clone\(\)\)/,
  "scripts e estilos devem usar a mesma validação de cabeçalhos da cache");
assert.match(sw, /startsWith\(CACHE_PREFIX\).*name !== CACHE_NAME/s, "versões antigas devem ser removidas");
assert.ok(vercel.rewrites.some(rule => rule.source === "/__/auth/:path*"), "proxy Firebase Auth deve permanecer no Vercel");
assert.ok(vercel.rewrites.some(rule => rule.source === "/vendor/firebase/:path*" && rule.destination === "https://cdn.jsdelivr.net/npm/firebase@13.3.0/:path*"), "proxy same-origin dos SDKs Firebase deve permanecer no Vercel");
assert.ok(vercel.headers.some(rule => rule.source === "/vendor/firebase/(.*)" && rule.headers.some(h => h.value.includes("immutable"))), "SDK Firebase versionado deve ter cache CDN de longa duração");
assert.ok(vercel.headers.some(rule => rule.source === "/service-worker.js"), "Vercel deve definir cabeçalhos para o Service Worker");
assert.ok(vercel.headers.some(rule => rule.source === "/index.html"), "HTML deve exigir revalidação no Vercel");
assert.ok(vercel.headers.some(rule => rule.source === "/public/(.*)"), "recursos públicos devem ter política de cache");
assert.ok(vercel.headers.some(rule => rule.source === "/data/exames/(.*)" && rule.headers.some(h => h.value.includes("s-maxage=2592000"))), "ficheiros de exames devem ter cache CDN de 30 dias");
assert.ok(vercel.headers.some(rule => rule.source === "/public/(.*)" && rule.headers.some(h => h.value.includes("s-maxage=31536000"))), "recursos públicos devem ter cache CDN de 365 dias");
assert.ok(app.includes("localStorage.setItem(chaveEstadoExame(estado.n)"), "a tentativa individual deve continuar guardada localmente");
assert.ok(app.includes('return "estrada.conta." + encodeURIComponent(String(uid || "anonimo")) + "." + recurso;'), "as chaves individuais devem incluir o UID Firebase");
assert.ok(app.includes('chaveCacheConta(authUser && authUser.uid, "hist")'), "o histórico deve ser isolado por UID");
assert.ok(app.includes('chaveCacheConta(authUser && authUser.uid, "exame.em-curso." + Number(n))'), "as tentativas devem ser isoladas por UID");
assert.ok(app.includes("migrarCacheLegadoParaConta(authUser)"), "a sessão autenticada deve migrar os dados locais antigos");
assert.ok(app.includes("migracao-legado-v1"), "a migração dos dados antigos deve ocorrer uma única vez por conta");
assert.ok(app.includes('sessionStorage.getItem(chaveUltimoResultadoConta())'), "o último resultado deve ser isolado por UID");
assert.ok(app.includes('sessionStorage.setItem(chaveUltimoResultadoConta()'), "o último resultado deve ser guardado na sessão da conta");
assert.doesNotMatch(app, /localStorage\.setItem\("hist"/, "o histórico não pode continuar numa chave global");
assert.doesNotMatch(sw, /caches\.open\([^)]*api/i, "não pode existir cache de API");
console.log("GER-023: testes estáticos de cache e isolamento aprovados.");

// Teste funcional isolado: duas contas usam o mesmo armazenamento do navegador,
// mas nunca lêem o histórico, a tentativa ou o último resultado uma da outra.
function storageMock(initial) {
  const values = new Map(Object.entries(initial || {}));
  return {
    get length() { return values.size; },
    key(index) { return Array.from(values.keys())[index] ?? null; },
    getItem(key) { return values.has(String(key)) ? values.get(String(key)) : null; },
    setItem(key, value) { values.set(String(key), String(value)); },
    removeItem(key) { values.delete(String(key)); }
  };
}
const helperStart = app.indexOf("function chaveCacheConta(");
const helperEnd = app.indexOf("  function historico()", helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, "helpers reais de cache devem existir");
const helperSource = app.slice(helperStart, helperEnd);
const local = storageMock({
  hist: JSON.stringify([{ id:"legado-hist", nota:18 }]),
  "estrada.exame.em-curso.12": JSON.stringify({ n:12, i:4, resp:[1,2,3] })
});
const session = storageMock({ ultima: JSON.stringify({ id:"legado-resultado", nota:19 }) });
const cacheContext = { localStorage:local, sessionStorage:session, authUser:{ uid:"uid-a" }, JSON, Number, String, encodeURIComponent };
vm.createContext(cacheContext);
vm.runInContext(helperSource, cacheContext);
cacheContext.migrarCacheLegadoParaConta(cacheContext.authUser);
const histA = cacheContext.chaveHistoricoConta();
const examA = cacheContext.chaveCacheConta("uid-a", "exame.em-curso.12");
const resultA = cacheContext.chaveUltimoResultadoContaPara("uid-a");
assert.ok(local.getItem(histA), "a migração deve atribuir o histórico legado à primeira conta");
assert.ok(local.getItem(examA), "a migração deve atribuir a tentativa legada à primeira conta");
assert.ok(session.getItem(resultA), "a migração deve atribuir o último resultado à primeira conta");
assert.equal(local.getItem("hist"), null, "o histórico global legado deve ser removido após migração");
assert.equal(local.getItem("estrada.exame.em-curso.12"), null, "a tentativa global legada deve ser removida após migração");
assert.equal(session.getItem("ultima"), null, "o último resultado global legado deve ser removido após migração");
cacheContext.authUser = { uid:"uid-b" };
cacheContext.migrarCacheLegadoParaConta(cacheContext.authUser);
const histB = cacheContext.chaveHistoricoConta();
const examB = cacheContext.chaveCacheConta("uid-b", "exame.em-curso.12");
const resultB = cacheContext.chaveUltimoResultadoContaPara("uid-b");
assert.notEqual(histA, histB, "as contas devem ter chaves de histórico distintas");
assert.notEqual(examA, examB, "as contas devem ter chaves de tentativa distintas");
assert.notEqual(resultA, resultB, "as contas devem ter chaves de resultado distintas");
assert.equal(local.getItem(histB), null, "a segunda conta não pode ler o histórico da primeira");
assert.equal(local.getItem(examB), null, "a segunda conta não pode ler a tentativa da primeira");
assert.equal(session.getItem(resultB), null, "a segunda conta não pode ler o resultado da primeira");
assert.ok(local.getItem(histA) && local.getItem(examA) && session.getItem(resultA),
  "os dados da primeira conta devem permanecer intactos após a segunda conta entrar");
console.log("GER-023: isolamento funcional entre duas contas no mesmo armazenamento aprovado.");

