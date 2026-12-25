(function () {
  "use strict";
  var chave = "estrada.tema";
  function aplicarTema() {
    var tema = "light";
    try { tema = localStorage.getItem(chave) === "dark" ? "dark" : "light"; }
    catch (e) {}
    document.documentElement.setAttribute("data-theme", tema);
    document.documentElement.style.colorScheme = tema;
  }
  aplicarTema();
  window.addEventListener("storage", function (evento) {
    if (evento.key === chave || evento.key === null) aplicarTema();
  });

  var form = document.getElementById("feedback-form");
  var status = document.getElementById("feedback-status");
  var submit = document.getElementById("feedback-submit");
  function feedbackStatus(message, error) {
    if (!status) return;
    status.textContent = message;
    status.setAttribute("role", error ? "alert" : "status");
  }
  if (form) {
    var auth = null;
    try {
      if (window.firebase && window.firebase.auth) {
        var config = window.APP && window.APP.firebase;
        var app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(config);
        auth = window.firebase.auth(app);
      }
    } catch (error) { feedbackStatus("Não foi possível iniciar a autenticação. Actualiza a página e tenta novamente.", true); }
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!auth || !auth.currentUser) {
        feedbackStatus("Inicia sessão na ESTRADA-JB antes de enviar o feedback. A tua mensagem não foi enviada.", true);
        return;
      }
      var data = new FormData(form);
      var message = String(data.get("message") || "").trim();
      if (message.length < 20 || message.length > 2000) {
        feedbackStatus("A mensagem deve ter entre 20 e 2.000 caracteres.", true);
        return;
      }
      submit.disabled = true;
      submit.textContent = "A enviar…";
      try {
        var token = await auth.currentUser.getIdToken();
        var response = await fetch((window.ESTRADA_API_BASE_URL || "") + "/api/admin/overview?source=feedback", {
          method: "POST",
          headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
          body: JSON.stringify({
            category: data.get("category"),
            rating: data.get("rating") || null,
            message: message,
            privacyAccepted: data.get("privacyAccepted") === "on"
          })
        });
        var result = await response.json();
        if (!response.ok) throw new Error(result.error || "Não foi possível enviar o feedback.");
        form.reset();
        feedbackStatus(result.message || "Feedback recebido. Obrigado.");
      } catch (error) {
        feedbackStatus(error.message || "Não foi possível enviar o feedback. Tenta novamente.", true);
      } finally {
        submit.disabled = false;
        submit.textContent = "Enviar feedback";
      }
    });
    if (auth) auth.onAuthStateChanged(function (user) {
      if (user) feedbackStatus("Sessão iniciada. Podes enviar o teu feedback.");
      else feedbackStatus("Inicia sessão para enviar feedback. A mensagem não é guardada antes do envio.");
    });
  }
})();