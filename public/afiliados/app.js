(function () {
  "use strict";
  var root = document.getElementById("affiliate-app");
  var auth = null, user = null, dashboard = null, profile = null, withdrawalIdempotencyKey = null;
  function esc(value) { return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
  function api(path, method, body) {
    return user.getIdToken().then(function (token) {
      return fetch((window.ESTRADA_API_BASE_URL || "") + path, {
        method: method || "GET", headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
      }).then(function (response) { return response.json().then(function (data) {
        if (!response.ok) throw new Error(data.error || "Não foi possível concluir o pedido.");
        return data;
      }); });
    });
  }
  function notice(message, error) {
    var node = root.querySelector("[data-af-notice]");
    if (!node) { node = document.createElement("p"); node.className = "af-notice"; node.setAttribute("data-af-notice", ""); root.prepend(node); }
    node.textContent = message;
    node.setAttribute("role", error ? "alert" : "status");
  }
  function formatDate(value) {
    if (!value) return "—";
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("pt-MZ");
  }
  function money(value) { if (value === null || value === undefined || value === "") return "—"; var amount = Number(value); return Number.isFinite(amount) ? amount.toLocaleString("pt-MZ", {minimumFractionDigits:2,maximumFractionDigits:2}) + " MT" : "—"; }
  function renderInactive() {
    root.innerHTML = "<div class='af-header'><h1>Programa de afiliados</h1><a class='btn sec' href='/#/exames'>Voltar à plataforma</a></div>" +
      "<section class='af-levels' aria-label='Escala de níveis e comissões'>" +
      "<article class='af-level-card af-level-1 is-current'><span class='af-level-kicker'>Nível 1</span><span class='af-level-caption'>Comissão</span><strong class='af-level-rate'>15%</strong><span class='af-level-range'>Da 1.ª à 7.ª primeira assinatura paga</span><span class='af-level-state'>Nível de entrada</span></article>" +
      "<article class='af-level-card af-level-2'><span class='af-level-kicker'>Nível 2</span><span class='af-level-caption'>Comissão</span><strong class='af-level-rate'>20%</strong><span class='af-level-range'>Da 8.ª à 17.ª primeira assinatura paga</span><span class='af-level-state'>Próximo nível</span></article>" +
      "<article class='af-level-card af-level-3'><span class='af-level-kicker'>Nível 3</span><span class='af-level-caption'>Comissão</span><strong class='af-level-rate'>25%</strong><span class='af-level-range'>A partir da 18.ª primeira assinatura paga</span><span class='af-level-state'>Nível máximo</span></article>" +
      "</section>" +
      "<section class='card'><p>Partilha o teu código de convite, acompanha as primeiras assinaturas pagas e recebe comissões de acordo com o teu nível.</p><p class='af-muted'>A adesão não altera o teu plano de exames.</p><button class='btn' type='button' data-action='activate'>Activar perfil de afiliado</button></section>";
  }
  function table(headers, rows, empty) {
    if (!rows.length) return "<p class='af-muted'>" + esc(empty) + "</p>";
    return "<div class='af-table-wrap'><table class='af-table'><thead><tr>" + headers.map(h => "<th>" + esc(h) + "</th>").join("") + "</tr></thead><tbody>" + rows.join("") + "</tbody></table></div>";
  }
  function render() {
    if (!dashboard || !dashboard.active) return renderInactive();
    var p = dashboard.profile || {}, tierValue = Number(p.tier), tier = Number.isInteger(tierValue) && tierValue >= 1 && tierValue <= 3 ? tierValue : 1;
    var paidReferrals = Number(p.paidReferrals);
    if (!Number.isFinite(paidReferrals) || paidReferrals < 0) paidReferrals = 0;
    var progress = tier === 3 ? 100 : tier === 1
      ? Math.max(0, Math.min(100, paidReferrals / 7 * 100))
      : Math.max(0, Math.min(100, (paidReferrals - 7) / 10 * 100));
    var referrals = dashboard.referrals || [], ledger = dashboard.ledger || [], withdrawals = dashboard.withdrawals || [];
    var totalWithdrawn = withdrawals.filter(x => x.status === "paid").reduce((sum, x) => { var amount = Number(x.net); return sum + (Number.isFinite(amount) ? amount : 0); }, 0);
    var balanceValue = Number(p.balance), balanceKnown = p.balance !== null && p.balance !== undefined && Number.isFinite(balanceValue);
    var minimumWithdrawal = Number(p.minimumWithdrawal) > 0 ? Number(p.minimumWithdrawal) : 225;
    var missingForWithdrawal = balanceKnown ? Math.max(0, minimumWithdrawal - balanceValue) : null;
    var refRows = referrals.map(r => "<tr><td>" + esc(r.id.slice(-7)) + "</td><td>" + esc(formatDate(r.registeredAt)) + "</td><td>" + esc(formatDate(r.firstPaidAt)) + "</td><td><span class='af-status'>" + esc(r.status) + "</span></td></tr>");
    var ledgerRows = ledger.map(x => "<tr><td>" + esc(formatDate(x.createdAt)) + "</td><td>" + esc(x.type === "commission" ? "Comissão" : x.type === "commission_reversal" ? "Reversão" : x.type === "withdrawal_request" ? "Levantamento pedido" : "Ajuste") + "</td><td>" + esc(x.ratePercent ? x.ratePercent + "%" : "—") + "</td><td>" + esc(money(x.amount)) + "</td></tr>");
    var tierRows = (p.tierHistory || []).map(x => "<tr><td>Nível " + esc(x.tier) + "</td><td>" + esc([15,20,25][Number(x.tier)-1] || "—") + "%</td><td>" + esc(formatDate(x.at)) + "</td><td>" + esc(x.paidReferrals || 0) + "</td></tr>");
    var payoutRows = withdrawals.map(x => "<tr><td>" + esc(formatDate(x.createdAt)) + "</td><td>" + esc(x.method === "mpesa" ? "M-Pesa" : "e-Mola") + "</td><td>" + esc(money(x.amount)) + "</td><td>" + esc(money(x.fee)) + "</td><td>" + esc(money(x.net)) + "</td><td><span class='af-status'>" + esc(x.status) + (x.payoutState ? " · PayTED " + esc(x.payoutState) : "") + "</span></td></tr>");
    root.innerHTML =
      "<div class='af-header'><div><h1>O meu painel de afiliado</h1><p class='af-muted'>Acompanha os teus convites e comissões.</p></div><a class='btn sec' href='/#/exames'>Voltar à plataforma</a></div>" +
      "<section class='af-levels' aria-label='Níveis e comissões'>" +
      [1,2,3].map(function (level) { var rates = [15,20,25], ranges = ["Da 1.ª à 7.ª primeira assinatura paga", "Da 8.ª à 17.ª primeira assinatura paga", "A partir da 18.ª primeira assinatura paga"]; return "<article class='af-level-card af-level-" + level + (tier === level ? " is-current" : "") + "'><span class='af-level-kicker'>Nível " + level + "</span><span class='af-level-caption'>Comissão</span><strong class='af-level-rate'>" + rates[level-1] + "%</strong><span class='af-level-range'>" + ranges[level-1] + "</span><span class='af-level-state'>" + (tier === level ? "Nível actual" : tier > level ? "Nível alcançado" : "Próximo nível") + "</span></article>"; }).join("") +
      "</section>" +
      "<section class='card'><div class='af-grid'>" +
      "<div class='af-metric'><small>Nível actual</small><strong>Nível " + tier + " · " + esc(p.commissionPercent) + "%</strong></div>" +
      "<div class='af-metric'><small>Pessoas convidadas</small><strong>" + esc(referrals.length) + "</strong></div>" +
      "<div class='af-metric'><small>Assinantes pagos indicados</small><strong>" + esc(paidReferrals) + "</strong></div>" +
      "<div class='af-metric'><small>Saldo disponível</small><strong>" + esc(money(p.balance)) + "</strong></div>" +
      "<div class='af-metric'><small>Total de comissões geradas</small><strong>" + esc(money(p.totalEarned)) + "</strong></div>" +
      "<div class='af-metric'><small>Total recebido em levantamentos</small><strong>" + esc(money(totalWithdrawn)) + "</strong></div>" +
      "<div class='af-metric'><small>Falta para o mínimo de 225 MT</small><strong>" + esc(money(missingForWithdrawal)) + "</strong></div></div>" +
      "<p class='af-muted'>" + (tier === 3 ? "Atingiste o nível máximo." : tier === 1 ? Math.max(0,7-paidReferrals) + " assinantes pagos para o Nível 2." : Math.max(0,17-Number(p.paidReferrals)) + " assinantes pagos para o Nível 3.") + "</p>" +
      "<div class='af-progress' role='progressbar' aria-valuemin='0' aria-valuemax='100' aria-valuenow='" + Math.round(progress) + "'><span style='width:" + progress + "%'></span></div></section>" +
      "<section class='card'><h2>O teu convite</h2><div class='af-code'><code>" + esc(p.code) + "</code><button class='btn sec' type='button' data-copy='" + esc(p.code) + "'>Copiar código</button></div>" +
      "<p class='af-muted'>Link de convite</p><div class='af-code'><input id='af-link' readonly value='" + esc(dashboard.referralLink || "") + "' aria-label='Link de convite' style='flex:1;min-width:180px;min-height:44px;padding:8px;border:1px solid var(--linha);border-radius:7px;background:var(--cartao);color:var(--texto)'><button class='btn sec' type='button' data-copy-link>Copiar link</button></div></section>" +
      "<section class='card'><h2>Levantamento</h2><p class='af-muted'>Mínimo: 225 MT. Desconto de 21% sobre o valor pedido para cobrir a transferência para a tua carteira móvel (M-Pesa ou e-Mola) e o processamento do levantamento. O valor líquido que recebes é mostrado antes de confirmares. O processamento pode ser automático quando a integração PayTED estiver aprovada e activada; caso contrário, o pedido aguarda análise.</p>" +
      "<form class='af-form' id='af-withdraw-form'><label>Valor a levantar (MT)<input name='amount' id='af-amount' type='number' min='225' step='0.01' required></label>" +
      "<label>Carteira móvel<select name='method' required><option value='mpesa'>M-Pesa</option><option value='emola'>e-Mola</option></select></label>" +
      "<label>Número da carteira<input name='phone' type='tel' placeholder='84 123 4567' required></label>" +
      "<div><small class='af-muted'>Taxa: <strong id='af-fee'>0,00 MT</strong><br>Recebes: <strong id='af-net'>0,00 MT</strong></small></div>" +
      "<button class='btn' type='submit' id='af-withdraw-submit'>Pedir levantamento</button></form></section>" +
      "<section class='card'><h2>Percurso dos níveis</h2>" + table(["Nível alcançado","Comissão","Data","Assinantes pagos acumulados"],tierRows,"O teu percurso começa no Nível 1.") + "</section>" +
      "<section class='card'><h2>Pessoas que convidaste</h2>" + table(["Código de conta","Registo","Primeira assinatura","Estado"],refRows,"Ainda não tens pessoas indicadas.") + "</section>" +
      "<section class='card'><h2>Histórico de comissões</h2>" + table(["Data","Movimento","Taxa","Valor"],ledgerRows,"Ainda não existem movimentos.") + "</section>" +
      "<section class='card'><h2>Histórico de levantamentos</h2>" + table(["Data","Método","Pedido","Taxa","Recebes","Estado"],payoutRows,"Ainda não pediste levantamentos.") + "</section>" +
      "<section class='card af-how'><details><summary>Como funciona? <span aria-hidden='true'>⌄</span></summary><div class='af-how-content'><h3>Comissões por nível</h3><p><strong>Nível 1 — 15%:</strong> é o nível inicial de todos os afiliados.</p><p><strong>Nível 2 — 20%:</strong> é alcançado depois de 7 pessoas indicadas realizarem a primeira assinatura paga. A taxa de 20% aplica-se às primeiras compras pagas seguintes, a partir da 8.ª.</p><p><strong>Nível 3 — 25%:</strong> é alcançado depois de mais 10 primeiras assinaturas pagas (17 no total). A taxa de 25% aplica-se às primeiras compras pagas seguintes, a partir da 18.ª.</p><h3>O que gera comissão?</h3><p>A comissão é calculada sobre o preço total da primeira compra paga de cada pessoa que se registou através do teu código ou link. Cada pessoa só conta uma vez. Renovações e compras seguintes da mesma pessoa não geram novas comissões nem contam para subir de nível.</p><h3>Reembolsos e cancelamentos</h3><p>Se a primeira compra paga for reembolsada ou cancelada, a comissão correspondente é revertida no teu saldo. Os níveis já alcançados mantêm-se.</p><h3>Levantamentos</h3><p>Podes pedir um levantamento quando o teu saldo disponível atingir pelo menos <strong>225 MT</strong>. A taxa de transferência e processamento é de <strong>21%</strong> sobre o valor pedido. Este desconto destina-se a cobrir o envio do dinheiro para a tua carteira móvel (M-Pesa ou e-Mola) e o processamento do levantamento. O valor líquido que vais receber é apresentado antes de confirmares. Os métodos disponíveis são M-Pesa e e-Mola.</p><p>Os pedidos são analisados manualmente. Depois da aprovação, a transferência é efectuada pelo responsável e o pedido é marcado como pago. O sistema não transfere dinheiro automaticamente.</p></div></details></section>";
    bindControls();
  }
  function bindControls() {
    root.querySelectorAll("[data-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        var value = button.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).then(() => notice("Código copiado."), () => notice("Não foi possível copiar automaticamente.", true));
        else notice("Selecciona e copia o código manualmente.");
      });
    });
    var copyLink = root.querySelector("[data-copy-link]");
    if (copyLink) copyLink.addEventListener("click", function () {
      var input = root.querySelector("#af-link");
      input.select();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(input.value).then(() => notice("Link copiado."), () => notice("Selecciona e copia o link manualmente."));
    });
    var amount = root.querySelector("#af-amount");
    if (amount) amount.addEventListener("input", updateWithdrawalPreview);
    var form = root.querySelector("#af-withdraw-form");
    if (form) {
      form.addEventListener("submit", submitWithdrawal);
      form.addEventListener("input", function () { withdrawalIdempotencyKey = null; try { window.sessionStorage.removeItem("estrada.affiliate.withdrawal.v1"); } catch (_) {} });
      form.addEventListener("change", function () { withdrawalIdempotencyKey = null; try { window.sessionStorage.removeItem("estrada.affiliate.withdrawal.v1"); } catch (_) {} });
    }
  }
  function updateWithdrawalPreview() {
    var amount = Number(root.querySelector("#af-amount").value || 0);
    var amountCents = Number.isFinite(amount) ? Math.round(amount * 100) : 0;
    var feeCents = Math.round(amountCents * 21 / 100);
    var fee = feeCents / 100;
    var net = (amountCents - feeCents) / 100;
    root.querySelector("#af-fee").textContent = money(fee);
    root.querySelector("#af-net").textContent = money(net);
    var button = root.querySelector("#af-withdraw-submit");
    button.disabled = amountCents < 22500 || !profile || profile.balance == null || !Number.isFinite(Number(profile.balance)) || amountCents > Math.round(Number(profile.balance) * 100);
  }
  async function submitWithdrawal(event) {
    event.preventDefault();
    var form = event.target, button = root.querySelector("#af-withdraw-submit");
    var data = new FormData(form);
    var rawFingerprint = [data.get("amount"), data.get("method"), data.get("phone")].join("|");
    var fingerprint = 2166136261;
    for (var i = 0; i < rawFingerprint.length; i++) fingerprint = Math.imul(fingerprint ^ rawFingerprint.charCodeAt(i), 16777619);
    fingerprint = (fingerprint >>> 0).toString(16);
    if (!withdrawalIdempotencyKey) {
      try {
        var saved = JSON.parse(window.sessionStorage.getItem("estrada.affiliate.withdrawal.v1") || "null");
        if (saved && saved.fingerprint === fingerprint && typeof saved.key === "string") withdrawalIdempotencyKey = saved.key;
      } catch (_) {}
    }
    if (!withdrawalIdempotencyKey) {
      var random = window.crypto && window.crypto.getRandomValues
        ? Array.from(window.crypto.getRandomValues(new Uint8Array(16))).map(function (v) { return v.toString(16).padStart(2, "0"); }).join("")
        : String(Date.now()) + String(Math.random()).slice(2);
      withdrawalIdempotencyKey = "withdrawal-" + random;
      try { window.sessionStorage.setItem("estrada.affiliate.withdrawal.v1", JSON.stringify({ fingerprint: fingerprint, key: withdrawalIdempotencyKey })); } catch (_) {}
    }
    button.disabled = true; button.textContent = "A enviar pedido…";
    try {
      var result = await api("/api/affiliates/withdrawal", "POST", {
        amount: data.get("amount"), method: data.get("method"), phone: data.get("phone"),
        idempotencyKey: withdrawalIdempotencyKey
      });
      withdrawalIdempotencyKey = null;
      try { window.sessionStorage.removeItem("estrada.affiliate.withdrawal.v1"); } catch (_) {}
      notice(result.duplicate ? "Este pedido já tinha sido registado. O estado foi recuperado sem novo desconto." :
        result.payoutStatus ? (result.payoutNote || "Pedido enviado para processamento PayTED. Consulta o estado no histórico.") :
        "Pedido registado. Vais receber " + money(result.net) + " MT após aprovação e processamento do levantamento.");
      await loadDashboard();
    } catch (error) { notice(error.message, true); }
    finally { button.textContent = "Pedir levantamento"; updateWithdrawalPreview(); }
  }
  async function loadDashboard() {
    dashboard = await api("/api/affiliates/dashboard");
    profile = dashboard.profile;
    if (dashboard.active) {
      var link = await api("/api/affiliates/profile");
      dashboard.referralLink = link.referralLink;
    }
    render();
  }
  async function activate() {
    try {
      var result = await api("/api/affiliates/profile", "POST", {});
      profile = result.profile;
      dashboard = await api("/api/affiliates/dashboard");
      dashboard.active = true; dashboard.profile = profile; dashboard.referralLink = result.referralLink;
      render(); notice("O teu perfil de afiliado foi criado.");
    } catch (error) { notice(error.message, true); }
  }
  function showLogin() {
    // Manter a escala pública de comissões visível mesmo sem sessão iniciada.
    renderInactive();
    var activateButton = root.querySelector("[data-action='activate']");
    if (activateButton) {
      var activationSection = activateButton.closest("section");
      if (activationSection) activationSection.remove();
    }
    var loginSection = document.createElement("section");
    loginSection.className = "card";
    loginSection.innerHTML = "<p>Inicia sessão na tua conta ESTRADA-JB para aderires ao programa e acederes ao teu painel de afiliado.</p><a class='btn' href='/#/entrar'>Entrar na conta</a>";
    root.appendChild(loginSection);
  }
  root.addEventListener("click", function (event) {
    if (event.target && event.target.getAttribute("data-action") === "activate") activate();
  });
  function start() {
    try {
      var config = window.APP && window.APP.firebase;
      if (!window.firebase || !config) throw new Error("Firebase indisponível.");
      var appInstance = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(config);
      auth = window.firebase.auth(appInstance);
      auth.onAuthStateChanged(async function (current) {
        user = current || null;
        if (!user) return showLogin();
        try { await loadDashboard(); } catch (error) { root.textContent = error.message; }
      });
    } catch (error) { root.textContent = error.message; }
  }
  start();
})();
