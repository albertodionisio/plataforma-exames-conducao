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
  var auth = null;
  var enviando = false;

  function feedbackStatus(message, error) {
    if (!status) return;
    status.textContent = message;
    status.setAttribute("role", error ? "alert" : "status");
  }

  if (form) {
    try {
      if (window.firebase && window.firebase.auth) {
        var config = window.APP && window.APP.firebase;
        if (!config) throw new Error("Configuração Firebase indisponível.");
        var app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(config);
        auth = window.firebase.auth(app);
      }
    } catch (error) {
      auth = null;
      feedbackStatus("Não foi possível iniciar a autenticação. Actualiza a página e tenta novamente.", true);
    }

    if (auth && typeof auth.onAuthStateChanged === "function") {
      if (submit) submit.disabled = true;
      feedbackStatus("A verificar a sessão da tua conta…");
      auth.onAuthStateChanged(function (user) {
        if (enviando) return;
        if (submit) submit.disabled = !user;
        if (user) feedbackStatus("Sessão iniciada. Podes enviar o teu feedback.");
        else feedbackStatus("Inicia sessão na ESTRADA-JB para poderes enviar feedback. A mensagem não é guardada antes do envio.", true);
      });
    } else if (auth && auth.currentUser) {
      if (submit) submit.disabled = false;
      feedbackStatus("Sessão iniciada. Podes enviar o teu feedback.");
    } else {
      if (submit) submit.disabled = true;
      feedbackStatus("O serviço de autenticação não está disponível. Actualiza a página ou inicia sessão na aplicação.", true);
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (enviando) return;
      if (!auth || !auth.currentUser) {
        feedbackStatus("Inicia sessão na ESTRADA-JB antes de enviar o feedback. A tua mensagem não foi enviada.", true);
        return;
      }
      var utilizador = auth.currentUser;
      var data = new FormData(form);
      var message = String(data.get("message") || "").trim();
      if (message.length < 20 || message.length > 2000) {
        feedbackStatus("A mensagem deve ter entre 20 e 2.000 caracteres.", true);
        return;
      }
      enviando = true;
      form.setAttribute("aria-busy", "true");
      if (submit) {
        submit.disabled = true;
        submit.textContent = "A enviar…";
      }
      feedbackStatus("A enviar o teu feedback…");
      try {
        var token = await utilizador.getIdToken();
        if (!auth.currentUser || auth.currentUser.uid !== utilizador.uid) {
          throw new Error("A sessão mudou durante o envio. Inicia sessão novamente e tenta outra vez.");
        }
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
        enviando = false;
        form.removeAttribute("aria-busy");
        if (submit) {
          submit.disabled = !(auth && auth.currentUser);
          submit.textContent = "Enviar feedback";
        }
      }
    });
  }
})();
