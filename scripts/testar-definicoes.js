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

const ids = ["personalizacao", "conta", "aprendizagem", "subscricao", "publicidade", "suporte", "sobre"];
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
assert.match(html, /src="\.\.\/\.\.\/vendor\/firebase\/firebase-app-compat\.js"/);
assert.match(html, /src="\.\.\/\.\.\/vendor\/firebase\/firebase-auth-compat\.js"/);
assert.match(html, /src="\.\.\/\.\.\/vendor\/firebase\/firebase-firestore-compat\.js"/);
assert.match(html, /id="estado-subscricao"/);
assert.match(html, /id="plano-individual"/);
assert.match(html, /Histórico de pagamentos/);
assert.match(html, /só é activada após confirmação do pagamento pela ePay/);
assert.match(js, /modoTesteAcessoPago/);
assert.match(js, /examesAbertosTeste/);
assert.match(js, /Modo de testes activo/);
assert.match(js, /subscriptions/);
assert.match(js, /auth\.onAuthStateChanged/);
assert.match(js, /Plano activo/);
assert.match(js, /Plano em período de tolerância/);
assert.match(js, /Iniciar sessão/);
assert.match(css, /\.estado-subscricao/);

const ajuda = fs.readFileSync(path.join(root, "public", "ajuda", "index.html"), "utf8");
const ajudaCss = fs.readFileSync(path.join(root, "public", "ajuda", "ajuda.css"), "utf8");
const ajudaJs = fs.readFileSync(path.join(root, "public", "ajuda", "ajuda.js"), "utf8");
const feedbackLib = fs.readFileSync(path.join(root, "lib", "feedback.js"), "utf8");
const adminOverview = fs.readFileSync(path.join(root, "api", "admin", "overview.js"), "utf8");
const server = fs.readFileSync(path.join(root, "server.js"), "utf8");
assert.match(html, /\.\.\/ajuda\/index\.html#faq/);
assert.match(html, /\.\.\/ajuda\/index\.html#contacto/);
assert.match(html, /\.\.\/ajuda\/index\.html#reportar/);
assert.match(html, /\.\.\/ajuda\/index\.html#termos/);
assert.match(html, /\.\.\/ajuda\/index\.html#privacidade/);
for (const id of ["faq","contacto","reportar","sobre","termos","privacidade","fontes"]) {
  assert.match(ajuda, new RegExp('id="' + id + '"'), "Falta a secção pública " + id);
}
assert.match(ajuda, /atendimento por telefone ou e-mail ainda não está configurado/);
assert.match(ajuda, /criar conta ou iniciar sessão/);
assert.match(ajuda, /checkout ePay/);
assert.match(ajuda, /sincroniza o progresso e histórico associado à conta/);
assert.doesNotMatch(ajuda, /Ainda não existe registo nem início de sessão/);
assert.doesNotMatch(ajuda, /adesão e os pagamentos ainda não estão activos/);
assert.match(ajuda, /<h2>Termos de utilização<\/h2>/);
assert.match(ajuda, /<h2>Política de privacidade<\/h2>/);
assert.match(ajuda, /revisão jurídica e aprovação do proprietário/);
assert.match(ajuda, /id="feedback-form"/);
assert.match(ajuda, /id="feedback-message"/);
assert.match(ajuda, /id="feedback-status"/);
assert.match(ajuda, /Não incluas palavras-passe/);
assert.match(ajudaJs, /\/api\/admin\/overview\?source=feedback/);
assert.match(ajudaJs, /getIdToken/);
assert.match(ajudaJs, /privacyAccepted/);
assert.match(feedbackLib, /authenticatedUser/);
assert.match(feedbackLib, /count >= 5/);
assert.match(feedbackLib, /message.length > 2000/);
assert.match(adminOverview, /source.*feedback/);
assert.match(appJs, /"reports","feedback","payment-providers"\]\.indexOf\(modulo\)/, "O proprietário deve conseguir abrir os módulos Feedback e Formas de pagamento.");
assert.match(server, /POST \/api\/admin\/overview/);
assert.equal(fs.existsSync(path.join(root, "api", "feedback.js")), false, "Feedback deve reutilizar o dispatcher existente, sem nova função Serverless.");
assert.match(ajudaCss, /\.feedback-form/);
assert.match(ajudaCss, /@media\(max-width:520px\)/);

const menu = fs.readFileSync(path.join(root, "index.html"), "utf8");
const config = fs.readFileSync(path.join(root, "config.js"), "utf8");
const workflow = fs.readFileSync(path.join(root, ".github", "workflows", "testar-definicoes.yml"), "utf8");
const renderConfig = fs.readFileSync(path.join(root, "render.yaml"), "utf8");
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
assert.match(html, /As informações abaixo reflectem as funções actualmente disponíveis/);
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
assert.match(workflow, /Validar configuração de alojamento Render/);
assert.match(renderConfig, /name: estrada-jb/);
assert.match(renderConfig, /branch: main/);
assert.match(renderConfig, /source: \/__\/auth\/\*/);
assert.match(renderConfig, /destination: https:\/\/plataforma-exames-conducao\.firebaseapp\.com\/__\/auth\/\*/);
assert.match(renderConfig, /source: \/__\/firebase\/\*/);
assert.doesNotMatch(ajuda, /Render e\/ou Vercel/i, "A política não pode indicar alojamento Vercel.");
assert.ok(fs.existsSync(path.join(root, "public", "ajuda", "index.html")));
assert.ok(fs.existsSync(path.join(root, "public", "ajuda", "ajuda.css")));
assert.ok(fs.existsSync(path.join(root, "public", "ajuda", "ajuda.js")));

assert.match(css, /grid-template-columns:1fr/);

console.log("DEF-001 a DEF-008 PASSOU: estrutura, temas, notificações, histórico, subscrição e destinos de ajuda.");
