(function () {
  "use strict";
  var KEY = "estrada.affiliate.referral";
  var MAX_AGE = 30 * 24 * 60 * 60 * 1000;
  function saveCode(code, replace) {
    code = String(code || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
    if (!code) return "";
    if (!replace) {
      var firstTouch = savedCode();
      if (firstTouch) return firstTouch;
    }
    try { localStorage.setItem(KEY, JSON.stringify({ code: code, expiresAt: Date.now() + MAX_AGE })); } catch (_) {}
    return code;
  }
  function savedCode() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!data || !data.code || Number(data.expiresAt) <= Date.now()) { localStorage.removeItem(KEY); return ""; }
      return String(data.code);
    } catch (_) { return ""; }
  }
  function clearCode() { try { localStorage.removeItem(KEY); } catch (_) {} }
  try {
    var fromUrl = new URLSearchParams(window.location.search).get("ref");
    if (fromUrl) saveCode(fromUrl);
  } catch (_) {}

  function injectField() {
    var form = document.getElementById("auth-form");
    if (!form || !form.querySelector("#auth-confirm-password") || form.querySelector("#affiliate-referral-code")) return;
    var wrapper = document.createElement("div");
    wrapper.className = "affiliate-referral-field";
    var label = document.createElement("label");
    label.htmlFor = "affiliate-referral-code";
    label.textContent = "Código de convite (opcional)";
    var input = document.createElement("input");
    input.id = "affiliate-referral-code";
    input.name = "referralCode";
    input.type = "text";
    input.autocomplete = "off";
    input.maxLength = 16;
    input.placeholder = "Introduz o código, se tiveres";
    input.value = savedCode();
    input.autocapitalize = "characters";
    input.spellcheck = false;
    var hint = document.createElement("small");
    hint.textContent = "Se vieste por um link de convite, o código já aparece preenchido.";
    wrapper.appendChild(label); wrapper.appendChild(input); wrapper.appendChild(hint);
    var submit = form.querySelector("button[type='submit']");
    form.insertBefore(wrapper, submit || null);
  }

  var sending = false;
  async function attributeCurrentUser(user) {
    if (sending || !user) return;
    var code = savedCode();
    if (!code) return;
    sending = true;
    try {
      var token = await user.getIdToken();
      var response = await fetch((window.ESTRADA_API_BASE_URL || "") + "/api/affiliates/attribute", {
        method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
        body: JSON.stringify({ referralCode: code })
      });
      var data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível guardar o convite.");
      if (data.attributed || ["already_attributed", "already_subscribed", "self_referral", "invalid_code", "inactive_code"].includes(data.reason)) {
        clearCode();
        if (!data.attributed && data.reason === "invalid_code") {
          var card = document.querySelector(".auth-card");
          if (card) {
            var notice = document.createElement("p");
            notice.className = "auth-feedback";
            notice.setAttribute("role", "status");
            notice.textContent = "O código de convite não foi encontrado. A tua conta foi criada normalmente, sem afiliado.";
            card.appendChild(notice);
          }
        }
      }
    } catch (error) {
      console.warn("A atribuição do convite será repetida quando a sessão estiver disponível.", error && error.message);
    } finally { sending = false; }
  }

  var app = document.getElementById("app");
  if (app && typeof MutationObserver !== "undefined") {
    new MutationObserver(injectField).observe(app, { childList: true, subtree: true });
    injectField();
  }
  document.addEventListener("submit", function (event) {
    if (!event.target || event.target.id !== "auth-form") return;
    var input = event.target.querySelector("#affiliate-referral-code");
    if (input) {
      if (input.value.trim()) saveCode(input.value, true);
      else clearCode();
    }
  }, true);
  try {
    if (window.firebase && window.firebase.auth) window.firebase.auth().onAuthStateChanged(attributeCurrentUser);
  } catch (error) { console.warn("Não foi possível preparar a atribuição do convite.", error); }
})();
