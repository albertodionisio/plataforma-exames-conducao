#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const base = path.join(root, "public", "definicoes");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
const css = fs.readFileSync(path.join(base, "definicoes.css"), "utf8");
const js = fs.readFileSync(path.join(base, "definicoes.js"), "utf8");
const globalCss = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const appJs = fs.readFileSync(path.join(root, "app.js"), "utf8");

const ids = ["personalizacao", "conta", "aprendizagem", "subscricao", "suporte", "sobre"];
for (const id of ids) {
  assert.match(html, new RegExp('id="' + id + '"'), "Falta a secção " + id);
  assert.match(html, new RegExp('href="#' + id + '"'), "Falta o atalho para " + id);
}
for (const label of [
  "Personalização", "Conta e segurança", "Aprendizagem",
  "Subscrição e pagamentos", "Ajuda e suporte", "Sobre o ESTRADA"
]) {
  assert.ok(html.includes(label), "Falta a categoria: " + label);
}
assert.match(html, /href="\.\.\/\.\.\/"/, "Deve existir uma ligação para voltar à aplicação");
assert.match(html, /href="\.\.\/\.\.\/#\/planos"/, "A ligação para os planos deve abrir a rota existente");
assert.match(html, /aria-label="Navegar pelas definições"/, "A navegação deve ter nome acessível");
assert.match(html, /role="note"/, "A página deve explicar o estado real das funcionalidades");
assert.match(js, /aria-current/);
assert.match(js, /hashchange/);
assert.match(css, /:focus-visible/);
assert.match(css, /@media \(max-width: 760px\)/);
assert.match(css, /@media \(max-width: 430px\)/);
assert.match(css, /prefers-reduced-motion/);
assert.match(html, /data-theme-choice="light"/);
assert.match(html, /id="activar-notificacoes"/);
assert.match(html, /Conta e autenticação disponíveis/);
assert.match(html, /Abrir início de sessão ou criar conta/);
assert.doesNotMatch(html, /não tem registo, início de sessão nem autenticação/);
assert.doesNotMatch(html, /\\\\n            <li/, "O HTML não deve conter sequências \\n literais entre elementos");
assert.match(appJs, /signInWithEmailAndPassword/);
assert.match(appJs, /signInWithPopup/);
assert.match(appJs, /autenticarComTelefone/);
assert.match(html, /últimas 20 tentativas/);
assert.match(html, /sincroniza o progresso e o histórico da conta/);
assert.match(css, /\.estado-conta/);
assert.match(css, /\.informacao-dados/);
assert.match(html, /id="desactivar-notificacoes"/);
assert.match(html, /id="testar-notificacao"/);
assert.match(html, /role="status" aria-live="polite"/);
assert.match(html, /não existem notificações push/i);
assert.match(js, /Notification\.requestPermission/);
assert.match(js, /window\.isSecureContext/);
assert.match(js, /Notification\.permission/);
assert.match(js, /estrada\.notificacoes\.ativas/);
assert.match(js, /new Notification/);
assert.match(css, /\.acoes-notificacoes/);
assert.match(html, /data-theme-choice="dark"/);
assert.match(js, /estrada\.tema/);
assert.match(js, /localStorage\.setItem/);
assert.match(css, /data-theme="dark"/);
assert.match(css, /--branco:#1b293d/, "Os cartões da página devem escurecer com o tema");
assert.match(globalCss, /data-theme="dark"/);
assert.match(appJs, /estrada\.tema/);
assert.ok(!/TODO|FIXME/i.test(html + css + js), "Remover marcadores de implementação");



assert.match(html, /id="historico-exames"/);
assert.match(html, /id="resumo-progresso"/);
assert.match(html, /Perguntas guardadas/);
assert.match(html, /Ainda não existe uma função para guardar perguntas/);
assert.match(js, /localStorage\.getItem\("hist"\)/);
assert.match(js, /Array\.isArray\(dados\)/);
assert.match(js, /Tentativas/);
assert.match(js, /Melhor nota/);
assert.match(js, /sessionStorage\.getItem\("ultima"\)/);
assert.match(js, /Abrir o último resultado desta sessão/);
assert.match(css, /\.item-historico/);
assert.match(css, /\.resumo-progresso/);

assert.match(html, /src="\.\.\/\.\.\/config\.js"/);
assert.match(html, /id="estado-subscricao"/);
assert.match(html, /id="plano-individual"/);
assert.match(html, /Histórico de pagamentos/);
assert.match(html, /não cria subscrição nem efectua cobranças/);
assert.match(js, /modoTesteAcessoPago/);
assert.match(js, /examesAbertosTeste/);
assert.match(js, /Modo de testes activo/);
assert.match(js, /plano individual deve ser consultado depois de iniciares sessão/);
assert.match(css, /\.estado-subscricao/);

const ajuda = fs.readFileSync(path.join(root, "public", "ajuda", "index.html"), "utf8");
const ajudaCss = fs.readFileSync(path.join(root, "public", "ajuda", "ajuda.css"), "utf8");
assert.match(html, /\.\.\/ajuda\/index\.html#faq/);
assert.match(html, /\.\.\/ajuda\/index\.html#contacto/);
assert.match(html, /\.\.\/ajuda\/index\.html#reportar/);
assert.match(html, /\.\.\/ajuda\/index\.html#termos/);
assert.match(html, /\.\.\/ajuda\/index\.html#privacidade/);
for (const id of ["faq","contacto","reportar","sobre","termos","privacidade","fontes"]) {
  assert.match(ajuda, new RegExp('id="' + id + '"'), "Falta a secção pública " + id);
}
assert.match(ajuda, /Atendimento ainda não disponível/);
assert.match(ajuda, /criar conta ou iniciar sessão/);
assert.match(ajuda, /checkout ePay/);
assert.match(ajuda, /sincroniza o progresso\/histórico associado à conta/);
assert.doesNotMatch(ajuda, /Ainda não existe registo nem início de sessão/);
assert.doesNotMatch(ajuda, /adesão e os pagamentos ainda não estão activos/);
assert.match(ajuda, /Documento ainda não publicado/);
assert.match(ajuda, /Não apresentamos contactos inventados/);
assert.match(ajudaCss, /@media\(max-width:520px\)/);

const menu = fs.readFileSync(path.join(root, "index.html"), "utf8");
const config = fs.readFileSync(path.join(root, "config.js"), "utf8");
const ajudaJs = fs.readFileSync(path.join(root, "public", "ajuda", "ajuda.js"), "utf8");
const workflow = fs.readFileSync(path.join(root, ".github", "workflows", "testar-definicoes.yml"), "utf8");
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
assert.match(menu, /href="public\/definicoes\//);
assert.ok(menu.includes("<span>Código da Estrada</span>"), "A navegação deve usar o nome completo Código da Estrada");
assert.ok(menu.includes("<span>Sinais de Trânsito</span>"), "A navegação deve usar o nome completo Sinais de Trânsito");
assert.ok(html.includes("Sobre o ESTRADA-JB"), "A página Definições deve apresentar a marca oficial ESTRADA-JB");
assert.ok(appJs.includes("Resultado do exame"), "O resultado deve usar a nomenclatura oficial");
assert.ok(appJs.includes("Revisão do exame"), "A revisão deve usar a nomenclatura oficial");
const guiaNomenclatura = fs.readFileSync(path.join(root, "docs", "GUIA-NOMENCLATURA.md"), "utf8");
assert.ok(guiaNomenclatura.startsWith("# Guia de nomenclatura oficial — ESTRADA-JB"), "O guia deve identificar a marca oficial ESTRADA-JB");
assert.ok(guiaNomenclatura.includes("nome da avaliação da plataforma ESTRADA-JB"), "O guia deve usar a marca oficial ao definir a nomenclatura");
assert.ok(guiaNomenclatura.includes("Designação oficial das avaliações: exame/exames"), "O guia deve definir exame/exames como designação oficial");
assert.ok(guiaNomenclatura.includes("Não usar «teste», «prova» ou «simulado» como nome da avaliação"), "O guia deve distinguir avaliações de testes técnicos");
assert.match(html, /Algumas opções já funcionam neste dispositivo/);
assert.ok(!html.includes("A preparar"), "Não devem ficar opções antigas sem destino");
assert.match(ajuda, /<h1>Ajuda e suporte<\/h1>/, "A página de ajuda deve usar o nome oficial Ajuda e suporte");
assert.match(ajuda, /src="ajuda\.js"/);
assert.match(ajudaJs, /estrada\.tema/);
assert.match(ajudaJs, /data-theme/);
assert.match(ajudaCss, /data-theme="dark"/);
assert.match(config, /totalExames:\s*51/);
assert.match(config, /minutos:\s*60/);
assert.match(config, /valorPorResposta:\s*0\.8/);
assert.match(config, /limiar:\s*18/);
assert.match(workflow, /node --check public\/definicoes\/definicoes\.js/);
assert.match(workflow, /node scripts\/testar-definicoes\.js/);
assert.match(workflow, /Validar configuração de alojamento Vercel/);
assert.ok(vercel.rewrites.some(rule => rule.source === "/__/auth/:path*"), "O proxy de autenticação Firebase deve permanecer configurado no Vercel");
assert.ok(fs.existsSync(path.join(root, "public", "ajuda", "index.html")));
assert.ok(fs.existsSync(path.join(root, "public", "ajuda", "ajuda.css")));
assert.ok(fs.existsSync(path.join(root, "public", "ajuda", "ajuda.js")));

const idsPublicidade = [
  "catalogo-superior", "quiz-sinais-superior", "catalogo-entre-exames",
  "catalogo-inferior", "planos-superior", "planos-entre-semanal-mensal", "planos-inferior", "resultado-exame-inferior",
  "revisao-exame-superior", "revisao-entre-perguntas", "revisao-exame-inferior",
  "codigo-estrada-cabecalho", "sinais-transito-cabecalho",
  "quiz-configuracao-inferior", "quiz-resultado-inferior"
];
assert.match(html, /id="publicidade"/, "Falta a secção de publicidade nas definições");
assert.match(html, /href="#publicidade"/, "Falta o atalho para publicidade");
assert.match(html, /Espaço reservado/);
assert.match(html, /728 × 90 px/);
assert.match(html, /300 × 250 px/);
// 300×100 permanece definido como formato disponível, mas não está atribuído a nenhuma das posições actuais.
assert.match(html, /250 × 250 px/);
assert.match(html, /350 × 220 px/);
const quadroCatalogo = html.split('data-ad-placement="catalogo-superior"')[1].split("</article>")[0];
assert.match(quadroCatalogo, /quadro-728x90/, "catalogo-superior deve corresponder ao formato 728×90");
assert.match(quadroCatalogo, /728 × 90 px/, "catalogo-superior deve indicar 728 × 90 px");
assert.match(quadroCatalogo, /Local: antes do título\/lista do catálogo/, "o primeiro anúncio deve manter a posição superior do catálogo");
for (const posicao of ["codigo-estrada-cabecalho", "sinais-transito-cabecalho"]) {
  const bloco = html.split('data-ad-placement="' + posicao + '"')[1].split("</article>")[0];
  assert.match(bloco, /quadro-728x90/, posicao + " deve mostrar quadro 728×90");
  assert.match(bloco, /728 × 90 px/, posicao + " deve indicar 728 × 90 px");
}
assert.equal((html.match(/class="posicao-publicidade"/g) || []).length, 15, "Cada posição publicitária deve ter um quadro independente");
for (const posicao of idsPublicidade) {
  assert.ok(html.includes('data-ad-placement="' + posicao + '"'), "Falta o quadro para a posição: " + posicao);
}
assert.match(css, /\.quadro-300x250/);
assert.match(css, /\.quadro-728x90/);
assert.match(css, /\.quadro-300x100/);
assert.match(css, /\.quadro-250x250/);
assert.match(css, /\.quadro-350x220/);
assert.match(css, /aspect-ratio:350\/220/);
assert.match(css, /aspect-ratio:300\/250/);
assert.match(css, /aspect-ratio:728\/90/);
assert.match(css, /grid-template-columns:1fr/);

console.log("DEF-008: secção publicitária, 15 posições individuais, formatos e responsividade verificados.");
console.log("DEF-001 a DEF-007 PASSOU: estrutura, temas, notificações, histórico, subscrição e destinos de ajuda.");
