(function () {
  "use strict";

  function apiUrl(path) {
    var base = String(window.ESTRADA_API_BASE_URL || "").replace(/\/$/, "");
    return base + path;
  }
  // DEF-002: carregar a preferência de aparência antes de desenhar a aplicação.
  try{var temaInicial=localStorage.getItem("estrada.tema")==="dark"?"dark":"light";document.documentElement.setAttribute("data-theme",temaInicial);document.documentElement.style.colorScheme=temaInicial;}catch(e){document.documentElement.setAttribute("data-theme","light");}
  window.addEventListener("storage",function(e){if(e.key==="estrada.tema"){var tema=e.newValue==="dark"?"dark":"light";document.documentElement.setAttribute("data-theme",tema);document.documentElement.style.colorScheme=tema;}});
  var A = window.APP || {}, EX = window.EXAMES_DISTRIBUIDOS || window.EXAMES || {}, EX_ORIG = window.EXAMES_ORIGINAIS || window.EXAMES || {}, EX_ORIGENS = window.EXAMES_DISTRIBUIDOS_ORIGENS || {}, EX_POR_ORIGEM = window.EXAMES_POR_ORIGEM || {}, EX_POR_ORIGEM_LEGADO = window.EXAMES_POR_ORIGEM_LEGADO || {};
  var app = document.getElementById("app");
  var estado = null, timer = null;
  var firebaseApp = null, firebaseAuth = null, firestoreDb = null;
  var authUser = null, authReady = false, authAvailable = false;
  var subscriptionData = null, subscriptionReady = false, subscriptionRequestId = 0;
  var authMode = "login", authFeedback = "", authRedirectDiagnostic = "";
  var adminMode = false;
  var adminPeriod = "30d", adminPeriodFrom = "", adminPeriodTo = "", adminModule = "overview", adminRequest = 0;
  var adminEpaySyncNotice = "";
  var adminEpayFilters = { search:"", status:"" }, adminEpayCursor = null, adminEpayCursorStack = [];
  var adminAdcashPeriod="7d", adminAdcashFrom="", adminAdcashTo="", adminAdcashGroupBy="date,zone", adminAdcashOffset=0;
  var adminBalanceVisible = false;
  var adminListCursor = null, adminListCursorStack = [], adminListFilters = { search:"", status:"", plan:"", from:"", to:"" }, adminListToken = null;

  // DADOS-086: classificar perguntas sem imagem em quadro identificador ou imagem a produzir.
  // A classificação não altera enunciados, alternativas, respostas, explicações nem a ordem dos exames.
  (function classificarApresentacaoPerguntas() {
    var colecoes = [EX_ORIG, EX, EX_POR_ORIGEM], vistas = [];
    var precisaImagem = /(?:\bobserve\s+(?:o|a|esta|este)?\s*(?:sinal|imagem|figura|fotografia|marca)|\bna imagem\b|\bda imagem\b|\bapresentad[oa]s? na imagem\b|\bmostrad[oa]s? na imagem\b|\bmarca(?:s)? rodovi[aá]ria(?:s)?\b|\bfaixa(?:s)? pintada(?:s)?\b|\bpintad[oa]s? no pavimento\b|\bescrit[oa]s? no pavimento\b|\bsinaliza[cç][aã]o horizontal\b|\bsetas mostram\b|\besquema de vias\b|\bfigura apresentada\b)/i;
    var institucional = /\b(?:INATRO|contraven[cç][aã]o|multa|san[cç][aã]o|documento|matr[ií]cula|carta de condu[cç][aã]o|registo|cadastro|autoridade|compet[eê]ncia|legal|c[oó]digo|regulamento|inspec[cç][aã]o|seguro|categoria|defini[cç][aã]o|classifica[cç][aã]o|fiscaliza[cç][aã]o|t[ií]tulo de condu[cç][aã]o)\b/i;
    function processar(q) {
      if (!q || typeof q !== "object" || vistas.indexOf(q) !== -1) return;
      vistas.push(q);
      if (q.imagem && q.imagem.src) return;
      if (q.imagem) return;
      var texto = String(q.enunciado || "") + " " + String(q.tema || "");
      if (precisaImagem.test(texto)) {
        q.imagemGerar = true;
        delete q.quadro;
        return;
      }
      q.quadro = institucional.test(texto) ? "INATRO" : "ESTRADA-JB";
      delete q.imagemGerar;
    }
    colecoes.forEach(function (colecao) {
      Object.keys(colecao || {}).forEach(function (chave) {
        var valor = colecao[chave];
        if (Array.isArray(valor)) valor.forEach(processar);
        else processar(valor);
      });
    });
  })();

  function iniciarAuth() {
    // Mostrar sempre a entrada, mesmo enquanto o Firebase inicia ou se a ligação falhar.
    // O botão não deve depender do sucesso de setPersistence/onAuthStateChanged.
    renderConta();
    var diagnosticoPendente = lerDiagnosticoRedirect();
    if (diagnosticoPendente && diagnosticoPendente.etapa === "redirect_iniciado") {
      guardarDiagnosticoRedirect("aplicacao_reaberta_sem_confirmacao_do_retorno");
    }
    var config = A.firebase;
    if (!window.firebase || !config || !config.apiKey || !config.authDomain || !config.projectId || !config.appId) {
      authReady = true; authAvailable = false; authFeedback = "A configuração do Firebase está incompleta.";  return Promise.resolve();
    }
    try {
      firebaseApp = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(config);
      firebaseAuth = window.firebase.auth(); firestoreDb = window.firebase.firestore(); firebaseAuth.languageCode = "pt"; authAvailable = true;
      return firebaseAuth.setPersistence(window.firebase.auth.Auth.Persistence.LOCAL).then(function () {
        // Recuperar o resultado OAuth antes de activar o observador e a navegação inicial.
        var resultadoRedirect;
        try { resultadoRedirect = firebaseAuth.getRedirectResult(); } catch (erroRedirect) { resultadoRedirect = Promise.reject(erroRedirect); }
        return Promise.resolve(resultadoRedirect).then(function (resultado) {
          if (resultado && resultado.user) guardarDiagnosticoRedirect("resultado_google_recuperado");
          return resultado;
        }).catch(function (error) {
          guardarDiagnosticoRedirect("erro_ao_recuperar_resultado", error);
          authFeedback = mensagemAuth(error, "Não foi possível concluir o acesso com Google."); authRedirectDiagnostic = detalheTecnicoAuth(error);
          console.error("Falha ao recuperar o redireccionamento Google:", error); return null;
        }).then(function () { return new Promise(function (resolve) {
          var initialised = false;
          firebaseAuth.onAuthStateChanged(function (user) {
            var uidAnterior = authUser && authUser.uid;
            if (!user || (uidAnterior && uidAnterior !== user.uid)) authDisplayName = "";
            if (uidAnterior && (!user || uidAnterior !== user.uid)) { estado = null; pararRelogio(); app.innerHTML = "<p>A carregar...</p>"; }
            authUser = user || null;
            if (authUser) { guardarDiagnosticoRedirect("sessao_firebase_confirmada"); migrarCacheLegadoParaConta(authUser); }
            authReady = true; renderConta();
            if (authUser) {
              var uidActual = authUser.uid;
              sincronizarPerfil(authUser).catch(function (error) { console.warn("Perfil Firebase ainda não sincronizado:", error && error.code); });
              puxarSincronizacao();
              // GER-035: não bloquear o catálogo à espera da leitura Firestore.
              // A rota do exame continua protegida por subscriptionReady.
              var pedidoSubscricao = carregarSubscricao(authUser);
              rota();
              pedidoSubscricao.then(function () {
                if (!authUser || authUser.uid !== uidActual) return;
                var retomou = retomarExamePendente();
                if (!retomou && location.hash === "#/entrar") { location.hash = "#/exames"; if (location.hash === "#/exames") rota(); }
                else if (!retomou) rota();
              });
            } else { subscriptionData = null; subscriptionReady = true;  if (authFeedback && location.hash === "#/entrar") telaAutenticacao(); }
            if (!initialised) { initialised = true; resolve(); }
          }, function (error) {
            authReady = true; authAvailable = false; authFeedback = mensagemAuth(error, "Não foi possível verificar a sessão Firebase.");
            authRedirectDiagnostic = detalheTecnicoAuth(error);  console.error("Falha no observador de autenticação Firebase:", error);
            if (location.hash === "#/entrar") telaAutenticacao(); if (!initialised) { initialised = true; resolve(); }
          });
        }); });
      }).catch(function (error) {
        authReady = true; authAvailable = false; authFeedback = mensagemAuth(error, "Não foi possível iniciar o Firebase Authentication.");
        authRedirectDiagnostic = detalheTecnicoAuth(error);  renderConta(); if (location.hash === "#/entrar") telaAutenticacao(); console.error("Falha ao preparar Firebase Authentication:", error); return Promise.resolve();
      });
    } catch (error) {
      authReady = true; authAvailable = false; authFeedback = mensagemAuth(error, "Não foi possível iniciar o Firebase Authentication.");
      authRedirectDiagnostic = detalheTecnicoAuth(error);  renderConta(); if (location.hash === "#/entrar") telaAutenticacao(); console.error("Falha ao inicializar Firebase Authentication:", error); return Promise.resolve();
    }
  }
  function sincronizarPerfil(user, telefone) {
    if (!firestoreDb || !user || !user.uid) return Promise.resolve();
    var perfil = {
      uid: user.uid,
      updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    };
    if (user.email) perfil.email = user.email;
    if (telefone) perfil.phone = telefone;
    if (user.displayName) perfil.displayName = user.displayName;
    if (user.photoURL) perfil.photoURL = user.photoURL;
    var ref = firestoreDb.collection("users").doc(user.uid);
    var claims = telefone ? Promise.resolve() :
      (typeof user.getIdTokenResult === "function" ?
        user.getIdTokenResult().then(function (resultado) {
          if (resultado.claims && resultado.claims.phoneAuth === true &&
              typeof resultado.claims.phone === "string") perfil.phone = resultado.claims.phone;
        }) : Promise.resolve());
    return claims.then(function () {
      return ref.get().then(function (snap) {
        var existente = snap.exists ? snap.data() : {};
        if (!perfil.displayName && existente.displayName) {
          authDisplayName = existente.displayName;
        } else if (perfil.displayName) {
          authDisplayName = perfil.displayName;
        }
        if (!snap.exists) perfil.createdAt = window.firebase.firestore.FieldValue.serverTimestamp();
        return ref.set(perfil, { merge: true }).then(function () {
          renderConta();
          return perfil;
        });
      });
    });
  }

  function carregarSubscricao(user) {
    // Cada leitura recebe uma geração. Uma resposta antiga nunca pode desbloquear
    // a interface enquanto a conta actual ainda está a validar a sua subscrição.
    var pedido = ++subscriptionRequestId;
    subscriptionData = null;
    subscriptionReady = false;
    
    if (!firestoreDb || !user || !user.uid) {
      subscriptionReady = true;
      
      return Promise.resolve(null);
    }
    var uidPedido = user.uid;
    return firestoreDb.collection("subscriptions").doc(uidPedido).get().then(function (snap) {
      if (pedido !== subscriptionRequestId || !authUser || authUser.uid !== uidPedido) return subscriptionData;
      subscriptionData = snap.exists ? snap.data() : null;
      subscriptionReady = true;
      
      return subscriptionData;
    }).catch(function (error) {
      if (pedido !== subscriptionRequestId || !authUser || authUser.uid !== uidPedido) return subscriptionData;
      subscriptionData = null;
      subscriptionReady = true;
      // Fallback: uma falha na leitura da assinatura não deve esconder todos os espaços publicitários.
      // O acesso aos exames continua protegido pela validação própria da subscrição.
      
      console.warn("Não foi possível carregar a assinatura; assinatura:", error && error.code);
      return null;
    });
  }

  function mensagemAuth(error, fallback) {
    var code = error && error.code ? error.code : "";
    var mensagens = {
      "auth/email-already-in-use": "Este email já está associado a uma conta.",
      "auth/invalid-email": "O endereço de email não é válido.",
      "auth/weak-password": "A palavra-passe deve ter pelo menos 8 caracteres.",
      "auth/user-not-found": "Não existe uma conta com este email.",
      "auth/wrong-password": "A palavra-passe está incorrecta.",
      "auth/invalid-credential": "Email ou palavra-passe incorrectos.",
      "auth/too-many-requests": "Demasiadas tentativas. Aguarda um pouco e tenta novamente.",
      "auth/popup-closed-by-user": "A janela de autenticação foi fechada antes de concluir.",
      "auth/popup-blocked": "O navegador bloqueou a janela de autenticação. Tenta novamente.",
      "auth/unauthorized-domain": "O Google Login ainda não está activo neste endereço (" + window.location.hostname + "). Entra com o teu email ou número de telefone. O endereço precisa de ser autorizado uma única vez nas definições do Firebase Authentication.",
      "auth/network-request-failed": "Falha de ligação. Verifica a Internet e tenta novamente."
    };
    return mensagens[code] || (error && error.message) || fallback;
  }
  function detalheTecnicoAuth(error) {
    var codigo = error && error.code ? String(error.code) : "sem-código";
    var mensagem = error && error.message ? String(error.message) : "Sem mensagem técnica adicional.";
    return "Diagnóstico técnico: " + codigo + " — " + mensagem;
  }
  var AUTH_REDIRECT_DIAG_KEY = "estrada.oauth.redirect-diagnostic.v1";
  function guardarDiagnosticoRedirect(etapa, error) {
    try {
      var registo = { etapa: etapa, instante: new Date().toISOString(), codigo: error && error.code ? String(error.code) : "", mensagem: error && error.message ? String(error.message).slice(0, 240) : "" };
      localStorage.setItem(AUTH_REDIRECT_DIAG_KEY, JSON.stringify(registo));
    } catch (e) {}
  }
  function lerDiagnosticoRedirect() {
    try { var valor = localStorage.getItem(AUTH_REDIRECT_DIAG_KEY); return valor ? JSON.parse(valor) : null; } catch (e) { return null; }
  }
  function textoDiagnosticoRedirect(registo) {
    if (!registo) return "";
    // Estados de sucesso não são erros: não os mostrar ao utilizador.
    if (/^(sessao_firebase_confirmada|resultado_google_recuperado|gsi_credencial_recebida)$/.test(registo.etapa)) return "";
    var detalhe = registo.codigo ? " (" + registo.codigo + ")" : "";
    var mensagem = registo.mensagem ? " — " + registo.mensagem : "";
    return "Estado técnico do último acesso Google: " + registo.etapa + detalhe + mensagem;
  }
  var authDisplayName = "";
  function renderConta() {
    var el = document.getElementById("conta-utilizador");
    if (!el) return;
    var nome = authUser ? (authUser.displayName || authDisplayName || "Conta") : "";
    el.innerHTML = authUser ?
      "<span class='conta-email'>" + esc(nome) +
      "</span><button class='conta-sair' type='button' data-action='auth-logout'>Sair</button>" :
      "<a class='conta-entrar' href='#/entrar'>Entrar</a>";
  }

  function retomarExamePendente() {
    var n = null;
    try {
      n = Number(localStorage.getItem("estrada.exame.pendente"));
      if (n > 0) localStorage.removeItem("estrada.exame.pendente");
      else n = null;
    } catch (e) {}
    if (!n) return false;
    var destino = "#/exame/" + n;
    var hashAnterior = location.hash;
    location.hash = destino;
    if (hashAnterior === destino) rota();
    return true;
  }

  function telaAutenticacao() {
    if (!authAvailable) {
      app.innerHTML = "<h1>Entrar</h1><div class='card aviso'>O serviço Firebase ainda não está disponível. Verifica a configuração e os domínios autorizados.</div><p><a class='btn sec' href='#/exames'>Voltar aos exames</a></p>";
      return;
    }
    var registo = authMode === "registo";
    var camposNome = registo ?
      "<label for='auth-first-name'>Primeiro nome</label><input id='auth-first-name' name='firstName' type='text' autocomplete='given-name' maxlength='50' required>" +
      "<label for='auth-last-name'>Sobrenome ou apelido</label><input id='auth-last-name' name='lastName' type='text' autocomplete='family-name' maxlength='60'>" : "";
    var campoIdentificador =
      "<label for='auth-identifier'>Email ou número de telefone</label>" +
      "<input id='auth-identifier' name='identifier' type='text' autocomplete='username' placeholder='Email ou número de telefone' required maxlength='254' autocapitalize='none' spellcheck='false'>";
    if (adminMode) { authMode = "login"; registo = false; }
    app.innerHTML = "<section class='auth-card card " + (adminMode ? "admin-auth-card" : "") + "' aria-labelledby='auth-titulo'>" +
      "<h1 id='auth-titulo'>" + (adminMode ? "Acesso administrativo" : (registo ? "Criar conta" : "Entrar na tua conta")) + "</h1>" +
      "<p>" + (adminMode ? "Introduz o Gmail ou número de telefone e a palavra-passe da conta autorizada. Também podes continuar com Google." : (registo ? "Regista-te para começares a realizar exames. Podes usar o teu email ou número de telefone." :
        "Inicia sessão com o teu email ou número de telefone para continuares.")) + "</p>" +
      "<form id='auth-form'>" + camposNome + campoIdentificador +
      "<label for='auth-password'>Palavra-passe</label><input id='auth-password' name='password' type='password' autocomplete='" + (registo ? "new-password" : "current-password") + "' minlength='8' maxlength='128' required>" +
      (registo ? "<label for='auth-confirm-password'>Confirmar palavra-passe</label><input id='auth-confirm-password' name='confirmPassword' type='password' autocomplete='new-password' minlength='8' maxlength='128' required>" : "") +
      "<button class='btn auth-submit' type='submit'>" + (registo ? "Criar conta" : "Entrar") + "</button></form>" +
      (authFeedback ? "<p class='auth-feedback' role='status'>" + esc(authFeedback) + "</p>" : "") +
      (authRedirectDiagnostic ? "<p class='auth-feedback auth-diagnostic' role='status'>" + esc(authRedirectDiagnostic) + "</p>" : "") +
      (textoDiagnosticoRedirect(lerDiagnosticoRedirect()) ? "<p class='auth-feedback auth-diagnostic' role='status'>" + esc(textoDiagnosticoRedirect(lerDiagnosticoRedirect())) + "</p>" : "") +
      (!registo && !adminMode ? "<p><button class='link-button' type='button' data-action='auth-reset'>Esqueci-me da palavra-passe</button></p>" : "") +
      (!adminMode ? "<p class='auth-alternar'>" + (registo ? "Já tens conta?" : "Ainda não tens conta?") +
      " <button class='link-button' type='button' data-action='auth-mode'>" + (registo ? "Entrar" : "Criar conta") + "</button></p>" : "") +
      (A.googleOAuthEnabled && A.googleWebClientId ? "<div id='google-gsi-botao' class='auth-google-gsi'></div>" : "") +
      (A.googleOAuthEnabled ? "<button class='btn sec auth-google' type='button' data-action='auth-google'><svg class='auth-google-icon' viewBox='0 0 24 24' aria-hidden='true' focusable='false'><path fill='#4285F4' d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'/><path fill='#34A853' d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23z'/><path fill='#FBBC05' d='M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.15a11 11 0 0 0 0 9.88l3.69-2.84z'/><path fill='#EA4335' d='M12 4.37c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0a11 11 0 0 0-9.85 7.06l3.69 2.84C6.71 7.3 9.14 4.37 12 4.37z'/></svg><span>Continuar com Google</span></button>" : "") +
      (adminMode ? "<p class='admin-login-note'>Apenas a conta do proprietário tem autorização para abrir o painel.</p><p><a href='#/entrar' data-action='admin-normal'>Voltar ao início de sessão normal</a></p>" :
      "<p><a href='#/exames' data-action='auth-cancel'>Voltar ao catálogo</a></p><button class='admin-entry' type='button' data-action='admin-entry'>ADM; JJB</button>") + "</section>";
    prepararBotaoGoogleGsi();
  }
  // Botão oficial "Sign in with Google" (Google Identity Services): abre dentro da própria página,
  // sem popup nem redireccionamento, e dá um token que o Firebase aceita (signInWithCredential).
  var gsiInicializado = false;
  function aoReceberCredencialGoogle(resposta) {
    if (!resposta || !resposta.credential || !firebaseAuth) return;
    guardarDiagnosticoRedirect("gsi_credencial_recebida");
    authFeedback = "A iniciar a autenticação com Google..."; authRedirectDiagnostic = "";
    var credencial = window.firebase.auth.GoogleAuthProvider.credential(resposta.credential);
    firebaseAuth.signInWithCredential(credencial).then(function (resultado) {
      concluirAutenticacao(resultado.user);
    }).catch(function (error) {
      guardarDiagnosticoRedirect("gsi_erro_firebase", error);
      authFeedback = mensagemAuth(error, "Não foi possível concluir o acesso com Google.");
      authRedirectDiagnostic = detalheTecnicoAuth(error); console.error("Falha no login Google (GIS):", error); telaAutenticacao();
    });
  }
  function prepararBotaoGoogleGsi(tentativa) {
    var alvo = document.getElementById("google-gsi-botao");
    if (!alvo || !A.googleWebClientId) return;
    var gsi = window.google && window.google.accounts && window.google.accounts.id;
    if (!gsi) {
      // O script do Google carrega em segundo plano; tenta durante alguns segundos e, se falhar, fica o botão antigo.
      if ((tentativa || 0) < 20) setTimeout(function () { prepararBotaoGoogleGsi((tentativa || 0) + 1); }, 400);
      return;
    }
    try {
      if (!gsiInicializado) {
        gsi.initialize({ client_id: A.googleWebClientId, callback: aoReceberCredencialGoogle, ux_mode: "popup", auto_select: false, use_fedcm_for_button: true });
        gsiInicializado = true;
      }
      var largura = Math.max(200, Math.min(400, (alvo.parentElement && alvo.parentElement.clientWidth) || 320));
      gsi.renderButton(alvo, { type: "standard", theme: "outline", size: "large", text: "continue_with", shape: "rectangular", logo_alignment: "left", width: largura, locale: "pt-PT" });
      var antigo = document.querySelector(".auth-google");
      if (antigo) antigo.style.display = "none";
    } catch (erro) {
      guardarDiagnosticoRedirect("gsi_erro_inicio", erro); console.error("Falha ao preparar o botão Google (GIS):", erro);
    }
  }
  function concluirAutenticacao(user) {
    authUser = user || authUser;
    authDisplayName = authUser && authUser.displayName ? authUser.displayName : "";
    authFeedback = "";
    renderConta();
  }

  function normalizarTelefoneCliente(valor) {
    var telefone = String(valor || "").trim().replace(/[\s().-]/g, "");
    if (/^00258\d{9}$/.test(telefone)) telefone = "+258" + telefone.slice(5);
    if (/^258\d{9}$/.test(telefone)) telefone = "+" + telefone;
    if (/^\d{9}$/.test(telefone)) telefone = "+258" + telefone;
    // Vodacom: 84/85. Movitel: 86/87/88. Sempre 9 algarismos nacionais.
    return /^\+258(?:84|85|86|87|88)\d{7}$/.test(telefone) ? telefone : "";
  }
  function autenticarComTelefone(telefone, password, confirmar, nomeProprio, apelido) {
    fetch(apiUrl("/api/auth/phone"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({
        action: authMode === "registo" ? "register" : "login",
        phone: telefone,
        password: password,
        confirmPassword: confirmar,
        firstName: authMode === "registo" ? nomeProprio : undefined,
        lastName: authMode === "registo" ? apelido : undefined
      })
    }).then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok) throw new Error(data && data.error ? data.error : "Não foi possível autenticar.");
        return data;
      });
    }).then(function (data) {
      return firebaseAuth.signInWithCustomToken(data.token).then(function (credential) {
        var displayName = String(data.displayName || [data.firstName, data.lastName].filter(Boolean).join(" ")).trim();
        var actualizarNome = displayName && typeof credential.user.updateProfile === "function" ?
          credential.user.updateProfile({ displayName: displayName }) : Promise.resolve();
        return actualizarNome.then(function () {
          return sincronizarPerfil(credential.user, data.phone);
        }).then(function () {
          concluirAutenticacao(credential.user);
        });
      });
    }).catch(function (error) {
      authFeedback = error && error.message ? error.message : "Não foi possível concluir o acesso por telefone.";
      telaAutenticacao();
    });
  }
  function terminarAutenticacao(event) {
    var form = event.target;
    if (!form || form.id !== "auth-form") return;
    event.preventDefault();
    if (!authAvailable || !firebaseAuth) {
      authFeedback = "Serviço Firebase indisponível.";
      return telaAutenticacao();
    }
    var passwordEl = form.querySelector("#auth-password");
    var password = passwordEl ? passwordEl.value : "";
    var confirmarEl = form.querySelector("#auth-confirm-password");
    var confirmar = confirmarEl ? confirmarEl.value : "";
    var primeiroNomeEl = form.querySelector("#auth-first-name");
    var apelidoEl = form.querySelector("#auth-last-name");
    var nomeProprio = primeiroNomeEl ? primeiroNomeEl.value.trim().replace(/\s+/g, " ") : "";
    var apelido = apelidoEl ? apelidoEl.value.trim().replace(/\s+/g, " ") : "";
    if (authMode === "registo" && (!nomeProprio || nomeProprio.length > 50 || apelido.length > 60)) {
      authFeedback = "Indica o primeiro nome (até 50 caracteres) e, se quiseres, um sobrenome ou apelido (até 60 caracteres).";
      return telaAutenticacao();
    }
    if (password.length < 8 || password.length > 128) {
      authFeedback = "A palavra-passe deve ter entre 8 e 128 caracteres.";
      return telaAutenticacao();
    }
    if (authMode === "registo" && password !== confirmar) {
      authFeedback = "As palavras-passe não coincidem.";
      return telaAutenticacao();
    }
    var identificadorEl = form.querySelector("#auth-identifier");
    var identificador = identificadorEl ? identificadorEl.value.trim() : "";
    var emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identificador);
    var telefone = normalizarTelefoneCliente(identificador);
    if (emailValido) {
      // O Firebase Authentication valida o endereço de email.
    } else if (telefone) {
      authFeedback = "A processar...";
      telaAutenticacao();
      autenticarComTelefone(telefone, password, confirmar, nomeProprio, apelido);
      return;
    } else {
      authFeedback = "Indica um email válido ou um número de telefone válido (por exemplo, 84 123 4567 ou +258 84 123 4567).";
      return telaAutenticacao();
    }
    var email = identificador;
    authFeedback = "A processar...";
    telaAutenticacao();
    if (authMode === "registo") {
      fetch(apiUrl("/api/auth/email-check"), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email })
      }).then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok || !data.valid) throw new Error(data.error || "Não foi possível validar o domínio do email.");
        });
      }).then(function () {
        return firebaseAuth.createUserWithEmailAndPassword(email, password);
      }).then(function (credential) {
        var displayName = [nomeProprio, apelido].filter(Boolean).join(" ");
        return credential.user.updateProfile({ displayName: displayName }).then(function () {
          authFeedback = "Conta criada com sucesso. Já podes utilizar o ESTRADA-JB.";
          concluirAutenticacao(credential.user);
        });
      }).catch(function (error) {
        authFeedback = error && !error.code && error.message ? error.message : mensagemAuth(error, "Não foi possível criar a conta.");
        telaAutenticacao();
      });
      return;
    }
    firebaseAuth.signInWithEmailAndPassword(email, password).then(function (credential) {
      concluirAutenticacao(credential.user);
    }).catch(function (error) {
      authFeedback = mensagemAuth(error, "Não foi possível iniciar sessão.");
      telaAutenticacao();
    });
  }
  function recuperarPalavraPasse() {
    var identificadorEl = document.getElementById("auth-identifier");
    var email = identificadorEl ? identificadorEl.value.trim() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      authFeedback = "Para recuperar a palavra-passe, escreve primeiro o endereço de email no campo acima.";
      telaAutenticacao();
      return;
    }
    // O handler padrão do Firebase evita depender da autorização de cada
    // hostname temporário de Preview para links de recuperação.
    firebaseAuth.sendPasswordResetEmail(email).then(function () {
      authFeedback = "Se existir uma conta para este endereço, receberás uma mensagem com as instruções para redefinir a palavra-passe.";
      telaAutenticacao();
    }).catch(function (error) {
      authFeedback = mensagemAuth(error, "Não foi possível enviar a mensagem de recuperação.");
      telaAutenticacao();
    });
  }
  function entrarComGoogle() {
    if (!authAvailable || !firebaseAuth || A.googleOAuthEnabled !== true) return;
    var provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    authFeedback = "A iniciar a autenticação com Google..."; authRedirectDiagnostic = "";
    firebaseAuth.signInWithPopup(provider).then(function (resultado) { concluirAutenticacao(resultado.user); }).catch(function (error) {
      if (error && error.code === "auth/popup-blocked") {
        firebaseAuth.signInWithRedirect(provider).catch(function (redirectError) {
          authFeedback = mensagemAuth(redirectError, "Não foi possível iniciar o acesso com Google.");
          authRedirectDiagnostic = detalheTecnicoAuth(redirectError); console.error("Falha no redireccionamento Google alternativo:", redirectError); telaAutenticacao();
        });
        return;
      }
      authFeedback = mensagemAuth(error, "Não foi possível iniciar o acesso com Google.");
      authRedirectDiagnostic = detalheTecnicoAuth(error); console.error("Falha no popup Google:", error); telaAutenticacao();
    });
  }
  function sairDaConta() {
    try { localStorage.removeItem("estrada.exame.pendente"); } catch (e) {}
    if (!firebaseAuth) return;
    firebaseAuth.signOut().then(function () {
      authUser = null;
      authDisplayName = "";
      estado = null;
      pararRelogio();
      renderConta();
      location.hash = "#/";
      rota();
    }).catch(function () {
      authFeedback = "Não foi possível terminar a sessão. Tenta novamente.";
    });
  }

  document.getElementById("nome").textContent = A.nome || "ESTRADA-JB";
  document.title = (A.nome || "ESTRADA-JB") + " — " + (A.slogan || "Exames de condução");

  var botaoMenu = document.getElementById("menu-toggle");
  var navegacao = document.getElementById("navegacao");
  function fecharMenu() {
    if (!botaoMenu || !navegacao) return;
    navegacao.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
  }
  if (botaoMenu && navegacao) {
    botaoMenu.addEventListener("click", function () {
      var aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      if (aberto) {
        fecharMenu();
      } else {
        navegacao.classList.add("aberto");
        botaoMenu.setAttribute("aria-expanded", "true");
        botaoMenu.setAttribute("aria-label", "Fechar menu");
      }
    });
    navegacao.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest("a") : null;
      if (link) fecharMenu();
    });
  }

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }
  function nota(n) { return (Math.round(n * 10) / 10).toFixed(1).replace(".", ","); }
  function chaveCacheConta(uid, recurso) {
    return "estrada.conta." + encodeURIComponent(String(uid || "anonimo")) + "." + recurso;
  }
  function chaveHistoricoConta() {
    return chaveCacheConta(authUser && authUser.uid, "hist");
  }
  function chaveUltimoResultadoConta() {
    return chaveCacheConta(authUser && authUser.uid, "ultima");
  }
  // Os registos antigos não tinham UID. Na primeira sessão autenticada após esta
  // actualização, são atribuídos uma única vez à conta que os encontra e removidos
  // das chaves globais, evitando que outra conta no mesmo navegador os leia.
  function migrarCacheLegadoParaConta(user) {
    if (!user || !user.uid) return;
    var uid = String(user.uid);
    var marcador = chaveCacheConta(uid, "migracao-legado-v1");
    try {
      if (localStorage.getItem(marcador) === "1") return;

      var historicoAntigo = localStorage.getItem("hist");
      var destinoHistorico = chaveCacheConta(uid, "hist");
      if (historicoAntigo !== null) {
        if (localStorage.getItem(destinoHistorico) === null) {
          localStorage.setItem(destinoHistorico, historicoAntigo);
        }
        localStorage.removeItem("hist");
      }

      var prefixoLegado = "estrada.exame.em-curso.";
      var chavesLegadas = [];
      for (var i = 0; i < localStorage.length; i++) {
        var chave = localStorage.key(i);
        if (chave === "estrada.exame.em-curso" ||
            /^estrada\.exame\.em-curso\.\d+$/.test(chave || "")) {
          chavesLegadas.push(chave);
        }
      }
      chavesLegadas.forEach(function (chave) {
        var numero;
        if (chave === "estrada.exame.em-curso") {
          try {
            var estadoAntigo = JSON.parse(localStorage.getItem(chave) || "null");
            numero = Number(estadoAntigo && estadoAntigo.n);
          } catch (e) { return; }
        } else {
          numero = Number(chave.slice(prefixoLegado.length));
        }
        if (!Number.isInteger(numero) || numero < 1 || numero > 51) return;
        var destino = chaveCacheConta(uid, "exame.em-curso." + numero);
        var valor = localStorage.getItem(chave);
        if (valor !== null) {
          if (localStorage.getItem(destino) === null) localStorage.setItem(destino, valor);
          localStorage.removeItem(chave);
        }
      });

      var resultadoAntigo = sessionStorage.getItem("ultima");
      var destinoResultado = chaveUltimoResultadoContaPara(uid);
      if (resultadoAntigo !== null) {
        if (sessionStorage.getItem(destinoResultado) === null) {
          sessionStorage.setItem(destinoResultado, resultadoAntigo);
        }
        sessionStorage.removeItem("ultima");
      }
      localStorage.setItem(marcador, "1");
    } catch (e) {
      // Se o armazenamento estiver indisponível, tenta novamente no próximo login.
      console.warn("Não foi possível migrar a cache individual:", e);
    }
  }
  function chaveUltimoResultadoContaPara(uid) {
    return chaveCacheConta(uid, "ultima");
  }
  function historico() {
    if (!authUser) return [];
    try { return JSON.parse(localStorage.getItem(chaveHistoricoConta()) || "[]"); }
    catch (e) { return []; }
  }
  function guardar(t) {
    if (!authUser) return;
    try {
      var h = historico();
      if (!t.id) t.id = novoIdSync();
      if (!t.at) t.at = Date.now();
      h.unshift(t);
      localStorage.setItem(chaveHistoricoConta(), JSON.stringify(h.slice(0, 20)));
    } catch (e) {}
  }
  function dataAssinaturaMs(valor) {
    if (valor && typeof valor.toMillis === "function") return valor.toMillis();
    if (valor instanceof Date) return valor.getTime();
    if (typeof valor === "number") return valor;
    var convertido = Date.parse(valor);
    return Number.isFinite(convertido) ? convertido : NaN;
  }
  function limiteDoPlano(assinatura) {
    if (!assinatura) return 0;
    var limites = {
      weekly_basic: 25,
      monthly_basic: 25,
      weekly_full: 51,
      monthly_full: 51
    };
    var limite = limites[assinatura.planCode] || 0;
    var quantidade = Number(assinatura.exams);
    // Assinaturas completas anteriores ao Exame 51 guardam 50.
    var quantidadeValida = limite === 51 ? (quantidade === 50 || quantidade === 51) : quantidade === limite;
    return limite && quantidadeValida ? limite : 0;
  }
  function temAcesso(n) {
    // O catálogo e os planos completos incluem os 51 exames.
    if (!Number.isInteger(n) || n < 1 || n > 51) return false;
    if (n <= Number(A.gratuitos || 0)) return true;
    if (!subscriptionReady || !authUser || !subscriptionData ||
        subscriptionData.uid !== authUser.uid || subscriptionData.status !== "active") return false;
    var limite = limiteDoPlano(subscriptionData);
    if (!limite || n > limite) return false;
    var agora = Date.now();
    var inicioMs = dataAssinaturaMs(subscriptionData.startsAt);
    var fimMs = dataAssinaturaMs(subscriptionData.endsAt);
    var carenciaMs = dataAssinaturaMs(subscriptionData.graceUntil);
    if (!Number.isFinite(inicioMs) || !Number.isFinite(fimMs) || inicioMs > agora) return false;
    var acessoAte = Number.isFinite(carenciaMs) ? Math.max(fimMs, carenciaMs) : fimMs;
    return acessoAte > agora;
  }
function pararRelogio() {
    if (timer !== null) { clearInterval(timer); timer = null; }
  }
  // Guarda apenas o estado necessário para retomar a tentativa no mesmo navegador.
  // O prazo absoluto impede que uma actualização da página reinicie os 60 minutos.
  // Cada exame tem uma chave própria: uma tentativa nunca bloqueia outro exame.
  function chaveEstadoExame(n) {
    return chaveCacheConta(authUser && authUser.uid, "exame.em-curso." + Number(n));
  }
  function guardarEstadoExame() {
    if (!estado || estado.res) return;
    try {
      localStorage.setItem(chaveEstadoExame(estado.n), JSON.stringify({
        versao:Array.isArray(estado.origens) ? 4 : 2, versaoDistribuicao:Number(estado.versaoDistribuicao || 1),
        n:estado.n, ordem:estado.ordem.slice(), origens:Array.isArray(estado.origens) ? estado.origens.slice() : null,
        i:estado.i, fim:estado.fim, resp:estado.resp, atualizado:Date.now()
      }));
      agendarEnvioProgresso(estado.n);
    } catch (e) {
      // A tentativa continua a funcionar mesmo se o navegador bloquear o armazenamento.
    }
  }
  function limparEstadoExame(n) {
    try { localStorage.removeItem(chaveEstadoExame(n)); } catch (e) {}
  }

  // ===== Sincronização multi-dispositivo (GER-037) =====
  // O exame guardado neste dispositivo continua a ser a fonte imediata: a rede nunca bloqueia o exame.
  // O servidor guarda por conta; em conflito ganha o registo mais recente.
  var sincTimers = {}, sincEmCurso = false, sincUltimaLeitura = 0;
  function novoIdSync() {
    var id = "";
    try {
      var b = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(b);
      for (var i = 0; i < b.length; i++) id += ("0" + b[i].toString(16)).slice(-2);
    } catch (e) { id = String(Date.now()) + Math.random().toString(16).slice(2); }
    return id.slice(0, 32);
  }
  function chamarSincronizacao(metodo, corpo) {
    var utilizador = authUser;
    if (!utilizador || typeof utilizador.getIdToken !== "function" || typeof fetch !== "function") return Promise.resolve(null);
    var uid = utilizador.uid;
    return utilizador.getIdToken().then(function (token) {
      if (!authUser || authUser.uid !== uid) return null;
      var opcoes = { method:metodo, headers:{ "Authorization":"Bearer " + token }, cache:"no-store" };
      if (corpo) { opcoes.headers["Content-Type"] = "application/json"; opcoes.body = JSON.stringify(corpo); }
      return fetch("/api/sync/state", opcoes).then(function (r) {
        return r.json().then(function (dados) { return { status:r.status, dados:dados, uid:uid }; });
      });
    }).catch(function () { return null; });
  }
  function lerEstadoLocalBruto(n) {
    try { return JSON.parse(localStorage.getItem(chaveEstadoExame(n)) || "null"); } catch (e) { return null; }
  }
  function estadoParaServidor(salvo) {
    return { versao:salvo.versao, versaoDistribuicao:Number(salvo.versaoDistribuicao || 1), ordem:salvo.ordem,
      origens:Array.isArray(salvo.origens) ? salvo.origens : null, i:salvo.i, fim:salvo.fim, resp:salvo.resp };
  }
  function enviarProgresso(n) {
    var salvo = lerEstadoLocalBruto(n);
    if (!salvo || !salvo.atualizado || !Array.isArray(salvo.ordem)) return;
    chamarSincronizacao("POST", { type:"progress", n:Number(n), updatedAt:salvo.atualizado, state:estadoParaServidor(salvo) });
  }
  function agendarEnvioProgresso(n) {
    if (sincTimers[n]) clearTimeout(sincTimers[n]);
    sincTimers[n] = setTimeout(function () { sincTimers[n] = null; enviarProgresso(n); }, 1500);
  }
  function enviarResultado(id, at, res, ultimo) {
    if (sincTimers[res.n]) { clearTimeout(sincTimers[res.n]); sincTimers[res.n] = null; }
    chamarSincronizacao("POST", { type:"result", id:id, n:res.n, at:at, result:res,
      last:{ ordem:ultimo.ordem, origens:ultimo.origens, versaoDistribuicao:ultimo.versaoDistribuicao } });
  }
  function aplicarSincronizacao(dados, uid) {
    if (!dados || !authUser || authUser.uid !== uid) return;
    var finished = dados.finished || {}, progresso = dados.progress || {};
    for (var n = 1; n <= 60; n++) {
      var local = lerEstadoLocalBruto(n), localAt = local && Number(local.atualizado) || 0;
      var remoto = progresso[n], emMemoria = estado && !estado.res && Number(estado.n) === n;
      try {
        if (remoto && remoto.state && remoto.updatedAt > localAt && !emMemoria) {
          var novo = JSON.parse(JSON.stringify(remoto.state)); novo.n = n; novo.atualizado = remoto.updatedAt;
          localStorage.setItem(chaveEstadoExame(n), JSON.stringify(novo));
        } else if (!remoto && local && localAt && localAt <= Number(finished[n] || 0) && !emMemoria) {
          limparEstadoExame(n);
        } else if (local && localAt && (!remoto || localAt > remoto.updatedAt) && localAt > Number(finished[n] || 0)) {
          enviarProgresso(n);
        }
      } catch (e) {}
    }
    try {
      var conhecidos = {}, h = historico();
      h.forEach(function (x) { if (x && x.id) conhecidos[x.id] = true; });
      (dados.history || []).forEach(function (x) { if (x && x.id && !conhecidos[x.id]) h.push({ id:x.id, n:x.n, certas:x.certas, total:x.total, nota:x.nota, at:x.at }); });
      h.sort(function (a, b) { return Number(b.at || 0) - Number(a.at || 0); });
      localStorage.setItem(chaveHistoricoConta(), JSON.stringify(h.slice(0, 20)));
      var l = dados.last, atual = JSON.parse(sessionStorage.getItem(chaveUltimoResultadoConta()) || "null");
      if (l && l.res && (!atual || Number(atual.at || 0) < l.at)) {
        sessionStorage.setItem(chaveUltimoResultadoConta(), JSON.stringify({ n:l.n, ordem:l.ordem, origens:l.origens,
          versaoDistribuicao:l.versaoDistribuicao, respostas:l.res.respostas, res:l.res, at:l.at }));
      }
    } catch (e) {}
  }
  function puxarSincronizacao() {
    var agora = Date.now();
    if (!authUser || sincEmCurso || agora - sincUltimaLeitura < 5000) return;
    sincEmCurso = true; sincUltimaLeitura = agora;
    chamarSincronizacao("GET").then(function (r) {
      if (r && r.status === 200) aplicarSincronizacao(r.dados, r.uid);
    }).then(function () { sincEmCurso = false; }, function () { sincEmCurso = false; });
  }
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") puxarSincronizacao();
    });
  }
  function ordemOriginalPerguntas(total) {
    var ordem = [];
    for (var i = 0; i < total; i++) ordem.push(i);
    return ordem;
  }
  function ordemPerguntasValida(ordem, total) {
    if (!Array.isArray(ordem) || ordem.length !== total) return false;
    var vistos = {};
    for (var i = 0; i < ordem.length; i++) {
      var indice = ordem[i];
      if (!Number.isInteger(indice) || indice < 0 || indice >= total || vistos[indice]) return false;
      vistos[indice] = true;
    }
    return true;
  }
  function baralharOrdemPerguntas(total) {
    var ordem = ordemOriginalPerguntas(total);
    for (var i = ordem.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temporario = ordem[i];
      ordem[i] = ordem[j];
      ordem[j] = temporario;
    }
    return ordem;
  }
  function aplicarOrdemPerguntas(perguntas, ordem) {
    return ordem.map(function (indice) { return perguntas[indice]; });
  }
  function perguntasPorOrigens(origens, versaoDistribuicao) {
    if (!Array.isArray(origens)) return null;
    var perguntas = [], versao = Number(versaoDistribuicao || 1);
    for (var i = 0; i < origens.length; i++) {
      var pergunta = versao >= 2 ? EX_POR_ORIGEM[origens[i]] :
        (EX_POR_ORIGEM_LEGADO[origens[i]] || EX_POR_ORIGEM[origens[i]]);
      if (!pergunta) return null;
      perguntas.push(pergunta);
    }
    return perguntas;
  }
  function perguntasOriginaisLegadas(n) {
    var base = EX_ORIG[n];
    if (!Array.isArray(base)) return null;
    return base.map(function (pergunta, i) {
      return EX_POR_ORIGEM_LEGADO[String(n) + ":" + String(i + 1)] || pergunta;
    });
  }
  function lerEstadoExame(n, Q) {
    var bruto;
    try {
      bruto = localStorage.getItem(chaveEstadoExame(n));
    } catch (e) { return null; }
    if (!bruto) return null;
    try {
      var salvo = JSON.parse(bruto);
      if (!salvo || (salvo.versao !== 1 && salvo.versao !== 2 && salvo.versao !== 3 && salvo.versao !== 4) || Number(salvo.n) !== Number(n) ||
          !Number.isInteger(salvo.i) || salvo.i < 0 || salvo.i >= Q.length ||
          !Number.isFinite(salvo.fim) || !salvo.resp || typeof salvo.resp !== "object" ||
          Array.isArray(salvo.resp)) return { invalido:true };
      // Tentativas anteriores à distribuição usam sempre o banco original do mesmo exame.
      var base = perguntasOriginaisLegadas(n), origens = null;
      var versaoDistribuicao = Number(salvo.versaoDistribuicao || 1);
      if (salvo.versao === 3 || salvo.versao === 4) {
        if (!Array.isArray(salvo.origens) || salvo.origens.length !== Q.length) return { invalido:true };
        origens = salvo.origens.slice();
        base = perguntasPorOrigens(origens, versaoDistribuicao);
        if (!base) return { invalido:true };
      }
      if (!Array.isArray(base) || base.length !== Q.length) return { invalido:true };
      var ordem = salvo.versao === 1 ? ordemOriginalPerguntas(base.length) : salvo.ordem;
      if (!ordemPerguntasValida(ordem, base.length)) return { invalido:true };
      var resp = {};
      Object.keys(salvo.resp).forEach(function (k) {
        var indicePergunta = Number(k), alternativa = salvo.resp[k];
        if (!Number.isInteger(indicePergunta) || indicePergunta < 0 || indicePergunta >= base.length ||
            !Number.isInteger(alternativa) || alternativa < 0 || alternativa > 3) {
          throw new Error("Estado de exame inválido");
        }
        resp[indicePergunta] = alternativa;
      });
      return { n:Number(n), Q:aplicarOrdemPerguntas(base, ordem), ordem:ordem.slice(),
        origens:origens, versaoDistribuicao:versaoDistribuicao, i:salvo.i, fim:salvo.fim, resp:resp, res:null };
    } catch (e) {
      return { invalido:true };
    }
  }
  function restaurarUltimo() {
    if (estado !== null) return !!(estado && estado.res);
    try {
      if (!authUser) return false;
      var salvo = JSON.parse(sessionStorage.getItem(chaveUltimoResultadoConta()) || "null");
      if (!salvo || !salvo.res || !Array.isArray(EX_ORIG[salvo.n]) ||
          EX_ORIG[salvo.n].length !== Number(A.perguntasPorExame || 25)) return false;
      var versaoDistribuicao = Number(salvo.versaoDistribuicao || 1);
      var base = Array.isArray(salvo.origens) ? perguntasPorOrigens(salvo.origens, versaoDistribuicao) : perguntasOriginaisLegadas(salvo.n);
      if (!Array.isArray(base) || base.length !== Number(A.perguntasPorExame || 25)) return false;
      var ordem = Array.isArray(salvo.ordem) ? salvo.ordem : ordemOriginalPerguntas(base.length);
      if (!ordemPerguntasValida(ordem, base.length)) return false;
      estado = { n:salvo.n, Q:aplicarOrdemPerguntas(base, ordem), ordem:ordem.slice(),
        origens:Array.isArray(salvo.origens) ? salvo.origens.slice() : null,
        versaoDistribuicao:versaoDistribuicao, i:0, fim:Date.now(), resp:{}, res:salvo.res };
      return true;
    } catch (e) { return false; }
  }
  // Banner contextual de adesão: recomenda o próximo plano sem alterar preços,
  // regras de acesso ou activação de subscrições.
  function planoVigenteParaBanner() {
    if (!authUser || !subscriptionReady || !subscriptionData ||
        subscriptionData.uid !== authUser.uid || subscriptionData.status !== "active") return "free";
    var codigo = String(subscriptionData.planCode || "");
    var limite = limiteDoPlano(subscriptionData);
    var inicio = dataAssinaturaMs(subscriptionData.startsAt);
    var fim = dataAssinaturaMs(subscriptionData.endsAt);
    var carencia = dataAssinaturaMs(subscriptionData.graceUntil);
    var agora = Date.now();
    var acessoAte = Number.isFinite(carencia) ? Math.max(fim, carencia) : fim;
    if (!limite || !Number.isFinite(inicio) || !Number.isFinite(fim) ||
        inicio > agora || acessoAte <= agora) return "free";
    return codigo;
  }

  function planoParaAnuncios() {
    if (authUser && !subscriptionReady) return "unknown";
    return planoVigenteParaBanner();
  }
  if (window.ESTRADA_ADS && typeof window.ESTRADA_ADS.setPlanProvider === "function")
    window.ESTRADA_ADS.setPlanProvider(planoParaAnuncios);
  function adSlotHTML(id) {
    return window.ESTRADA_ADS && typeof window.ESTRADA_ADS.html === "function"
      ? window.ESTRADA_ADS.html(id) : "";
  }
  function montarAnuncios(root) {
    if (window.ESTRADA_ADS && typeof window.ESTRADA_ADS.mount === "function")
      window.ESTRADA_ADS.mount(root || app);
    if (window.ESTRADA_HILLTOPADS && typeof window.ESTRADA_HILLTOPADS.mount === "function")
      window.ESTRADA_HILLTOPADS.mount(root || app);
  }
  // Slots adicionados por páginas/componentes assíncronos também são montados,
  // sem depender de uma nova navegação e sem bloquear a renderização do conteúdo.
  var observadorAnuncios = null;
  function observarAnunciosDinamicos() {
    if (!app || !window.MutationObserver || observadorAnuncios) return;
    observadorAnuncios = new window.MutationObserver(function (mutacoes) {
      var encontrouSlot = mutacoes.some(function (mutacao) {
        return Array.prototype.some.call(mutacao.addedNodes || [], function (no) {
          return no && no.nodeType === 1 &&
            ((no.matches && no.matches("[data-espaco-reservado]")) ||
             (no.querySelector && no.querySelector("[data-espaco-reservado]")));
        });
      });
      if (encontrouSlot) montarAnuncios(app);
    });
    observadorAnuncios.observe(app, { childList: true, subtree: true });
  }
  observarAnunciosDinamicos();

  function renderizarBannerUpgradeEstrada(hashRota) {
    var rotasPermitidas = ["/", "/exames", "/quiz-sinais", "/resultado", "/rever"];
    var container = document.getElementById("estrada-banner-upgrade");
    if (!container) {
      container = document.createElement("section");
      container.id = "estrada-banner-upgrade";
      container.className = "estrada-upgrade-banner";
      container.hidden = true;
      container.setAttribute("aria-label", "Sugestão de plano ESTRADA-JB");
      app.insertAdjacentElement("beforebegin", container);
    }

    if (!authReady || !subscriptionReady || rotasPermitidas.indexOf(hashRota) === -1) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }

    if (!document.getElementById("estrada-upgrade-banner-styles-v3")) {
      var estilos = document.createElement("style");
      estilos.id = "estrada-upgrade-banner-styles-v3";
      estilos.textContent = [
        ".estrada-upgrade-banner{box-sizing:border-box!important;position:relative!important;display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:6px 12px!important;align-items:center!important;width:calc(100% - 32px)!important;max-width:680px!important;margin:8px auto 0!important;padding:9px 38px 9px 12px!important;border:1px solid #dce3ec!important;border-left:1px solid #dce3ec!important;border-radius:10px!important;background:#fff!important;background-image:none!important;box-shadow:0 1px 5px rgba(20,40,75,.04)!important;color:#26364d!important;font-family:Arial,sans-serif!important}",
        ".estrada-upgrade-banner:before,.estrada-upgrade-copy:before,.estrada-upgrade-kicker:before{content:none!important;display:none!important;border:0!important}",
        ".estrada-upgrade-facts{display:flex!important;flex-wrap:wrap!important;gap:5px 12px!important;margin:0 0 3px!important;color:#26364d!important;font-size:.76rem!important;font-weight:700!important;line-height:1.35!important}",
        ".estrada-upgrade-facts span{display:inline-block!important;white-space:nowrap!important}",
        ".estrada-upgrade-description{margin:0!important;color:#526174!important;font-size:.78rem!important;line-height:1.35!important}",
        ".estrada-upgrade-banner[hidden]{display:none!important}",
        ".estrada-upgrade-copy{min-width:0!important}",
        ".estrada-upgrade-kicker{margin:0 0 3px!important;color:#526782!important;font-size:.64rem!important;font-weight:700!important;letter-spacing:.07em!important;text-transform:uppercase!important}",
        ".estrada-upgrade-kicker:before{content:none!important;display:none!important}",
        ".estrada-upgrade-title{margin:0 0 3px!important;color:#14284b!important;font-size:.96rem!important;font-weight:800!important;line-height:1.28!important}",
        ".estrada-upgrade-description{margin:0!important;color:#526174!important;font-size:.82rem!important;line-height:1.4!important}",
        ".estrada-upgrade-banner .estrada-upgrade-action{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;min-height:36px!important;padding:8px 11px!important;border:1px solid #d8e1ed!important;border-radius:8px!important;background:#f3f6fa!important;background-image:none!important;box-shadow:none!important;color:#18385f!important;text-decoration:none!important;text-align:center!important;font-size:.78rem!important;font-weight:750!important;line-height:1.2!important;white-space:nowrap!important}",
        ".estrada-upgrade-banner .estrada-upgrade-action:hover{background:#eaf0f7!important}",
        "@media(prefers-reduced-motion:reduce){.estrada-upgrade-banner *{transition:none!important;animation:none!important}}",
        ".estrada-upgrade-banner .estrada-upgrade-diamond{position:relative!important;display:inline-block!important;flex:0 0 12px!important;width:12px!important;height:11px!important;margin:0!important;overflow:hidden!important;color:transparent!important;font-size:0!important;line-height:0!important;background:#3b82f6!important;clip-path:polygon(25% 0,75% 0,100% 35%,50% 100%,0 35%)!important;filter:none!important;animation:none!important}",
        ".estrada-upgrade-banner .estrada-upgrade-diamond:before{content:none!important}",
        ".estrada-upgrade-banner .estrada-upgrade-diamond:after{content:\"\"!important;position:absolute!important;left:50%!important;top:50%!important;width:4px!important;height:4px!important;transform:translate(-50%,-50%)!important;background:#fff!important;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)!important}",
        ".estrada-upgrade-close{position:absolute!important;top:4px!important;right:5px!important;display:grid!important;place-items:center!important;width:28px!important;height:28px!important;border:0!important;border-radius:50%!important;background:transparent!important;color:#66758a!important;font-size:1.2rem!important;cursor:pointer!important}",
        ".estrada-upgrade-close:hover{background:#edf1f6!important;color:#14284b!important}",
        ".estrada-upgrade-action:focus-visible,.estrada-upgrade-close:focus-visible{outline:2px solid #477eb8!important;outline-offset:2px!important}",
        "@media(max-width:560px){.estrada-upgrade-banner{grid-template-columns:minmax(0,1fr)!important;gap:6px!important;width:calc(100% - 24px)!important;max-width:520px!important;margin-top:7px!important;padding:9px 34px 10px 11px!important}.estrada-upgrade-banner .estrada-upgrade-action{justify-self:start!important;white-space:normal!important;min-height:32px!important}.estrada-upgrade-facts{gap:4px 9px!important}}"
      ].join("");
      document.head.appendChild(estilos);
    }

    var planoActual = planoVigenteParaBanner();
    if (planoActual === "monthly_full") { container.hidden = true; container.innerHTML = ""; return; }
    var recomendacoes = {
      free: { codigo:"weekly_basic", descricao:"Continua a preparação com acesso aos exames 1–25." },
      weekly_basic: { codigo:"weekly_full", descricao:"Passa a ter acesso a todos os 51 exames." },
      weekly_full: { codigo:"monthly_full", descricao:"Mantém os 51 exames disponíveis durante 30 dias." },
      monthly_basic: { codigo:"monthly_full", descricao:"Desbloqueia os exames 1–51 por 30 dias." },
      monthly_full: { codigo:"", descricao:"Acesso aos 51 exames durante 30 dias, sem anúncios." }
    };
    var recomendacao = recomendacoes[planoActual] || recomendacoes.free;
    var planos = window.APP && Array.isArray(window.APP.planos) ? window.APP.planos : [];
    var codigos = ["free", "weekly_basic", "weekly_full", "monthly_basic", "monthly_full"];
    var indice = codigos.indexOf(recomendacao.codigo);
    var planoDestino = indice >= 0 ? planos[indice] : null;
    var nomeDestino = planoDestino && planoDestino.nome ? planoDestino.nome : "";
    var chaveDispensa = "estrada.upgrade-banner.dismissed." +
      (authUser && authUser.uid ? authUser.uid : "visitante") + "." + planoActual;
    try {
      if (window.localStorage && localStorage.getItem(chaveDispensa) === "1") {
        container.hidden = true;
        container.innerHTML = "";
        return;
      }
    } catch (_) {}

    var planoCartao = planoDestino || planos[codigos.indexOf(planoActual)] || null;
    var nomeCartao = planoCartao && planoCartao.nome ? planoCartao.nome : "Plano completo";
    var quantidadeExames = planoCartao && planoCartao.exames ? String(planoCartao.exames) : "";
    var textoExames = quantidadeExames === "25" ? "Exames 1–25" :
      (quantidadeExames === "51" ? "Exames 1–51" :
      (quantidadeExames ? quantidadeExames + " exames" : ""));
    var factosPlano = [textoExames, planoCartao && planoCartao.validade, planoCartao && planoCartao.preco];
    if (planoCartao && planoCartao.anuncios === "Sem anúncios") factosPlano.push("Sem anúncios");
    factosPlano = factosPlano.filter(Boolean);
    var chamada = planoActual === "monthly_full" ?
      '<span class="estrada-upgrade-action" aria-label="Plano completo activo"><span class="estrada-upgrade-diamond" aria-hidden="true">◆</span> Activo</span>' :
      '<a class="estrada-upgrade-action" href="#/planos"><span class="estrada-upgrade-diamond" aria-hidden="true">◆</span> Ver ' + esc(nomeCartao) + '</a>';
    container.innerHTML =
      '<div class="estrada-upgrade-copy">' +
        '<p class="estrada-upgrade-kicker">' + (planoActual === "monthly_full" ? "PLANO ACTIVO" : "PRÓXIMO PLANO") + '</p>' +
        '<p class="estrada-upgrade-title">' + esc(nomeCartao) + '</p>' +
        '<p class="estrada-upgrade-facts">' + factosPlano.map(function (facto) { return '<span>' + esc(facto) + '</span>'; }).join('') + '</p>' +
        '<p class="estrada-upgrade-description">' + esc(recomendacao.descricao) + '</p>' +
      '</div>' + chamada +
      '<button class="estrada-upgrade-close" type="button" aria-label="Fechar sugestão">×</button>';
    container.hidden = false;
    container.querySelector(".estrada-upgrade-close").addEventListener("click", function () {
      try { if (window.localStorage) localStorage.setItem(chaveDispensa, "1"); } catch (_) {}
      container.hidden = true;
      container.innerHTML = "";
    });
  }

  function renderizarRota() {
    pararRelogio();
    if (window.destruirQuizSinais) window.destruirQuizSinais();
    var h = location.hash.replace("#", "") || "/";
    renderizarBannerUpgradeEstrada(h);
    var documentoAberto = h === "/codigo" || h === "/sinais";
    if (document.body && document.body.classList) document.body.classList.toggle("documento-aberto", documentoAberto);
    if (!authReady) { app.innerHTML = "<p>A carregar...</p>"; return; }
    // Evita mostrar o bloqueio de assinatura durante a leitura inicial do Firestore.
    // A rota do exame só pode validar o acesso depois de subscriptionReady.
    if (h.indexOf("/exame/") === 0 && authUser && !subscriptionReady) {
      app.innerHTML = "<p>A verificar o plano e a recuperar o exame...</p>";
      return;
    }
    if (h === "/admin-login") { adminMode = true; if (authUser) { location.hash = "#/admin"; return; } return telaAutenticacao(); }
    if (h === "/admin") { return carregarPainelAdmin(); }
    if (h === "/entrar") {
      adminMode = false;
      // Já com sessão iniciada, o ecrã de login não faz sentido (ex.: botão Voltar do telemóvel).
      if (authUser) { location.hash = "#/exames"; return; }
      return telaAutenticacao();
    }
    if (h === "/exames") return catalogo();
    if (h === "/quiz-sinais") {
      if (typeof window.renderizarQuizSinais === "function") return window.renderizarQuizSinais(app);
      app.innerHTML = "<h1>Quiz de Sinais</h1><div class='aviso'>Não foi possível carregar esta funcionalidade.</div>";
      return;
    }
    if (h === "/planos") return planos("epay");
    if (h === "/planos-payted") return planos("payted");
    if (h === "/codigo") return codigoDaEstrada();
    if (h === "/sinais") return sinaisDeTransito();
    if (h === "/resultado") return resultado();
    if (h === "/rever") return rever();
    if (h.indexOf("/exame/") === 0) return iniciar(parseInt(h.split("/")[2], 10));
    inicio();
  }
  var rotaInicializada = false, rotaActual = "", rotaTransicaoToken = 0;
  function instalarTransicoesGlobais() {
    if (document.getElementById("estrada-transicoes-globais")) return;
    var estilos = document.createElement("style");
    estilos.id = "estrada-transicoes-globais";
    estilos.textContent =
      "@media (prefers-reduced-motion:no-preference){" +
        "#app.estrada-page-enter{animation:estradaPageEnter 140ms ease-out both;}" +
        "@keyframes estradaPageEnter{from{opacity:.94}to{opacity:1}}" +
      "}" +
      "@media (prefers-reduced-motion:reduce){#app.estrada-page-enter{animation:none!important;opacity:1!important}}";
    document.head.appendChild(estilos);
  }
  function finalizarRota(token, animar) {
    if (token !== rotaTransicaoToken) return;
    montarAnuncios(app);
    app.setAttribute("aria-busy", "false");
    app.classList.remove("estrada-page-enter");
    if (!animar) return;
    app.classList.add("estrada-page-enter");
    window.setTimeout(function () {
      if (token === rotaTransicaoToken) app.classList.remove("estrada-page-enter");
    }, 160);
  }
  function rota() {
    instalarTransicoesGlobais();
    var destino = location.hash.replace("#", "") || "/";
    var token = ++rotaTransicaoToken;
    var primeiraRenderizacao = !rotaInicializada;
    var mesmaRota = rotaInicializada && destino === rotaActual;
    rotaInicializada = true;
    rotaActual = destino;
    var movimentoReduzido = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // A página muda imediatamente. A animação é apenas um acabamento visual curto,
    // nunca uma espera antes de apresentar o destino.
    renderizarRota();
    finalizarRota(token, !primeiraRenderizacao && !mesmaRota && !movimentoReduzido);
  }
  function graficoLinhaAdmin(titulo,dados,comparacao,unidade){
    if(!Array.isArray(dados)||!dados.length||(!dados.some(function(p){return Number(p.value)>0;})&&!(comparacao&&Number(comparacao.previous)>0)))return "";
    var vals=dados.map(function(p){return Number(p.value)||0;}),max=Math.max.apply(Math,vals),min=Math.min.apply(Math,vals),range=max-min||Math.max(max,1);
    var pts=vals.map(function(v,i){var x=34+(dados.length===1?0:i*536/(dados.length-1)),y=132-(v-min)/range*120;return x.toFixed(1)+","+y.toFixed(1);}).join(" ");
    var total=unidade==="%"&&comparacao&&Number.isFinite(comparacao.current)?comparacao.current:vals.reduce(function(a,b){return a+b;},0),pct=comparacao&&comparacao.percentage!==null?comparacao.percentage.toFixed(1)+"%":"sem base anterior";
    var trend=comparacao&&comparacao.difference>0?"aumento":comparacao&&comparacao.difference<0?"redução":"estável";
    return "<article class='admin-chart'><h3>"+esc(titulo)+"</h3><p>Total: <strong>"+esc(total.toLocaleString("pt-PT",{maximumFractionDigits:2}))+" "+esc(unidade)+"</strong> · "+esc(trend)+" ("+esc(pct)+") face ao período anterior</p><svg viewBox='0 0 600 158' role='img' aria-label='"+esc(titulo)+"' style='width:100%;height:auto'><line x1='34' y1='132' x2='570' y2='132' stroke='currentColor' opacity='.2'/><polyline points='"+pts+"' fill='none' stroke='#2678d4' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/><text x='34' y='151' font-size='11' fill='currentColor'>"+esc(new Date(dados[0].at).toLocaleDateString("pt-PT"))+"</text><text x='570' y='151' text-anchor='end' font-size='11' fill='currentColor'>"+esc(new Date(dados[dados.length-1].at).toLocaleDateString("pt-PT"))+"</text></svg></article>";
  }
  function carregarGraficosAdmin(token){
    var alvo=app.querySelector("#admin-growth-charts");if(!alvo)return;
    alvo.innerHTML="<p class='admin-note'>A carregar evolução...</p>";
    fetch(apiUrl(queryPeriodoAdmin("/api/admin/analytics")),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
    .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
    .then(function(result){if(!result.ok)throw new Error(result.data.error||"Falha ao carregar gráficos.");var d=result.data,html="";
      if(d.payments)html+=graficoLinhaAdmin("Pagamentos confirmados",d.payments.series,d.payments.comparison,"pagamentos");
      if(d.revenue)html+=graficoLinhaAdmin("Receita bruta",d.revenue.series,d.revenue.comparison,"MT");
      if(d.approvalRate&&d.approvalRate.series&&d.approvalRate.series.length)html+=graficoLinhaAdmin("Taxa de aprovação",d.approvalRate.series,d.approvalRate.comparison,"%");
      if(d.refunds){
        html+=graficoLinhaAdmin("Reembolsos confirmados",d.refunds.series,d.refunds.comparison,"reembolsos");
        html+=graficoLinhaAdmin("Valor reembolsado",d.refunds.amountSeries,d.refunds.amountComparison,"MT");
      }
      alvo.innerHTML=html||"<p class='admin-empty'>Ainda não existem dados suficientes para desenhar os gráficos.</p>";
      if(d.revenue&&!d.revenue.financialsReconciled)alvo.insertAdjacentHTML("beforeend","<p class='admin-note'>Taxa ePay e valor líquido só serão apresentados quando estiverem reconciliados em todas as transacções do período.</p>");
      if(d.coverage&&d.coverage.paymentAttemptsLimited)alvo.insertAdjacentHTML("beforeend","<p class='admin-note'>A série de taxa de aprovação atingiu o limite de 5.000 transacções. O indicador está limitado aos registos consultados.</p>");
      if(d.coverage&&d.coverage.refundsLimited)alvo.insertAdjacentHTML("beforeend","<p class='admin-note'>A consulta de reembolsos atingiu o limite de 5.000 registos. O total está limitado aos registos consultados.</p>");
      if(d.coverage&&(d.coverage.unclassifiedPaymentAttempts||d.coverage.testPaymentAttempts))alvo.insertAdjacentHTML("beforeend","<p class='admin-note'>Tentativas excluídas das séries comerciais: "+esc(d.coverage.testPaymentAttempts||0)+" testes e "+esc(d.coverage.unclassifiedPaymentAttempts||0)+" registos sem classificação. Não são somadas às receitas.</p>");
    }).catch(function(error){alvo.innerHTML="<p class='admin-empty'>"+esc(error.message)+"</p>";});
  }
  function queryPeriodoAdmin(path) {
    var query=path+"?period="+encodeURIComponent(adminPeriod);
    if(adminPeriod==="custom"){
      var endPeriod=new Date(adminPeriodTo+"T23:59:59.999Z");
      if(endPeriod.getTime()>Date.now())endPeriod=new Date();
      query+="&from="+encodeURIComponent(adminPeriodFrom+"T00:00:00.000Z");
      query+="&to="+encodeURIComponent(endPeriod.toISOString());
    }
    return query;
  }
  function sincronizarEpayCompleto(token,onProgress) {
    var cursor="",totals={checked:0,synced:0,financial:0,unmatched:0,failed:0};
    function batch(){
      return fetch(apiUrl("/api/admin/epay-sync"),{
        method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
        credentials:"same-origin",body:JSON.stringify(cursor?{starting_after:cursor}:{})
      }).then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Falha na sincronização ePay.");
        var data=result.data;
        ["checked","synced","financial","unmatched","failed"].forEach(function(key){totals[key]+=Number(data[key]||0);});
        if(typeof onProgress==="function")onProgress("A actualizar · "+totals.checked+" pagamentos verificados...");
        if(data.hasMore){
          if(!data.nextCursor||data.nextCursor===cursor)throw new Error("A ePay devolveu um cursor de paginação inválido.");
          cursor=data.nextCursor;return batch();
        }
        if(data.balanceError)totals.balanceError=data.balanceError;
        return totals;
      });
    }
    return batch();
  }
  function carregarPainelAdmin() {
    var pedido = ++adminRequest;
    var tokenAdmin = "";
    if (!authUser) { adminMode = true; location.hash = "#/admin-login"; return telaAutenticacao(); }
    app.innerHTML = "<section class='admin-shell'><h1>Painel de Administração</h1><p>A validar a autorização da conta proprietária...</p></section>";
    return authUser.getIdToken(true).catch(function(error) {
      error._adminStage = "firebase-token";
      throw error;
    }).then(function(token) {
      tokenAdmin = token;
      return fetch(apiUrl(queryPeriodoAdmin("/api/admin/overview")), {
        method:"GET", headers:{Authorization:"Bearer "+token}, credentials:"same-origin"
      }).catch(function(error) {
        error._adminStage = "api-network";
        throw error;
      }).then(function(response) {
        return response.json().catch(function(error) {
          error._adminStage = "api-response";
          throw error;
        }).then(function(data){return {ok:response.ok,data:data};});
      });
    }).then(function(result) {
      if (pedido !== adminRequest) return;
      if (!result.ok) {
        app.innerHTML = "<section class='admin-shell'><h1>Acesso administrativo</h1><div class='card aviso'>"+esc(result.data.error || "Esta conta não está autorizada como proprietária.")+"</div><p><a class='btn sec' href='#/exames'>Voltar à plataforma</a></p></section>";
        return;
      }
      var d=result.data, r=d.revenue||{}, p=d.payments||{}, sr=d.subscriptionRevenue||{};
      var html="<section class='admin-shell'><header class='admin-heading'><div class='admin-title-group'><p class='admin-kicker'><span class='admin-status-dot'></span> ESTRADA-JB <span class='admin-kicker-divider'>/</span> ÁREA DO PROPRIETÁRIO</p><h1>Painel de Administração</h1><p class='admin-subtitle'>Centro de controlo da plataforma · indicadores, actividade e gestão</p></div><a class='admin-exit' href='#/exames'><span aria-hidden='true'>←</span> Sair do painel</a></header>";
      html+="<nav class='admin-tabs' aria-label='Secções do painel'>"+[["overview","Visão geral","⌂"],["finance-center","Central Financeira","¤"],["users","Utilizadores","♙"],["subscriptions","Assinaturas","▤"],["subscription-finance","Receitas","¤"],["epay-receipts","ePay · Recebimentos","€"],["adcash","AdCash · Publicidade","◎"],["payments","Pagamentos","↗"],["reports","Relatórios","▥"],["payment-providers","Formas de pagamento","⇄"],["feedback","Feedback","✉"]].map(function(item){return "<button type='button' data-action='admin-module' data-module='"+item[0]+"' class='"+(adminModule===item[0]?"is-active":"")+"' "+(adminModule===item[0]?"aria-current='page'":"")+"><span class='admin-tab-icon' aria-hidden='true'>"+item[2]+"</span>"+item[1]+"</button>";}).join("")+"</nav>";
      html+="<div id='admin-overview-content' "+(adminModule==="overview"?"":"hidden")+">";
      html+="<div class='admin-toolbar'><div class='admin-toolbar-copy'><span class='admin-toolbar-label'>PERÍODO DE ANÁLISE</span><span class='admin-toolbar-hint'>Actualiza os indicadores apresentados</span></div><label class='admin-period-label'><span>Período</span><select id='admin-period'><option value='24h'>Últimas 24 horas</option><option value='7d'>Últimos 7 dias</option><option value='15d'>Últimos 15 dias</option><option value='30d'>Últimos 30 dias</option><option value='year'>Este ano</option><option value='all'>Todo o histórico</option><option value='lastYear'>Ano anterior</option><option value='custom'>Intervalo personalizado</option></select></label><button class='btn' id='admin-epay-sync' type='button'>Actualizar dados</button><span id='admin-overview-refresh-result' class='admin-note' role='status' aria-live='polite'>"+esc(adminEpaySyncNotice)+"</span></div>";
      if(adminPeriod==="custom") html+="<div class='admin-custom-period'><label>Desde <input id='admin-period-from' type='date' value='"+esc(adminPeriodFrom)+"'></label><label>Até <input id='admin-period-to' type='date' value='"+esc(adminPeriodTo)+"'></label><button class='btn' id='admin-period-apply' type='button'>Aplicar intervalo</button><p id='admin-period-error' role='alert'></p></div>";
      html+="<h2>Receitas · MZN</h2><div class='admin-grid'>"+
        "<article class='admin-metric'><span>Receita bruta</span><strong>"+esc(r.gross||"0.00")+" MT</strong></article>"+
        "<article class='admin-metric'><span>Taxas ePay</span><strong>"+(r.epayFee==null?"Por reconciliar":esc(r.epayFee)+" MT")+"</strong></article>"+
        "<article class='admin-metric'><span>Recebimento líquido</span><strong>"+(r.epayNetAmount==null?"Por reconciliar":esc(r.epayNetAmount)+" MT")+"</strong></article>"+
        "<article class='admin-metric'><span>Pagamentos confirmados</span><strong>"+esc(p.confirmedTransactions||0)+"</strong></article></div>";
      if(r.epayFee==null||r.epayNetAmount==null)html+="<p class='admin-note'>Taxas e líquido só aparecem quando todos os pagamentos do período têm os valores reais devolvidos pela ePay. Não são estimados.</p>";
      var eb=d.epayBalance;
      function moneyOverview(value){return value==null?"—":String(value)+" "+String(eb&&eb.currency||"MZN");}
      html+="<h2>Movimentação e saldo ePay</h2><div class='admin-grid'>"+
        "<article class='admin-metric'><span>Saldo disponível</span><strong>"+esc(moneyOverview(eb&&eb.available))+"</strong></article>"+
        "<article class='admin-metric'><span>Em maturação</span><strong>"+esc(moneyOverview(eb&&eb.maturing))+"</strong></article>"+
        "<article class='admin-metric'><span>Em trânsito</span><strong>"+esc(moneyOverview(eb&&eb.inTransit))+"</strong></article></div>";
      if(eb&&eb.syncedAt){var syncedAt=new Date(eb.syncedAt);if(!Number.isNaN(syncedAt.getTime()))html+="<p class='admin-note'>Saldo consultado em "+esc(syncedAt.toLocaleString("pt-PT"))+" · "+esc(eb.environment||"ambiente não identificado")+".</p>";}
      else html+="<p class='admin-note'>O saldo ainda não tem uma sincronização confirmada.</p>";
      var planRows=(sr.byPlan||[]).map(function(row){return "<tr><td>"+esc(row.planName)+"</td><td>"+esc(row.transactions)+"</td><td>"+esc(row.gross)+" MT</td><td>"+(row.fee==null?"Por reconciliar":esc(row.fee)+" MT")+"</td><td>"+(row.net==null?"Por reconciliar":esc(row.net)+" MT")+"</td></tr>";}).join("");
      html+="<h2>Receita por plano</h2>"+(planRows?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Plano</th><th>Pagamentos</th><th>Bruto</th><th>Taxas</th><th>Líquido</th></tr></thead><tbody>"+planRows+"</tbody></table></div>":"<p class='admin-empty'>Sem pagamentos de assinaturas confirmados neste período.</p>");
      var yearRows=(sr.byYear||[]).map(function(row){return "<tr><td>"+esc(row.year)+"</td><td>"+esc(row.transactions)+"</td><td>"+esc(row.gross)+" MT</td><td>"+(row.fee==null?"Por reconciliar":esc(row.fee)+" MT")+"</td><td>"+(row.net==null?"Por reconciliar":esc(row.net)+" MT")+"</td></tr>";}).join("");
      html+="<h2>Receita por ano</h2>"+(yearRows?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Ano</th><th>Pagamentos</th><th>Bruto</th><th>Taxas</th><th>Líquido</th></tr></thead><tbody>"+yearRows+"</tbody></table></div>":"<p class='admin-empty'>Sem pagamentos com data confirmada neste período.</p>");
      html+="<p class='admin-note'>A actualização consulta a ePay e volta a carregar os valores apresentados.</p>";
      html+="</div><div id='admin-module-content' class='admin-module-view'></div></section>";
      app.innerHTML=html;
      var syncButton=app.querySelector("#admin-epay-sync");
      if(syncButton)syncButton.addEventListener("click",function(){
        var output=app.querySelector("#admin-overview-refresh-result");
        syncButton.disabled=true;syncButton.textContent="A actualizar...";
        if(output)output.textContent="A sincronizar os pagamentos e o saldo ePay...";
        sincronizarEpayCompleto(tokenAdmin,function(message){if(output)output.textContent=message;}).then(function(totals){
          adminEpaySyncNotice=(totals.failed||totals.unmatched||totals.balanceError?"Actualizado com avisos":"Actualizado")+" · Verificados: "+totals.checked+" · associados: "+totals.synced+" · taxas/líquidos actualizados: "+totals.financial+" · sem correspondência: "+totals.unmatched+" · falhas: "+totals.failed+(totals.balanceError?" · Saldo: "+totals.balanceError:"")+" · "+new Date().toLocaleString("pt-PT");
          carregarPainelAdmin();
        }).catch(function(error){
          adminEpaySyncNotice="Não foi possível actualizar: "+error.message;
          if(output)output.textContent=adminEpaySyncNotice;
          syncButton.disabled=false;syncButton.textContent="Actualizar dados";
        });
      });
      var periodSelect=app.querySelector("#admin-period"); if(periodSelect){periodSelect.value=adminPeriod;periodSelect.addEventListener("change",function(){
        adminPeriod=this.value;
        if(adminPeriod==="custom"){
          var hoje=new Date(), inicio=new Date(hoje.getTime()-29*86400000);
          adminPeriodFrom=inicio.toISOString().slice(0,10);adminPeriodTo=hoje.toISOString().slice(0,10);
        }
        carregarPainelAdmin();
      });}
      var applyPeriod=app.querySelector("#admin-period-apply");if(applyPeriod)applyPeriod.addEventListener("click",function(){
        var from=app.querySelector("#admin-period-from").value,to=app.querySelector("#admin-period-to").value;
        if(!from||!to||from>to){var notice=app.querySelector("#admin-period-error");if(notice)notice.textContent="Indica um intervalo de datas válido.";return;}
        adminPeriodFrom=from;adminPeriodTo=to;carregarPainelAdmin();
      });
      if(adminModule==="overview") carregarGraficosAdmin(tokenAdmin);
      if(adminModule!=="overview") carregarModuloAdmin(tokenAdmin);
    }).catch(function(error) {
      if(pedido!==adminRequest)return;
      var code=error&&typeof error.code==="string"?error.code:"";
      var stage=error&&error._adminStage?error._adminStage:"unknown";
      var detail=error&&typeof error.message==="string"?error.message:"sem detalhe";
      var message="Falha técnica na validação administrativa (etapa: "+stage+"; tipo: "+String(error&&error.name||"desconhecido")+(code?"; código: "+code:"; sem código Firebase")+"; detalhe: "+detail+").";
      if(stage==="firebase-tokenAdmin" && code.indexOf("auth/")===0){
        message="A sessão Firebase falhou ao obter/renovar o tokenAdmin ("+code+"). Sai da conta, inicia sessão novamente e volta a abrir o painel.";
      } else if(stage==="api-network" || (stage==="unknown" && error&&error.name==="TypeError")){
        message="Não foi possível comunicar com a API do painel. Verifica a ligação à internet e tenta novamente.";
      } else if(stage==="api-response" || (stage==="unknown" && error&&error.name==="SyntaxError")){
        message="A API do painel devolveu uma resposta inválida. A equipa técnica precisa de verificar a função.";
      }
      app.innerHTML="<section class='admin-shell'><h1>Painel de Administração</h1><div class='card aviso'>"+esc(message)+"</div><p><a href='#/exames'>Voltar à plataforma</a></p></section>";
      console.error("Falha ao carregar painel administrativo:",{name:error&&error.name,code:code,message:error&&error.message});
    });
  }
  function carregarModuloAdmin(token, resetar) {
    var destino=app.querySelector("#admin-module-content"); if(!destino)return;
    if(adminModule==="payment-providers"){
      destino.innerHTML="<h2>Formas de pagamento</h2><p class='admin-note'>A consultar a configuração privada dos fornecedores...</p>";
      fetch(apiUrl("/api/admin/payment-providers"),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
      .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Não foi possível consultar os fornecedores.");
        var providers=result.data.providers||{},p=providers.payted||{},e=providers.epay||{};
        function envLabel(value){return value==="live"?"Live":value==="sandbox"?"Sandbox":"Não configurado";}
        function stateLabel(value){return value?"Configurado":"Por configurar";}
        var html="<section class='admin-provider-page'><p class='admin-note'>Escolhe o fornecedor que pretendes gerir. A ePay continua a processar os fluxos existentes; a PayTED fica em Sandbox até a ligação e as permissões serem verificadas.</p>";
        html+="<div class='admin-provider-grid'>";
        html+="<article class='admin-provider-card admin-provider-card--payted'><div class='admin-provider-card-head'><div><p class='admin-provider-kicker'>NOVO FORNECEDOR</p><h3>PayTED</h3></div><span class='admin-provider-environment'>"+envLabel(p.environment)+"</span></div>";
        html+="<p class='admin-provider-description'>Recebimentos por M-Pesa/e-Mola e transferências B2C, sujeitos às permissões da conta.</p>";
        html+="<dl class='admin-provider-facts'><div><dt>Chave privada</dt><dd>"+stateLabel(p.configured)+"</dd></div><div><dt>App ID</dt><dd>"+stateLabel(p.appIdConfigured)+"</dd></div><div><dt>Webhook secret</dt><dd>"+stateLabel(p.webhookSecretConfigured)+"</dd></div><div><dt>Recebimento C2B</dt><dd>API integrada · "+(p.c2bEnabled?"activada":"aguarda activação")+"</dd></div><div><dt>Fornecedor de assinaturas</dt><dd>"+(p.receiving&&p.receiving.selectedForSubscriptions?"PayTED":"ePay")+"</dd></div><div><dt>Levantamentos B2C</dt><dd>"+(p.b2cApproved&&p.b2cEnabled?"Aprovado e activado":p.b2cApproved?"Aprovação declarada; falta activar":p.b2cEnabled?"Activado no ambiente; aguarda aprovação":"Aguardar aprovação da PayTED")+"</dd></div><div><dt>Envio automático após pedido</dt><dd>"+(p.autoPayoutEnabled?"Activado por configuração":"Desactivado")+"</dd></div></dl>";
        html+="<div class='admin-provider-actions'><a class='btn sec' href='"+result.data.portals.payted+"' target='_blank' rel='noopener noreferrer'>Abrir PayTED</a><button class='btn' id='admin-payted-test' type='button' "+(p.configured?"":"disabled")+">Validar configuração</button></div>";
        html+="<p class='admin-provider-note'>Esta validação verifica apenas as credenciais e o App ID configurados; a documentação não publica um endpoint de health seguro. Não cria cobranças nem transfere dinheiro. O C2B e o B2C têm activações separadas.</p></article>";
        html+="<article class='admin-provider-card admin-provider-card--epay'><div class='admin-provider-card-head'><div><p class='admin-provider-kicker'>FORNECEDOR EXISTENTE</p><h3>ePay</h3></div><span class='admin-provider-environment'>"+envLabel(e.environment)+"</span></div>";
        html+="<p class='admin-provider-description'>Integração actual de pagamentos de assinaturas, recebimentos e reconciliação financeira.</p>";
        html+="<dl class='admin-provider-facts'><div><dt>Chave API no backend</dt><dd>"+stateLabel(e.configured)+"</dd></div><div><dt>Checkout e reconciliação</dt><dd>"+(e.existingIntegrationPreserved?"Integração existente preservada":"A verificar")+"</dd></div><div><dt>Estado</dt><dd>"+(e.enabled?"Configuração detectada":"Por configurar")+"</dd></div></dl>";
        html+="<div class='admin-provider-actions'><a class='btn sec' href='"+result.data.portals.epay+"' target='_blank' rel='noopener noreferrer'>Abrir ePay</a><button class='btn' type='button' data-action='admin-module' data-module='epay-receipts'>Ver recebimentos ePay</button></div>";
        html+="<p class='admin-provider-note'>Não alterámos credenciais, checkout, planos, preços ou reconciliação ePay.</p></article></div>";
        html+="<section class='admin-provider-setup'><h3>Configuração segura da PayTED</h3><p>As credenciais são configuradas exclusivamente nas variáveis privadas do backend <strong>estrada-jb-api</strong> no Render. Não as introduzas nesta página nem no código.</p><ul><li><code>PAYTED_API_KEY</code> — chave privada Sandbox/Live.</li><li><code>PAYTED_APP_ID</code> — identificador da aplicação.</li><li><code>PAYTED_WEBHOOK_SECRET</code> — segredo de assinatura dos webhooks.</li><li><code>PAYTED_C2B_ENABLED</code> — manter <code>false</code> até validar o checkout e webhook Sandbox.</li><li><code>SUBSCRIPTION_PAYMENT_PROVIDER</code> — manter <code>epay</code> até decidir mudar o fornecedor das assinaturas.</li><li><code>PAYTED_B2C_ENABLED</code> — manter <code>false</code> até configurar o envio B2C.</li><li><code>PAYTED_B2C_APPROVED</code> — só definir <code>true</code> após aprovação B2C escrita da PayTED.</li><li><code>PAYTED_AUTO_PAYOUT_ENABLED</code> — manter <code>false</code> até concluir testes Sandbox, regras anti-fraude e aprovação do proprietário para envio automático.</li></ul><p class='admin-note'>A chave privada nunca é devolvida pela API administrativa. Webhook: <code>https://estrada-jb-api.onrender.com/api/payments/payted-webhook</code>. O estado «configurado» não significa que o fornecedor aprovou a conta nem que os pagamentos estão activos.</p></section>";
        html+="<p id='admin-payted-test-result' class='admin-provider-feedback' role='status' aria-live='polite'></p></section>";
        destino.innerHTML=html;
        var testButton=destino.querySelector("#admin-payted-test");
        if(testButton)testButton.addEventListener("click",function(){
          var output=destino.querySelector("#admin-payted-test-result");
          testButton.disabled=true;testButton.textContent="A validar...";
          if(output)output.textContent="A validar o formato da chave privada e o App ID. Não será criada qualquer transacção.";
          fetch(apiUrl("/api/admin/payment-providers"),{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({action:"test-payted"})})
          .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
          .then(function(test){
            if(!test.ok)throw new Error(test.data.error||"Não foi possível validar a configuração PayTED.");
            if(output)output.textContent=test.data.networkVerified?"Ligação confirmada pela PayTED.":"Configuração local válida ("+envLabel(test.data.environment)+"). A ligação de rede ainda não foi verificada; nenhuma transacção financeira foi criada.";
          })
          .catch(function(error){if(output)output.textContent="Teste não concluído: "+(error.message||"erro de comunicação");})
          .finally(function(){testButton.disabled=false;testButton.textContent="Testar ligação";});
        });
      }).catch(function(error){destino.innerHTML="<h2>Formas de pagamento</h2><p class='admin-empty' role='alert'>"+esc(error.message||"Não foi possível consultar os fornecedores.")+"</p>";});
      return;
    }
    if(adminModule==="finance-center"){
      function readFinanceJson(url){
        return fetch(apiUrl(url),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
          .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});});
      }
      function localFinanceDate(date){return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");}
      var adcashEnd=localFinanceDate(new Date()),adcashStartDate=new Date();
      adcashStartDate.setDate(adcashStartDate.getDate()-6);
      var adcashStart=localFinanceDate(adcashStartDate);
      var adcashUrl="/api/admin/overview?source=adcash&start_date="+encodeURIComponent(adcashStart)+
        "&end_date="+encodeURIComponent(adcashEnd)+"&group_by=date,zone&limit=100&offset=0";
      destino.innerHTML="<h2>Central Financeira</h2><p class='admin-note'>A consolidar os dados financeiros por origem, sem misturar moedas nem contar reservas como pagamentos.</p><p class='admin-note'>A consultar ePay, comissões de afiliados e relatórios AdCash...</p>";
      Promise.all([
        readFinanceJson(queryPeriodoAdmin("/api/admin/overview")),
        readFinanceJson(queryPeriodoAdmin("/api/admin/affiliates/withdrawal")),
        readFinanceJson(adcashUrl).catch(function(error){return {ok:false,data:{error:error.message||"AdCash indisponível."}};})
      ]).then(function(results){
        if(!results[0].ok)throw new Error(results[0].data.error||"Não foi possível consultar a receita de assinaturas.");
        if(!results[1].ok)throw new Error(results[1].data.error||"Não foi possível consultar os movimentos de afiliados.");
        var overview=results[0].data||{},affiliate=results[1].data||{},finance=affiliate.finance||{};
        var revenue=overview.subscriptionRevenue||{},commissions=finance.commissions||{},withdrawals=finance.withdrawals||{},affiliateSummary=affiliate.affiliateSummary||{},affiliateTiers=affiliateSummary.tierCounts||{};
        var adcashResult=results[2],ads=adcashResult.ok?adcashResult.data||{}:{},report=ads.report||{},adTotals=report.totals||{},balance=ads.balance||{};
        function mt(value){return value==null?"Por reconciliar":String(value)+" MT";}
        function count(value){return Number(value||0).toLocaleString("pt-PT");}
        function card(label,value,detail){return "<article class='admin-metric'><span>"+label+"</span><strong>"+esc(value)+"</strong>"+(detail?"<small>"+esc(detail)+"</small>":"")+"</article>";}
        var html="<div class='admin-toolbar'><label class='admin-period-label'><span>Período financeiro</span><select id='admin-finance-period'>"+
          "<option value='24h'>Últimas 24 horas</option><option value='7d'>Últimos 7 dias</option><option value='15d'>Últimos 15 dias</option><option value='30d'>Últimos 30 dias</option><option value='year'>Este ano</option><option value='all'>Todo o histórico</option><option value='lastYear'>Ano anterior</option><option value='custom'>Intervalo personalizado</option></select></label>"+
          "<button class='btn sec' id='admin-finance-refresh' type='button'>Actualizar resumo</button></div>";
        if(adminPeriod==="custom")html+="<div class='admin-custom-period'><label>Desde <input id='admin-finance-from' type='date' value='"+esc(adminPeriodFrom)+"'></label><label>Até <input id='admin-finance-to' type='date' value='"+esc(adminPeriodTo)+"'></label><button class='btn' id='admin-finance-apply' type='button'>Aplicar período</button></div>";
        var refunds=overview.refunds||{};
        html+="<h3>Assinaturas · ePay · MZN</h3><div class='admin-grid'>"+
          card("Receita bruta confirmada",mt(revenue.gross),count(revenue.transactions)+" pagamentos confirmados")+
          card("Reembolsos confirmados",mt(refunds.gross),count(refunds.transactions)+" transacções")+
          card("Pagamentos por classificar",count(overview.payments&&overview.payments.unclassifiedPaidTransactions||0),count(overview.payments&&overview.payments.testPaidTransactions||0)+" testes excluídos")+
          card("Pagamentos sem activação",count(overview.payments&&overview.payments.unactivatedPaidTransactions||0))+
          card("Taxas ePay registadas",mt(revenue.fee))+
          card("Recebimento líquido real",mt(revenue.net))+
          card("Pagamentos associados",count(revenue.transactions),"Apenas pagamentos comerciais confirmados")+"</div>";
        if(revenue.fee==null||revenue.net==null)html+="<p class='admin-note'>Existem pagamentos sem taxa ou líquido devolvido pela ePay. Os totais incompletos permanecem por reconciliar; não são estimados.</p>";
        html+="<h3>Afiliados · comissões e levantamentos · MZN</h3><div class='admin-grid'>"+
          card("Comissões geradas",mt(commissions.gross))+
          card("Comissões revertidas",mt(commissions.reversed))+
          card("Comissões líquidas",mt(commissions.net),"Geradas menos reversões idempotentes")+
          card("Levantamentos pendentes",mt(withdrawals.pending&&withdrawals.pending.amount),count(withdrawals.pending&&withdrawals.pending.count)+" pedidos")+
          card("Levantamentos aprovados",mt(withdrawals.approved&&withdrawals.approved.amount),count(withdrawals.approved&&withdrawals.approved.count)+" pedidos")+
          card("Levantamentos pagos",mt(withdrawals.paid&&withdrawals.paid.amount),count(withdrawals.paid&&withdrawals.paid.count)+" pedidos · líquido pago "+mt(withdrawals.paid&&withdrawals.paid.net))+"</div>"+
          "<h4>Perfis e progressão dos afiliados</h4><div class='admin-grid'>"+
          card("Perfis de afiliado",count(affiliateSummary.count),"Nível 1: "+count(affiliateTiers[1])+" · Nível 2: "+count(affiliateTiers[2])+" · Nível 3: "+count(affiliateTiers[3]))+
          card("Primeiras assinaturas pagas indicadas",count(affiliateSummary.paidReferrals))+
          card("Saldo agregado disponível",mt(affiliateSummary.balance))+
          card("Total de comissões geradas",mt(affiliateSummary.totalEarned))+"</div>"+
          (affiliateSummary.complete===false?"<p class='admin-note'>A lista de perfis atingiu o limite de consulta; os totais podem estar incompletos.</p>":"")+
          "<p><a class='btn sec' href='/public/afiliados/admin.html'>Abrir gestão completa de afiliados</a></p>";
        if(commissions.complete===false||!finance.coverage||finance.coverage.withdrawalsComplete===false)html+="<p class='admin-note'>A consulta de movimentos de afiliados atingiu o limite de registos. Os totais estão identificados como incompletos e não devem ser tratados como totais históricos.</p>";
        if(overview.coverage&&(overview.coverage.pendingLimited||overview.coverage.failedLimited||overview.coverage.refundsLimited))html+="<p class='admin-note'>Uma ou mais consultas ePay atingiram o limite de 5.000 registos; os respectivos indicadores estão limitados ao lote consultado.</p>";
        html+="<p class='admin-note'>Os levantamentos pendentes e aprovados são reservas/pedidos, não saídas pagas. O montante pago é apresentado separadamente e não volta a ser subtraído às comissões líquidas.</p>";
        html+="<h3>Publicidade · AdCash · últimos 7 dias</h3>";
        if(adcashResult.ok){
          var currency=report.currency||balance.currency||"moeda não indicada";
          html+="<div class='admin-grid'>"+
            card("Ganhos reportados",adTotals.earnings==null?"Não disponível":String(adTotals.earnings)+" "+currency,"Relatório AdCash · "+adcashStart+" a "+adcashEnd)+
            card("Impressões",adTotals.impressions==null?"Não disponível":count(adTotals.impressions))+
            card("Cliques",adTotals.clicks==null?"Não disponível":count(adTotals.clicks))+
            card("Saldo AdCash",balance.amount==null?"Não disponível":String(balance.amount)+" "+(balance.currency||currency))+"</div>";
          html+="<p class='admin-note'>Os ganhos AdCash são reportados pelo fornecedor e mantêm a moeda original. Não são somados à receita ePay em MZN.</p>";
        }else{
          html+="<p class='admin-note' role='status'>Relatório AdCash indisponível nesta consulta: "+esc(ads.error||"sem resposta do fornecedor")+". Os indicadores publicitários continuam disponíveis no separador próprio quando a API responder.</p>";
        }
        html+="<h3>Levantamentos móveis · PawaPay</h3><p class='admin-note'>Não existe integração PawaPay activa/configurada nesta versão. Não são apresentados saldos, custos ou transferências fictícias; a activação depende de elegibilidade comercial, contrato e credenciais do fornecedor.</p>";
        html+="<div class='admin-toolbar'><button class='btn sec' type='button' data-action='admin-module' data-module='subscription-finance'>Abrir receitas de assinaturas</button><button class='btn sec' type='button' data-action='admin-module' data-module='epay-receipts'>Abrir ePay · Recebimentos</button><button class='btn sec' type='button' data-action='admin-module' data-module='adcash'>Abrir AdCash · Publicidade</button></div>";
        html+="<p class='admin-note'>Resumo consultado em "+esc(new Date().toLocaleString("pt-PT"))+". As secções de origem mantêm os detalhes, filtros e exportações próprios.</p>";
        destino.innerHTML=html;
        var periodSelect=destino.querySelector("#admin-finance-period");
        if(periodSelect){periodSelect.value=adminPeriod;periodSelect.addEventListener("change",function(){
          adminPeriod=this.value;
          if(adminPeriod==="custom"&&(!adminPeriodFrom||!adminPeriodTo)){var today=new Date(),from=new Date(today.getTime()-29*86400000);adminPeriodFrom=from.toISOString().slice(0,10);adminPeriodTo=today.toISOString().slice(0,10);}
          carregarPainelAdmin();
        });}
        var apply=destino.querySelector("#admin-finance-apply");
        if(apply)apply.addEventListener("click",function(){
          var from=destino.querySelector("#admin-finance-from").value,to=destino.querySelector("#admin-finance-to").value;
          if(!from||!to||from>to){apply.insertAdjacentHTML("afterend","<span class='admin-note' role='alert'>Indica um intervalo válido.</span>");return;}
          adminPeriodFrom=from;adminPeriodTo=to;carregarPainelAdmin();
        });
        var refresh=destino.querySelector("#admin-finance-refresh");
        if(refresh)refresh.addEventListener("click",function(){carregarModuloAdmin(token,true);});
      }).catch(function(error){destino.innerHTML="<h2>Central Financeira</h2><p class='admin-empty' role='alert'>"+esc(error.message||"Não foi possível consultar a Central Financeira.")+"</p>";});
      return;
    }
    if(adminModule==="feedback"){
      destino.innerHTML="<h2>Feedback dos utilizadores</h2><p class='admin-note'>Mensagens enviadas através da página Ajuda e suporte. Os registos são privados e visíveis apenas ao proprietário.</p><p class='admin-note'>A consultar mensagens…</p>";
      fetch(apiUrl("/api/admin/overview?source=feedback"),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
      .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Não foi possível consultar o feedback.");
        var items=Array.isArray(result.data.items)?result.data.items:[];
        var labels={problema:"Problema",sugestao:"Sugestão",elogio:"Elogio",reclamacao:"Reclamação",outro:"Outro"};
        var rows=items.map(function(item){
          var created=item.createdAt?new Date(item.createdAt):null;
          var date=created&&!Number.isNaN(created.getTime())?created.toLocaleString("pt-MZ"):"—";
          return "<tr><td>"+esc(date)+"</td><td>"+esc(labels[item.category]||"Outro")+"</td><td>"+esc(item.rating==null?"—":item.rating+"/5")+"</td><td>"+esc(item.uid||"—")+"</td><td class='admin-feedback-message'>"+esc(item.message||"")+"</td><td>"+esc(item.status||"new")+"</td></tr>";
        }).join("");
        destino.innerHTML="<div class='admin-toolbar'><div><h2>Feedback dos utilizadores</h2><p class='admin-note'>"+items.length+" registos · máximo de 100 por consulta</p></div><button class='btn sec' id='admin-feedback-refresh' type='button'>Actualizar</button></div>"+
          (rows?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Data</th><th>Tipo</th><th>Avaliação</th><th>UID</th><th>Mensagem</th><th>Estado</th></tr></thead><tbody>"+rows+"</tbody></table></div>":"<p class='admin-empty'>Ainda não foram recebidas mensagens.</p>");
        var refresh=destino.querySelector("#admin-feedback-refresh");
        if(refresh)refresh.addEventListener("click",function(){carregarModuloAdmin(token,true);});
      }).catch(function(error){destino.innerHTML="<h2>Feedback dos utilizadores</h2><p class='admin-note' role='alert'>"+esc(error.message||"Não foi possível consultar o feedback.")+"</p>";});
      return;
    }
    if(adminModule==="adcash"){
      function localDate(date){return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");}
      var endDate=localDate(new Date()),startDate=endDate;
      if(adminAdcashPeriod==="custom"){
        if(!adminAdcashFrom||!adminAdcashTo){var initialEnd=new Date(),initialStart=new Date(initialEnd.getTime()-6*86400000);adminAdcashFrom=localDate(initialStart);adminAdcashTo=localDate(initialEnd);}
        startDate=adminAdcashFrom;endDate=adminAdcashTo;
      }else{
        var days={"today":1,"7d":7,"15d":15,"30d":30}[adminAdcashPeriod]||7;
        var start=new Date();start.setDate(start.getDate()-(days-1));startDate=localDate(start);
      }
      var adcashUrl="/api/admin/overview?source=adcash&start_date="+encodeURIComponent(startDate)+"&end_date="+encodeURIComponent(endDate)+
        "&group_by="+encodeURIComponent(adminAdcashGroupBy)+"&limit=100&offset="+encodeURIComponent(adminAdcashOffset);
      destino.innerHTML="<h2>AdCash · Publicidade</h2><p class='admin-note'>A consultar a Publisher Reporting API v2...</p>";
      fetch(apiUrl(adcashUrl),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
      .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Não foi possível consultar os relatórios AdCash.");
        var data=result.data,report=data.report||{},totals=report.totals||{},balance=data.balance||{},currency=report.currency||"";
        function metric(value,suffix){return value==null?"Não disponível":String(value)+(suffix?" "+suffix:"");}
        function dimension(value){return value==null?"—":String(value);}
        var html="<div class='admin-toolbar'><label class='admin-period-label'><span>Período</span><select id='admin-adcash-period'>"+
          "<option value='today'>Hoje</option><option value='7d'>Últimos 7 dias</option><option value='15d'>Últimos 15 dias</option><option value='30d'>Últimos 30 dias</option><option value='custom'>Intervalo personalizado</option></select></label>"+
          "<label class='admin-period-label'><span>Agrupar por</span><select id='admin-adcash-group'>"+
          [["date,zone","Data e zona"],["date,country","Data e país"],["date,device_type","Data e dispositivo"],["zone","Zona"],["country","País"],["device_type","Dispositivo"]].map(function(item){return "<option value='"+item[0]+"'>"+item[1]+"</option>";}).join("")+
          "</select></label></div>";
        if(adminAdcashPeriod==="custom")html+="<div class='admin-custom-period'><label>Desde <input id='admin-adcash-from' type='date' value='"+esc(startDate)+"'></label><label>Até <input id='admin-adcash-to' type='date' value='"+esc(endDate)+"'></label><button class='btn' type='button' id='admin-adcash-apply'>Aplicar período</button></div>";
        html+="<h3>Desempenho reportado pela AdCash</h3><div class='admin-grid'>"+
          "<article class='admin-metric'><span>Ganhos reportados</span><strong>"+esc(metric(totals.earnings,currency))+"</strong></article>"+
          "<article class='admin-metric'><span>Cliques</span><strong>"+esc(metric(totals.clicks,""))+"</strong></article>"+
          "<article class='admin-metric'><span>Impressões</span><strong>"+esc(metric(totals.impressions,""))+"</strong></article>"+
          "<article class='admin-metric'><span>Visitantes únicos</span><strong>"+esc(metric(totals.unique_users,""))+"</strong></article>"+
          "<article class='admin-metric'><span>Saldo da conta</span><strong>"+esc(metric(balance.amount,balance.currency))+"</strong></article></div>";
        html+="<p class='admin-note'>Ganhos do relatório e saldo da conta são indicadores diferentes. A moeda é a devolvida pela AdCash; não é convertida automaticamente para MZN.</p>";
        if(totals.impressions==null||totals.unique_users==null||(report.coverage&&((report.coverage.impressions||0)<(report.rows||[]).length||(report.coverage.unique_users||0)<(report.rows||[]).length)))html+="<p class='admin-note'>A AdCash não disponibilizou todas as métricas de impressões/visitantes para esta consulta ou configuração da conta. Quando uma métrica falta em algumas linhas, a cobertura parcial é assinalada; os campos ausentes não são tratados como zero.</p>";
        if(data.balanceError)html+="<p class='admin-note'>"+esc(data.balanceError)+"</p>";
        if(data.syncedAt)html+="<p class='admin-note'>Consulta: "+esc(new Date(data.syncedAt).toLocaleString("pt-PT"))+(report.timezone?" · Fuso do relatório: "+esc(report.timezone):"")+".</p>";
        var dimensions=adminAdcashGroupBy.split(",");
        var metricHeaders=["Ganhos","Cliques","Impressões","Visitantes únicos"];
        var rows=(report.rows||[]).map(function(row){
          var cells=dimensions.map(function(key){return "<td>"+esc(dimension(row[key]))+"</td>";});
          ["earnings","clicks","impressions","unique_users"].forEach(function(key){cells.push("<td>"+esc(dimension(row[key]))+"</td>");});
          return "<tr>"+cells.join("")+"</tr>";
        }).join("");
        var headers=dimensions.map(function(key){return key==="device_type"?"Dispositivo":key==="country"?"País":key==="zone"?"Zona":key==="date"?"Data":key==="site"?"Site":key;}).concat(metricHeaders);
        html+="<h3>Relatório por dimensão</h3>"+(rows?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr>"+headers.map(function(h){return "<th>"+h+"</th>";}).join("")+"</tr></thead><tbody>"+rows+"</tbody></table></div>":"<p class='admin-empty'>A AdCash não devolveu linhas para este período.</p>");
        var pagination=report.pagination||{},limit=Number(pagination.limit)||100,offset=Number(pagination.offset)||adminAdcashOffset,total=Number(pagination.total);
        var hasPrev=offset>0,hasNext=Number.isFinite(total)&&total>offset+limit;
        html+="<div class='admin-pagination'><button class='btn sec' type='button' id='admin-adcash-prev' "+(!hasPrev?"disabled":"")+">Página anterior</button><span>"+(Number.isFinite(total)?(offset+1)+"–"+Math.min(offset+limit,total)+" de "+total:"Até 100 registos")+" · máximo 120 dias</span><button class='btn sec' type='button' id='admin-adcash-next' "+(!hasNext?"disabled":"")+">Página seguinte</button></div>";
        html+="<button class='btn sec' type='button' id='admin-adcash-csv'>Exportar página CSV</button>";
        destino.innerHTML=html;
        var periodSelect=destino.querySelector("#admin-adcash-period");periodSelect.value=adminAdcashPeriod;
        periodSelect.addEventListener("change",function(){adminAdcashPeriod=this.value;adminAdcashOffset=0;carregarModuloAdmin(token,true);});
        var groupSelect=destino.querySelector("#admin-adcash-group");groupSelect.value=adminAdcashGroupBy;
        groupSelect.addEventListener("change",function(){adminAdcashGroupBy=this.value;adminAdcashOffset=0;carregarModuloAdmin(token,true);});
        var apply=destino.querySelector("#admin-adcash-apply");
        if(apply)apply.addEventListener("click",function(){
          var from=destino.querySelector("#admin-adcash-from").value,to=destino.querySelector("#admin-adcash-to").value;
          if(!from||!to||from>to){apply.insertAdjacentHTML("afterend","<span class='admin-note' role='alert'>Indica um intervalo válido.</span>");return;}
          var span=(Date.parse(to+"T00:00:00Z")-Date.parse(from+"T00:00:00Z"))/86400000;
          if(span>120){apply.insertAdjacentHTML("afterend","<span class='admin-note' role='alert'>A AdCash permite no máximo 120 dias de histórico por consulta.</span>");return;}
          adminAdcashFrom=from;adminAdcashTo=to;adminAdcashOffset=0;carregarModuloAdmin(token,true);
        });
        destino.querySelector("#admin-adcash-prev").addEventListener("click",function(){adminAdcashOffset=Math.max(0,adminAdcashOffset-limit);carregarModuloAdmin(token,true);});
        destino.querySelector("#admin-adcash-next").addEventListener("click",function(){adminAdcashOffset+=limit;carregarModuloAdmin(token,true);});
        destino.querySelector("#admin-adcash-csv").addEventListener("click",function(){
          function cell(value){var v=value==null?"":String(value);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';}
          var fields=dimensions.concat(["earnings","clicks","impressions","unique_users"]);
          var csv=[headers].concat((report.rows||[]).map(function(row){return fields.map(function(key){return row[key];});})).map(function(row){return row.map(cell).join(";");}).join("\r\n");
          var blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),link=document.createElement("a");
          link.href=url;link.download="estrada-jb-adcash-relatorio.csv";document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
        });
      }).catch(function(error){destino.innerHTML="<p class='admin-empty'>"+esc(error.message)+"</p>";});
      return;
    }
    if(adminModule==="epay-receipts"){
      destino.innerHTML="<h2>ePay · Recebimentos</h2><p class='admin-note'>A consultar pagamentos, reconciliação e saldo...</p>";
      var boundsEnd=new Date(),boundsStart=new Date(boundsEnd);
      var periodDays={"24h":1,"7d":7,"15d":15,"30d":30};
      if(adminPeriod==="custom"){
        boundsStart=new Date(adminPeriodFrom+"T00:00:00.000Z");
        boundsEnd=new Date(adminPeriodTo+"T23:59:59.999Z");
        if(boundsEnd.getTime()>Date.now())boundsEnd=new Date();
      }else if(adminPeriod==="all")boundsStart=new Date(0);else if(adminPeriod==="year")boundsStart=new Date(Date.UTC(boundsEnd.getUTCFullYear(),0,1));else if(adminPeriod==="lastYear"){boundsStart=new Date(Date.UTC(boundsEnd.getUTCFullYear()-1,0,1));boundsEnd=new Date(Date.UTC(boundsEnd.getUTCFullYear(),0,1));}else boundsStart=new Date(boundsEnd.getTime()-(adminPeriod==="24h"?86400000:(periodDays[adminPeriod]||30)*86400000));
      var listQuery="/api/admin/list?resource=payments&limit=25&from="+encodeURIComponent(boundsStart.toISOString())+"&to="+encodeURIComponent(boundsEnd.toISOString());
      if(adminEpayCursor)listQuery+="&cursor="+encodeURIComponent(adminEpayCursor);
      if(adminEpayFilters.status)listQuery+="&status="+encodeURIComponent(adminEpayFilters.status);
      if(adminEpayFilters.search)listQuery+="&search="+encodeURIComponent(adminEpayFilters.search);
      Promise.all([
        fetch(apiUrl(queryPeriodoAdmin("/api/admin/overview")),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
          .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});}),
        fetch(apiUrl(listQuery),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
          .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      ]).then(function(results){
        if(!results[0].ok)throw new Error(results[0].data.error||"Não foi possível consultar os indicadores ePay.");
        if(!results[1].ok)throw new Error(results[1].data.error||"Não foi possível consultar os recebimentos.");
        var overview=results[0].data, revenue=overview.revenue||{}, balance=overview.epayBalance||{}, refunds=overview.refunds||{}, page=results[1].data, items=page.items||[];
        function money(value,currency){return value==null?"—":String(value)+" "+(currency||"MZN");}
        function dateText(value){
          if(!value)return "—";
          var raw=value.seconds?value.seconds*1000:(value._seconds?value._seconds*1000:value);
          var date=new Date(raw);
          return Number.isNaN(date.getTime())?"—":date.toLocaleString("pt-PT");
        }
        var html="<div class='admin-toolbar'><label class='admin-period-label'><span>Período</span><select id='admin-epay-period'><option value='24h'>Últimas 24 horas</option><option value='7d'>Últimos 7 dias</option><option value='15d'>Últimos 15 dias</option><option value='30d'>Últimos 30 dias</option><option value='year'>Este ano</option><option value='all'>Todo o histórico</option><option value='lastYear'>Ano anterior</option><option value='custom'>Intervalo personalizado</option></select></label></div>";
        if(adminPeriod==="custom")html+="<div class='admin-custom-period'><label>Desde <input id='admin-epay-from' type='date' value='"+esc(adminPeriodFrom)+"'></label><label>Até <input id='admin-epay-to' type='date' value='"+esc(adminPeriodTo)+"'></label><button class='btn' id='admin-epay-apply-period' type='button'>Aplicar período</button></div>";
        html+="<section class='epay-virtual-card' aria-label='Cartão virtual financeiro ESTRADA-JB'>"+
          "<div class='epay-card-heading'><span>ESTRADA·JB</span><span>ePay <i>·</i> FINANCEIRO</span></div>"+
          "<div class='epay-card-chip-row'><span class='epay-card-arrow' aria-hidden='true'>⌃</span><span class='epay-card-chip' aria-hidden='true'><i></i><b></b><em></em></span><svg class='epay-card-contactless' viewBox='0 0 32 32' aria-hidden='true'><path d='M10 10c4 4 4 8 0 12M16 6c7 7 7 13 0 20M22 2c10 10 10 18 0 28'/></svg></div>"+
          "<div class='epay-card-balance'><span>SALDO DISPONÍVEL</span><strong>"+esc(money(balance.available,balance.currency))+"</strong></div>"+
          "<div class='epay-card-footer'><span><small>CONTA</small><b>ESTRADA-JB</b></span><span><small>SINCRONIZAÇÃO</small><b>"+(balance.syncedAt?esc(dateText(balance.syncedAt)):"A aguardar consulta")+"</b></span></div>"+
          "</section>";
        html+="<h3>Movimentação da conta</h3><div class='admin-grid'>"+
          "<article class='admin-metric'><span>Disponível para levantamento</span><strong>"+esc(money(balance.available,balance.currency))+"</strong></article>"+
          "<article class='admin-metric'><span>Em maturação</span><strong>"+esc(money(balance.maturing,balance.currency))+"</strong></article>"+
          "<article class='admin-metric'><span>Em trânsito</span><strong>"+esc(money(balance.inTransit,balance.currency))+"</strong></article></div>";
        html+="<h3>Recebimentos no período · MZN</h3><div class='admin-grid'>"+
          "<article class='admin-metric'><span>Bruto confirmado</span><strong>"+esc(money(revenue.gross,"MT"))+"</strong></article>"+
          "<article class='admin-metric'><span>Taxas ePay reais</span><strong>"+esc(money(revenue.epayFee,"MT"))+"</strong></article>"+
          "<article class='admin-metric'><span>Líquido real</span><strong>"+esc(money(revenue.epayNetAmount,"MT"))+"</strong></article>"+
          "<article class='admin-metric'><span>Pagamentos confirmados</span><strong>"+esc(overview.payments&&overview.payments.confirmedTransactions||0)+"</strong></article>"+
          "<article class='admin-metric'><span>Pagamentos pendentes</span><strong>"+esc(overview.payments&&overview.payments.pendingCreatedInPeriod||0)+"</strong></article>"+
          "<article class='admin-metric'><span>Pagamentos falhados</span><strong>"+esc(overview.payments&&overview.payments.failedCreatedInPeriod||0)+"</strong></article>"+
          "<article class='admin-metric'><span>Reembolsos confirmados</span><strong>"+esc(refunds.transactions||0)+"</strong></article>"+
          "<article class='admin-metric'><span>Valor reembolsado</span><strong>"+esc(money(refunds.gross,"MT"))+"</strong></article>"+
          "<article class='admin-metric'><span>Pagamentos por classificar</span><strong>"+esc(overview.payments&&overview.payments.unclassifiedPaidTransactions||0)+"</strong><small>"+esc(overview.payments&&overview.payments.testPaidTransactions||0)+" testes excluídos</small></article>"+
          "<article class='admin-metric'><span>Pagamentos sem activação</span><strong>"+esc(overview.payments&&overview.payments.unactivatedPaidTransactions||0)+"</strong></article></div>";
        html+="<p class='admin-note'>A evolução diária, a taxa de aprovação e os reembolsos usam apenas transacções comerciais classificadas. Pagamentos Sandbox e registos antigos sem classificação ficam excluídos das receitas e assinalados para reconciliação.</p>";
        if(overview.coverage&&overview.coverage.refundsLimited)html+="<p class='admin-note'>A consulta de reembolsos atingiu o limite de 5.000 registos; o total apresentado é parcial.</p>";
        if(revenue.epayFee==null||revenue.epayNetAmount==null)html+="<p class='admin-note'>Taxas e líquido não estão completos em todos os pagamentos do período. Os campos em falta ficam por reconciliar; não são estimados.</p>";
        if(balance.syncedAt)html+="<p class='admin-note'>Última consulta do saldo: "+esc(dateText(balance.syncedAt))+" · Ambiente: "+esc(balance.environment||"não identificado")+" · Moeda do saldo: "+esc(balance.currency||"MZN")+".</p>";
        else html+="<p class='admin-note'>O saldo ainda não tem uma sincronização confirmada.</p>";
        html+="<section class='admin-epay-sync'><div><h3>Reconciliação com a ePay</h3><p class='admin-note'>Consulta a listagem oficial da ePay, associa as referências locais e actualiza taxa, líquido e saldo quando a API os devolve.</p></div><button class='btn' id='admin-epay-dashboard-sync' type='button'>Actualizar dados</button><div id='admin-epay-dashboard-sync-result' role='status' aria-live='polite'>"+esc(adminEpaySyncNotice)+"</div></section>";
        html+="<h3>Transacções e referências</h3><section class='admin-list-tools' aria-label='Filtros dos recebimentos'>"+
          "<label>Pesquisar<input id='admin-epay-search' type='search' maxlength='100' placeholder='Referência, ID ou UID' value='"+esc(adminEpayFilters.search)+"'></label>"+
          "<label>Estado<select id='admin-epay-status'><option value=''>Todos os estados</option>"+["paid","pending","failed","cancelled"].map(function(value){return "<option value='"+value+"' "+(adminEpayFilters.status===value?"selected":"")+">"+value+"</option>";}).join("")+"</select></label>"+
          "<button class='btn' type='button' id='admin-epay-apply'>Aplicar filtros</button><button class='btn sec' type='button' id='admin-epay-clear'>Limpar</button></section>";
        var rows=items.map(function(item){
          return "<tr><td>"+esc(dateText(item.paidAt||item.createdAt))+"</td><td>"+esc(item.externalReference||item.transactionId||"—")+"</td><td>"+esc(money(item.amount,item.currency))+"</td><td>"+esc(money(item.providerFee,item.currency))+"</td><td>"+esc(money(item.providerNetAmount,item.currency))+"</td><td>"+esc(item.status||"—")+"</td></tr>";
        }).join("");
        html+=items.length?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Data</th><th>Referência</th><th>Bruto</th><th>Taxa</th><th>Líquido</th><th>Estado</th></tr></thead><tbody>"+rows+"</tbody></table></div>":"<p class='admin-empty'>Não existem transacções para os filtros seleccionados.</p>";
        html+="<div class='admin-pagination'><button class='btn sec' type='button' id='admin-epay-prev' "+(!adminEpayCursorStack.length?"disabled":"")+">Página anterior</button><span>Até 25 registos por página · "+esc(page.scanned||items.length)+" registos consultados</span><button class='btn sec' type='button' id='admin-epay-next' "+(!page.hasMore?"disabled":"")+">Página seguinte</button></div>";
        html+="<button class='btn sec' type='button' id='admin-epay-csv'>Exportar página CSV</button>";
        destino.innerHTML=html;
        var periodSelect=destino.querySelector("#admin-epay-period");
        if(periodSelect){periodSelect.value=adminPeriod;periodSelect.addEventListener("change",function(){
          adminPeriod=this.value;adminEpayCursor=null;adminEpayCursorStack=[];
          if(adminPeriod==="custom"&&(!adminPeriodFrom||!adminPeriodTo)){var today=new Date(),from=new Date(today.getTime()-29*86400000);adminPeriodFrom=from.toISOString().slice(0,10);adminPeriodTo=today.toISOString().slice(0,10);}
          carregarModuloAdmin(token,true);
        });}
        var applyPeriod=destino.querySelector("#admin-epay-apply-period");
        if(applyPeriod)applyPeriod.addEventListener("click",function(){
          var from=destino.querySelector("#admin-epay-from").value,to=destino.querySelector("#admin-epay-to").value;
          if(!from||!to||from>to){applyPeriod.insertAdjacentHTML("afterend","<span class='admin-note' role='alert'>Indica um intervalo válido.</span>");return;}
          adminPeriodFrom=from;adminPeriodTo=to;adminEpayCursor=null;adminEpayCursorStack=[];carregarModuloAdmin(token,true);
        });
        destino.querySelector("#admin-epay-apply").addEventListener("click",function(){
          adminEpayFilters={search:destino.querySelector("#admin-epay-search").value.trim(),status:destino.querySelector("#admin-epay-status").value};
          adminEpayCursor=null;adminEpayCursorStack=[];carregarModuloAdmin(token,true);
        });
        destino.querySelector("#admin-epay-clear").addEventListener("click",function(){adminEpayFilters={search:"",status:""};adminEpayCursor=null;adminEpayCursorStack=[];carregarModuloAdmin(token,true);});
        destino.querySelector("#admin-epay-next").addEventListener("click",function(){if(page.nextCursor){adminEpayCursorStack.push(adminEpayCursor);adminEpayCursor=page.nextCursor;carregarModuloAdmin(token);}});
        destino.querySelector("#admin-epay-prev").addEventListener("click",function(){if(adminEpayCursorStack.length){adminEpayCursor=adminEpayCursorStack.pop()||null;carregarModuloAdmin(token);}});
        destino.querySelector("#admin-epay-csv").addEventListener("click",function(){
          function cell(value){var v=value==null?"":String(value);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';}
          var csv=[["Data","Referência ESTRADA-JB","ID ePay","Método","Valor","Moeda","Estado","Taxa","Líquido"]].concat(items.map(function(item){return [dateText(item.paidAt||item.createdAt),item.externalReference,item.providerPaymentId,item.paymentType,item.amount,item.currency,item.status,item.providerFee,item.providerNetAmount];})).map(function(row){return row.map(cell).join(";");}).join("\r\n");
          var blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),link=document.createElement("a");
          link.href=url;link.download="estrada-jb-epay-recebimentos.csv";document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
        });
        var syncButton=destino.querySelector("#admin-epay-dashboard-sync");
        syncButton.addEventListener("click",function(){
          var output=destino.querySelector("#admin-epay-dashboard-sync-result"),cursor="",totals={checked:0,synced:0,financial:0,unmatched:0,failed:0};
          syncButton.disabled=true;syncButton.textContent="A sincronizar...";if(output)output.textContent="A consultar a ePay...";
          function runBatch(){
            return fetch(apiUrl("/api/admin/epay-sync"),{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify(cursor?{starting_after:cursor}:{})})
            .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
            .then(function(result){
              if(!result.ok)throw new Error(result.data.error||"Falha na sincronização.");
              var data=result.data;["checked","synced","financial","unmatched","failed"].forEach(function(key){totals[key]+=Number(data[key]||0);});
              if(data.hasMore){if(!data.nextCursor||data.nextCursor===cursor)throw new Error("Cursor ePay inválido.");cursor=data.nextCursor;if(output)output.textContent="Verificados: "+totals.checked+" · a continuar...";return runBatch();}
              var message="Concluído · Verificados: "+totals.checked+" · associados: "+totals.synced+" · taxas/líquidos actualizados: "+totals.financial+" · sem correspondência: "+totals.unmatched+" · falhas: "+totals.failed;if(data.balanceError)message+=" · Saldo: "+data.balanceError;
              adminEpaySyncNotice=message;if(output)output.textContent=message;carregarModuloAdmin(token,true);
            });
          }
          runBatch().catch(function(error){var message="Sincronização interrompida: "+error.message;adminEpaySyncNotice=message;if(output)output.textContent=message;}).finally(function(){syncButton.disabled=false;syncButton.textContent="Actualizar dados";});
        });
      }).catch(function(error){destino.innerHTML="<p class='admin-empty'>"+esc(error.message)+"</p>";});
      return;
    }
    if(adminModule==="subscription-finance"){
      destino.innerHTML="<h2>Receitas de assinaturas</h2><p class='admin-note'>A consultar pagamentos de assinaturas confirmados...</p>";
      fetch(apiUrl(queryPeriodoAdmin("/api/admin/overview")),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
      .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Não foi possível consultar as receitas de assinaturas.");
        var finance=result.data.subscriptionRevenue||{};
        function mt(value){return value==null?"Não disponível":String(value)+" MT";}
        var planRows=(finance.byPlan||[]).map(function(row){return "<tr><td>"+esc(row.planName)+"</td><td>"+esc(row.transactions)+"</td><td>"+esc(mt(row.gross))+"</td><td>"+esc(mt(row.fee))+"</td><td>"+esc(mt(row.net))+"</td></tr>";}).join("");
        var comparison=finance.grossComparison&&finance.grossComparison.percentage!==null
          ?(finance.grossComparison.percentage>0?"+":"")+String(finance.grossComparison.percentage)+"% face ao período anterior"
          :"Sem base comparável no período anterior.";
        var html="<div class='admin-toolbar'><label class='admin-period-label'><span>Período</span><select id='admin-subscription-period'><option value='24h'>Últimas 24 horas</option><option value='7d'>Últimos 7 dias</option><option value='15d'>Últimos 15 dias</option><option value='30d'>Últimos 30 dias</option><option value='year'>Este ano</option><option value='all'>Todo o histórico</option><option value='lastYear'>Ano anterior</option><option value='custom'>Intervalo personalizado</option></select></label><button class='btn' type='button' id='admin-subscription-refresh'>Actualizar dados</button><span class='admin-note' id='admin-subscription-refresh-result' role='status' aria-live='polite'>"+esc(adminEpaySyncNotice)+"</span></div>";
        if(adminPeriod==="custom")html+="<div class='admin-custom-period'><label>Desde <input id='admin-subscription-from' type='date' value='"+esc(adminPeriodFrom)+"'></label><label>Até <input id='admin-subscription-to' type='date' value='"+esc(adminPeriodTo)+"'></label><button class='btn' id='admin-subscription-apply' type='button'>Aplicar período</button></div>";
        html+="<div class='admin-grid'>"+
          "<article class='admin-metric'><span>Receita bruta confirmada</span><strong>"+esc(mt(finance.gross))+"</strong><small>"+esc(finance.transactions||0)+" pagamentos · "+esc(comparison)+"</small></article>"+
          "<article class='admin-metric'><span>Taxas ePay registadas</span><strong>"+esc(mt(finance.fee))+"</strong></article>"+
          "<article class='admin-metric'><span>Valor líquido confirmado</span><strong>"+esc(mt(finance.net))+"</strong></article>"+
          "<article class='admin-metric'><span>Transacções confirmadas</span><strong>"+esc(finance.transactions||0)+"</strong><small>Moeda: "+esc(finance.currency||"MZN")+"</small></article></div>";
        html+="<h3>Receita por plano</h3>"+(planRows?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Plano</th><th>Pagamentos</th><th>Bruto</th><th>Taxas ePay</th><th>Líquido</th></tr></thead><tbody>"+planRows+"</tbody></table></div>":"<p class='admin-empty'>Ainda não existem pagamentos de assinaturas confirmados neste período.</p>");
        var yearRows=(finance.byYear||[]).map(function(row){return "<tr><td>"+esc(row.year)+"</td><td>"+esc(row.transactions)+"</td><td>"+esc(mt(row.gross))+"</td><td>"+esc(mt(row.fee))+"</td><td>"+esc(mt(row.net))+"</td></tr>";}).join("");
        html+="<h3>Pagamentos por ano</h3>"+(yearRows?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Ano</th><th>Pagamentos</th><th>Bruto</th><th>Taxas</th><th>Líquido</th></tr></thead><tbody>"+yearRows+"</tbody></table></div>":"<p class='admin-empty'>Sem pagamentos com data confirmada neste período.</p>");
        if(finance.fee==null||finance.net==null)html+="<p class='admin-note'>Taxas e valores líquidos só são apresentados quando todos os pagamentos do período têm os campos reais devolvidos pela ePay. Não é aplicada uma percentagem estimada.</p>";
        if(finance.unclassifiedCommercialTransactions||finance.unactivatedTransactions||finance.testTransactions)html+="<p class='admin-note'>Excluídos da receita: "+esc(finance.testTransactions||0)+" pagamentos de teste, "+esc(finance.unclassifiedCommercialTransactions||0)+" sem classe comercial e "+esc(finance.unactivatedTransactions||0)+" ainda sem subscrição activada.</p>";
        html+="<p class='admin-note'>Os valores representam pagamentos de assinatura confirmados e activados. Pagamentos pendentes, falhados ou cancelados não entram na receita bruta confirmada.</p>";
        html+="<button class='btn sec' type='button' id='admin-subscription-csv'>Exportar resumo CSV</button>";
        destino.innerHTML=html;
        var refreshFinance=destino.querySelector("#admin-subscription-refresh");
        if(refreshFinance)refreshFinance.addEventListener("click",function(){
          var output=destino.querySelector("#admin-subscription-refresh-result");
          refreshFinance.disabled=true;refreshFinance.textContent="A actualizar...";
          sincronizarEpayCompleto(token,function(message){if(output)output.textContent=message;}).then(function(totals){
            adminEpaySyncNotice=(totals.failed||totals.unmatched||totals.balanceError?"Actualizado com avisos":"Actualizado")+" · Verificados: "+totals.checked+" · associados: "+totals.synced+" · taxas/líquidos actualizados: "+totals.financial+" · sem correspondência: "+totals.unmatched+" · falhas: "+totals.failed+(totals.balanceError?" · Saldo: "+totals.balanceError:"");
            carregarModuloAdmin(token,true);
          }).catch(function(error){
            adminEpaySyncNotice="Não foi possível actualizar: "+error.message;
            if(output)output.textContent=adminEpaySyncNotice;
            refreshFinance.disabled=false;refreshFinance.textContent="Actualizar dados";
          });
        });
        var periodSelect=destino.querySelector("#admin-subscription-period");
        if(periodSelect){periodSelect.value=adminPeriod;periodSelect.addEventListener("change",function(){
          adminPeriod=this.value;
          if(adminPeriod==="custom"&&(!adminPeriodFrom||!adminPeriodTo)){
            var today=new Date(),from=new Date(today.getTime()-29*86400000);
            adminPeriodFrom=from.toISOString().slice(0,10);adminPeriodTo=today.toISOString().slice(0,10);
          }
          carregarModuloAdmin(token,true);
        });}
        var apply=destino.querySelector("#admin-subscription-apply");
        if(apply)apply.addEventListener("click",function(){
          var from=destino.querySelector("#admin-subscription-from").value,to=destino.querySelector("#admin-subscription-to").value;
          if(!from||!to||from>to){apply.insertAdjacentHTML("afterend","<span class='admin-note' role='alert'>Indica um intervalo válido.</span>");return;}
          adminPeriodFrom=from;adminPeriodTo=to;carregarModuloAdmin(token,true);
        });
        var csv=destino.querySelector("#admin-subscription-csv");
        if(csv)csv.addEventListener("click",function(){
          function cell(value){var v=value==null?"":String(value);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';}
          var rows=[["Indicador","Valor"],["Receita bruta",finance.gross],["Taxas ePay",finance.fee],["Líquido",finance.net],["Transacções",finance.transactions]];
          (finance.byPlan||[]).forEach(function(row){rows.push(["Plano "+row.planName+" · bruto",row.gross]);});
          var content=rows.map(function(row){return row.map(cell).join(";");}).join("\r\n");
          var blob=new Blob(["\uFEFF"+content],{type:"text/csv;charset=utf-8"});
          var url=URL.createObjectURL(blob),link=document.createElement("a");
          link.href=url;link.download="estrada-jb-receitas-assinaturas.csv";
          document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
        });
      }).catch(function(error){destino.innerHTML="<p class='admin-empty'>"+esc(error.message)+"</p>";});
      return;
    }
    if(adminModule==="reports"){
      destino.innerHTML="<h2>Relatórios operacionais</h2><p class='admin-note'>A preparar o relatório...</p>";
      fetch(apiUrl(queryPeriodoAdmin("/api/admin/overview")),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
      .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Não foi possível gerar o relatório.");
        var d=result.data,u=d.users||{},p=d.payments||{},sub=d.subscriptions||{};
        var rows=[["Utilizadores registados",u.totalRegisteredWithTimestamp],["Assinaturas activas",sub.activeNow],["Pagamentos confirmados",p.confirmedTransactions],["Pagamentos pendentes",p.pendingCreatedInPeriod],["Pagamentos falhados",p.failedCreatedInPeriod]];
        if(u.newRegistrations)rows.splice(1,0,["Novos registos no período",u.newRegistrations]);
        destino.innerHTML="<h2>Relatório operacional</h2><p class='admin-note'>Período: "+esc(adminPeriod==="custom"?adminPeriodFrom+" a "+adminPeriodTo:adminPeriod)+" · Valores extraídos dos registos disponíveis na ESTRADA-JB. Este relatório não substitui a reconciliação financeira com a ePay.</p><div class='admin-table-wrap'><table class='admin-table'><thead><tr><th>Indicador</th><th>Valor</th></tr></thead><tbody>"+rows.map(function(row){return "<tr><td>"+esc(row[0])+"</td><td>"+esc(row[1]==null?"—":row[1])+"</td></tr>";}).join("")+"</tbody></table></div><button class='btn' type='button' id='admin-report-csv'>Exportar relatório CSV</button>";
        destino.querySelector("#admin-report-csv").addEventListener("click",function(){
          function cell(value){var v=value==null?"":String(value);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';}
          var csv=[["Indicador","Valor"]].concat(rows).map(function(row){return row.map(cell).join(";");}).join("\r\n");
          var blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"});
          var url=URL.createObjectURL(blob),link=document.createElement("a");
          link.href=url;link.download="estrada-jb-relatorio-"+(adminPeriod==="custom"?adminPeriodFrom+"-"+adminPeriodTo:adminPeriod)+".csv";
          document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
        });
      }).catch(function(error){destino.innerHTML="<p class='admin-empty'>"+esc(error.message)+"</p>";});
      return;
    }
    if(["users","subscriptions","payments"].indexOf(adminModule)===-1){destino.innerHTML="";return;}
    if(resetar){adminListCursor=null;adminListCursorStack=[];}
    adminListToken=token;
    var titulos={users:"Utilizadores",subscriptions:"Assinaturas",payments:"Pagamentos"};
    var query="/api/admin/list?resource="+encodeURIComponent(adminModule)+"&limit=25";
    if(adminListCursor)query+="&cursor="+encodeURIComponent(adminListCursor);
    if(adminListFilters.search)query+="&search="+encodeURIComponent(adminListFilters.search);
    if(adminListFilters.status)query+="&status="+encodeURIComponent(adminListFilters.status);
    if(adminListFilters.plan)query+="&plan="+encodeURIComponent(adminListFilters.plan);
    if(adminListFilters.from)query+="&from="+encodeURIComponent(adminListFilters.from+"T00:00:00.000Z");
    if(adminListFilters.to)query+="&to="+encodeURIComponent(adminListFilters.to+"T23:59:59.999Z");
    destino.innerHTML="<h2>"+titulos[adminModule]+"</h2><p class='admin-note'>A carregar registos...</p>";
    fetch(apiUrl(query),{headers:{Authorization:"Bearer "+token},credentials:"same-origin"})
      .then(function(response){return response.json().then(function(data){return {ok:response.ok,data:data};});})
      .then(function(result){
        if(!result.ok)throw new Error(result.data.error||"Consulta recusada.");
        var items=result.data.items||[];
        var controls="<section class='admin-list-tools' aria-label='Pesquisa e filtros'>"+
          "<label>Pesquisar<input id='admin-list-search' type='search' maxlength='100' placeholder='Nome, email, UID, referência...' value='"+esc(adminListFilters.search)+"'></label>"+
          (adminModule!=="users"?"<label>Estado<select id='admin-list-status'><option value=''>Todos os estados</option>"+
          ["active","paid","pending","creating","failed","cancelled","expired"].map(function(v){return "<option value='"+v+"' "+(adminListFilters.status===v?"selected":"")+">"+v+"</option>";}).join("")+"</select></label>":"")+
          (adminModule!=="users"?"<label>Plano<input id='admin-list-plan' type='search' maxlength='60' placeholder='Código do plano' value='"+esc(adminListFilters.plan)+"'></label>":"")+
          "<label>Desde<input id='admin-list-from' type='date' value='"+esc(adminListFilters.from)+"'></label>"+
          "<label>Até<input id='admin-list-to' type='date' value='"+esc(adminListFilters.to)+"'></label>"+
          "<button class='btn' type='button' id='admin-list-apply'>Aplicar filtros</button>"+
          "<button class='btn sec' type='button' id='admin-list-clear'>Limpar</button></section>";
        var headers=adminModule==="users"?["Utilizador","Email","Telefone","Registado","Detalhes"]:
          adminModule==="subscriptions"?["Utilizador","Plano","Estado","Início","Fim","Tolerância","Detalhes"]:
          ["Transacção","Utilizador","Plano","Valor","Moeda","Estado","Referência","Pago em","Detalhes"];
        var rows=items.map(function(item,index){
          var cells=adminModule==="users"?[item.displayName||"—",item.email||"—",item.phone||"—",item.createdAt]:
            adminModule==="subscriptions"?[item.uid,item.planName||item.planCode||"—",item.status,item.startsAt,item.endsAt,item.graceUntil]:
            [item.transactionId,item.uid,item.planName||item.planCode||"—",item.amount,item.currency,item.status,item.externalReference,item.paidAt];
          var detail="<details class='admin-record-detail'><summary>Ver detalhes</summary><dl>"+Object.keys(item).map(function(k){
            var v=item[k]; if(v&&typeof v==="object"&&v.seconds)v=new Date(v.seconds*1000).toLocaleString("pt-PT");
            else if(v&&typeof v==="object")v=JSON.stringify(v);
            return "<dt>"+esc(k)+"</dt><dd>"+esc(v==null?"—":v)+"</dd>";
          }).join("")+"</dl></details>";
          return "<tr>"+cells.map(function(v){if(v&&typeof v==="object"&&v.seconds)v=new Date(v.seconds*1000).toLocaleString("pt-PT");else if(v&&typeof v==="object")v=JSON.stringify(v);return "<td>"+esc(v==null?"—":v)+"</td>";}).join("")+"<td>"+detail+"</td></tr>";
        }).join("");
        var empty=items.length?"":"<p class='admin-empty'>Não foram encontrados registos com estes critérios.</p>";
        var table=items.length?"<div class='admin-table-wrap'><table class='admin-table'><thead><tr>"+headers.map(function(h){return "<th>"+h+"</th>";}).join("")+"</tr></thead><tbody>"+rows+"</tbody></table></div>":"";
        var nav="<div class='admin-pagination'><button class='btn sec' type='button' id='admin-list-prev' "+(!adminListCursorStack.length?"disabled":"")+">Página anterior</button><span>25 registos por página</span><button class='btn sec' type='button' id='admin-list-next' "+(!result.data.hasMore?"disabled":"")+">Página seguinte</button></div>";
        var warning=result.data.scanLimitReached?"<p class='admin-note'>A pesquisa atingiu o limite de segurança de leitura. Refina os filtros para continuar.</p>":"";
        destino.innerHTML="<h2>"+titulos[adminModule]+"</h2>"+controls+empty+table+nav+warning;
        destino.querySelector("#admin-list-apply").addEventListener("click",function(){
          adminListFilters={search:destino.querySelector("#admin-list-search").value.trim(),status:adminModule==="users"?"":destino.querySelector("#admin-list-status").value,plan:adminModule==="users"?"":destino.querySelector("#admin-list-plan").value.trim(),from:destino.querySelector("#admin-list-from").value,to:destino.querySelector("#admin-list-to").value};
          carregarModuloAdmin(token,true);
        });
        destino.querySelector("#admin-list-clear").addEventListener("click",function(){adminListFilters={search:"",status:"",plan:"",from:"",to:""};carregarModuloAdmin(token,true);});
        destino.querySelector("#admin-list-next").addEventListener("click",function(){if(result.data.nextCursor){adminListCursorStack.push(adminListCursor);adminListCursor=result.data.nextCursor;carregarModuloAdmin(token);}});
        destino.querySelector("#admin-list-prev").addEventListener("click",function(){if(adminListCursorStack.length){adminListCursor=adminListCursorStack.pop()||null;carregarModuloAdmin(token);}});
      }).catch(function(error){destino.innerHTML="<p class='admin-empty'>"+esc(error.message)+"</p>";});
  }
  function inicio() {
    var h = historico(), ult = h.length ?
      "<div class='card'><h2>Último exame</h2><p>Exame " + esc(h[0].n) +
      ": " + esc(h[0].certas) + " certas em " + esc(h[0].total) +
      " (" + nota(h[0].nota) + ").</p></div>" : "";
    app.innerHTML = "<h1>" + esc(A.slogan) + "</h1>" +
      "<p>Acede a " + esc(A.totalExames) + " exames, cada um com " +
      esc(A.perguntasPorExame) + " perguntas.</p>" +
      "<p><a class='btn' href='#/exames'>Ver exames</a> " +
      "<a class='btn sec' href='#/planos'>Planos</a> " +
      "<a class='btn sec' href='#/planos-payted'>Ver planos</a></p>" + ult;

  }
  function catalogo() {
    var html = "<h1>Exames</h1><p>Os " + esc(A.gratuitos) +
      " primeiros exames são gratuitos. Os Exames 4–25 exigem um plano Básico ou Completo; os Exames 26–51 exigem um plano Completo.</p>" +
      adSlotHTML("catalogo-superior") + "<div class='grelha'>";
    for (var n = 1; n <= Number(A.totalExames || 0); n++) {
      var pronto = Array.isArray(EX[n]), livre = pronto && temAcesso(n);
      var aVerificar = pronto && authUser && !subscriptionReady && n > Number(A.gratuitos || 0);
      var rotulo = !pronto ? "Em preparação" : (n > 51 ? "Não disponível" :
        (n <= Number(A.gratuitos || 0) ? "Grátis" :
          (aVerificar ? "A verificar o plano..." :
            (livre ? "Desbloqueado pelo plano" : "Bloqueado — requer plano"))));
      var destino = pronto ? "#/exame/" + n : "#/exames";
      html += "<a class='sim " + (livre ? "livre" : "bloq") + "' href='" + destino +
        "'><b>Exame " + n + "</b><small>" + rotulo + "</small></a>";
      if (n === 24) {
        var anuncioIntermedio = adSlotHTML("catalogo-entre-exames");
        if (anuncioIntermedio) html += "</div><div class='catalogo-anuncio-intervalo'>" + anuncioIntermedio + "</div><div class='grelha'>";
      }
    }
    app.innerHTML = html + "</div>" + adSlotHTML("catalogo-inferior") + adSlotHTML("catalogo-hilltop-300x250") + adSlotHTML("catalogo-hilltop-300x250-segundo");
    montarAnuncios();
  }
  function planos(fornecedor) {
    fornecedor = fornecedor === "payted" ? "payted" : "epay";
    app.innerHTML = adSlotHTML("planos-superior") +
      "<section id='assinaturas-app' class='assinaturas-pagina' aria-label='Planos de assinatura'></section>" +
      adSlotHTML("planos-inferior");
    if (typeof window.renderizarPlanosEstrada === "function") {
      window.renderizarPlanosEstrada(fornecedor);
      montarAnuncios();
    } else app.innerHTML = "<h1>Planos</h1><div class='aviso'>Não foi possível carregar os planos.</div>";
  }

  var pdfJsCarregamento = null;
  function carregarPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfJsCarregamento) return pdfJsCarregamento;
    pdfJsCarregamento = new Promise(function (resolve, reject) {
      var origens = [
        "/vendor/pdfjs/pdf.min.js",
        "/vendor/pdfjs-fallback/pdf.min.js"
      ];
      var indice = 0;
      function tentarProximaOrigem() {
        if (window.pdfjsLib) return resolve(window.pdfjsLib);
        if (indice >= origens.length) {
          pdfJsCarregamento = null;
          return reject(new Error("Não foi possível carregar o leitor PDF.js pelos servidores integrados da ESTRADA-JB."));
        }
        var script = document.createElement("script");
        var limiteCarga = window.setTimeout(function () {
          script.onerror = null;
          script.onload = null;
          script.remove();
          indice += 1;
          tentarProximaOrigem();
        }, 12000);
        script.src = origens[indice];
        script.async = true;
        script.onload = function () {
          window.clearTimeout(limiteCarga);
          if (window.pdfjsLib) {
            window.__estradaPdfWorkerSrc = origens[indice].replace("pdf.min.js", "pdf.worker.min.js");
            resolve(window.pdfjsLib);
          }
          else {
            script.remove();
            indice += 1;
            tentarProximaOrigem();
          }
        };
        script.onerror = function () {
          window.clearTimeout(limiteCarga);
          script.remove();
          indice += 1;
          tentarProximaOrigem();
        };
        document.head.appendChild(script);
      }
      tentarProximaOrigem();
    });
    return pdfJsCarregamento;
  }

  function documento(titulo, descricao, ficheiro) {
    var caminho = ficheiro === "sinais.pdf"
      ? "/public/documentos/sinais-de-transito-otimizado.pdf"
      : "/original/referencia/" + ficheiro;
    app.innerHTML =
      "<section class='documento-pagina' aria-label='" + esc(titulo) + "'>" +
        "<header class='documento-toolbar'>" +
          "<a class='documento-voltar' href='#/exames' aria-label='Voltar ao catálogo' title='Voltar'>" +
            "<svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'><path d='M19 12H5m7 7-7-7 7-7'/></svg>" +
          "</a>" +
          "<h1>" + esc(titulo) + "</h1>" +
          "<button class='documento-download' type='button' data-action='documento-download' data-ficheiro='" + esc(ficheiro) +
            "' aria-label='Descarregar PDF' title='Descarregar PDF'>" +
            "<svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'><path d='M12 3v12m-5-5 5 5 5-5M4 19v2h16v-2'/></svg>" +
          "</button>" +
        "</header>" +
        adSlotHTML(ficheiro === "sinais.pdf" ? "sinais-transito-cabecalho" : "codigo-estrada-cabecalho") +\n        (window.ESTRADA_ADS && window.ESTRADA_ADS.referralHTML ? window.ESTRADA_ADS.referralHTML(ficheiro === "sinais.pdf" ? "sinais-referencia" : "codigo-referencia") : "") +
        "<div class='pdf-estado' role='status' aria-live='polite'>A preparar o documento...</div>" +
        
        "<div class='pdf-paginas' aria-label='Páginas do documento'></div>" +
        "<noscript>É necessário activar JavaScript para visualizar este documento.</noscript>" +
      "</section>";
    montarAnuncios();
    // GER-031: os Sinais são mostrados como imagens leves (69 páginas WebP, carregadas à medida
    // que se desce), sem processar o PDF no telemóvel. Se as imagens falharem, recorre ao PDF.js.
    if (ficheiro === "sinais.pdf") renderizarPaginasSinais(caminho);
    else renderizarDocumentoPdf(caminho);
  }

  function renderizarPaginasSinais(caminhoPdf) {
    var estadoPdf = app.querySelector(".pdf-estado");
    var paginas = app.querySelector(".pdf-paginas");
    if (!paginas) return;
    var total = 69, carregadas = 0, falhou = false;
    function actualizarEstado() {
      if (estadoPdf && estadoPdf.isConnected) estadoPdf.textContent = "Sinais de Trânsito · " + total + " páginas";
    }
    for (var n = 1; n <= total; n++) {
      var img = document.createElement("img");
      img.className = "pdf-pagina pdf-pagina-img";
      img.src = "/public/documentos/sinais/pagina-" + (n < 10 ? "0" + n : n) + ".webp";
      img.width = 1241;
      img.height = 1754;
      img.alt = "Sinais de Trânsito, página " + n + " de " + total;
      img.decoding = "async";
      if (n > 1) img.loading = "lazy";
      img.onload = function () {
        carregadas += 1;
        if (carregadas === 1) actualizarEstado();
      };
      img.onerror = function () {
        if (falhou || carregadas > 0 || !paginas.isConnected) return;
        falhou = true;
        paginas.innerHTML = "";
        if (estadoPdf) estadoPdf.textContent = "A abrir o documento pelo leitor PDF...";
        renderizarDocumentoPdf(caminhoPdf);
      };
      paginas.appendChild(img);
    }
  }

  function renderizarDocumentoPdf(caminho) {
    var estadoPdf = app.querySelector(".pdf-estado");
    var paginas = app.querySelector(".pdf-paginas");
    if (!paginas) return;

    function fallbackNativo(mensagem) {
      if (estadoPdf) estadoPdf.textContent = mensagem || "A abrir o visualizador PDF do navegador...";
      paginas.innerHTML = "<object class='pdf-nativo' data='" + caminho +
        "#toolbar=1&navpanes=0' type='application/pdf' aria-label='Documento PDF'>" +
        "<iframe class='pdf-nativo' src='" + caminho +
        "#toolbar=1' title='Documento PDF'></iframe></object>";
      // O leitor alternativo permanece incorporado na área do documento.
      // Não encaminhar o utilizador para um separador externo.
    }

    // O leitor só é descarregado quando o utilizador abre um dos documentos.
    carregarPdfJs().then(function () {
      if (!paginas.isConnected) return null;
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        window.__estradaPdfWorkerSrc || "/vendor/pdfjs/pdf.worker.min.js";
      var tarefaPdf = window.pdfjsLib.getDocument({
        url: caminho,
        rangeChunkSize: 262144,
        disableAutoFetch: true,
        disableStream: false,
        disableRange: false
      });
      // GER-031: o limite deixa de ser um tempo total fixo (em ligações móveis lentas o
      // descarregamento legítimo ultrapassa 15 s). Só se desiste quando NÃO há progresso
      // durante 30 s; enquanto chegarem bytes, mostra-se a percentagem ao utilizador.
      return new Promise(function (resolve, reject) {
        var terminou = false;
        var limite = null;
        function armar() {
          if (limite) window.clearTimeout(limite);
          limite = window.setTimeout(function () {
            if (terminou) return;
            terminou = true;
            if (tarefaPdf && typeof tarefaPdf.destroy === "function") {
              tarefaPdf.destroy().catch(function () {});
            }
            reject(new Error("Sem progresso no carregamento do PDF durante 30 s (" + ultimoProgresso + "); a usar o visualizador nativo."));
          }, 30000);
        }
        var ultimoProgresso = "nenhum byte recebido";
        tarefaPdf.onProgress = function (p) {
          if (terminou || !p) return;
          ultimoProgresso = (p.loaded || 0) + " de " + (p.total || "?") + " bytes";
          if (estadoPdf && estadoPdf.isConnected) {
            estadoPdf.textContent = p.total ? "A descarregar o documento… " + Math.min(100, Math.round(p.loaded * 100 / p.total)) + "%" : "A descarregar o documento…";
          }
          armar();
        };
        armar();
        tarefaPdf.promise.then(function (pdf) {
          if (terminou) return;
          terminou = true;
          window.clearTimeout(limite);
          resolve(pdf);
        }).catch(function (erro) {
          if (terminou) return;
          terminou = true;
          window.clearTimeout(limite);
          reject(erro);
        });
      });
    }).then(function (pdf) {
      if (!pdf || !paginas.isConnected) return;
      var largura = Math.max(240, Math.min((paginas.clientWidth || window.innerWidth || 360) - 20, 900));
      var escalaDispositivo = Math.min(window.devicePixelRatio || 1, 1.5);

      function renderPagina(numero) {
        if (!paginas.isConnected) return Promise.resolve();
        return pdf.getPage(numero).then(function (pagina) {
          if (!paginas.isConnected) return;
          var base = pagina.getViewport({ scale: 1 });
          var escala = Math.max(.5, largura / base.width);
          var viewport = pagina.getViewport({ scale: escala });
          var canvas = document.createElement("canvas");
          canvas.className = "pdf-pagina";
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", "Página " + numero + " de " + pdf.numPages);
          canvas.width = Math.floor(viewport.width * escalaDispositivo);
          canvas.height = Math.floor(viewport.height * escalaDispositivo);
          canvas.style.width = Math.floor(viewport.width) + "px";
          canvas.style.height = Math.floor(viewport.height) + "px";
          paginas.appendChild(canvas);
          var contexto = canvas.getContext("2d", { alpha: false });
          return pagina.render({
            canvasContext: contexto,
            viewport: viewport,
            transform: escalaDispositivo === 1 ? null : [escalaDispositivo, 0, 0, escalaDispositivo, 0, 0]
          }).promise;
        });
      }

      // Primeiro mostra a página inicial; as restantes são processadas em segundo plano,
      // uma de cada vez, sem bloquear a leitura nem criar todos os canvases de imediato.
      if (estadoPdf) estadoPdf.textContent = "A preparar a primeira página...";
      return renderPagina(1).then(function () {
        if (!paginas.isConnected) return;
        if (estadoPdf) estadoPdf.textContent = "Página 1 de " + pdf.numPages + " · a carregar restantes páginas…";
        function carregarSeguinte(numero) {
          if (!paginas.isConnected || numero > pdf.numPages) {
            if (estadoPdf && estadoPdf.isConnected) estadoPdf.textContent = "Documento pronto · " + pdf.numPages + " página(s).";
            return;
          }
          window.setTimeout(function () {
            renderPagina(numero).then(function () {
              if (estadoPdf && estadoPdf.isConnected) {
                estadoPdf.textContent = "Página " + numero + " de " + pdf.numPages + " · a carregar restantes páginas…";
              }
              carregarSeguinte(numero + 1);
            }).catch(function (erro) {
              console.error("Falha ao renderizar página PDF " + numero + ":", erro);
              if (estadoPdf && estadoPdf.isConnected) estadoPdf.textContent =
                "A página " + numero + " não pôde ser processada. Podes continuar a consultar as páginas já carregadas ou abrir o PDF no navegador.";
            });
          }, 0);
        }
        carregarSeguinte(2);
      });
    }).catch(function (erro) {
      console.error("Falha ao abrir PDF:", erro);
      if (paginas && paginas.isConnected) {
        paginas.innerHTML = "";
        if (estadoPdf) estadoPdf.textContent = "Não foi possível iniciar o leitor PDF integrado: " + (erro && erro.message ? erro.message : "erro desconhecido") + ". Tenta novamente mais tarde.";
      }
    });
  }

  function descarregarDocumento(ficheiro, botao) {
    var destinos = {
      "codigodeestrada.pdf": "/downloads/codigo-da-estrada.pdf",
      "sinais.pdf": "/downloads/sinais-de-transito.pdf"
    };
    var destino = destinos[ficheiro];
    if (!destino || !botao) return;
    var estadoPdf = app.querySelector(".pdf-estado");
    var link = document.createElement("a");
    link.href = destino;
    link.download = ficheiro;
    link.style.display = "none";
    link.setAttribute("aria-hidden", "true");
    document.body.appendChild(link);
    if (estadoPdf) estadoPdf.textContent = "A solicitar o download de " +
      (ficheiro === "codigodeestrada.pdf" ? "Código da Estrada" : "Sinais de Trânsito") + "...";
    botao.classList.add("download-accionado");
    botao.setAttribute("aria-label", "Download solicitado");
    link.click();
    link.remove();
    window.setTimeout(function () {
      botao.classList.remove("download-accionado");
      botao.setAttribute("aria-label", "Descarregar PDF");
      if (estadoPdf && estadoPdf.isConnected) {
        estadoPdf.textContent = "Se o download não começou automaticamente, verifica as transferências do navegador.";
      }
    }, 1800);
  }
  function codigoDaEstrada() {
    documento("Código da Estrada", "Consulta o documento do Código da Estrada.", "codigodeestrada.pdf");
  }

  function sinaisDeTransito() {
    documento("Sinais de Trânsito", "Consulta os sinais de trânsito e a respectiva sinalização.", "sinais.pdf");
  }
  function iniciar(n) {
    if (!n || n < 1 || n > Number(A.totalExames || 0)) return catalogo();
    if (!authReady) { app.innerHTML = "<p>A carregar...</p>"; return; }
    if (!authAvailable) {
      app.innerHTML = "<h1>Exame " + n + "</h1><div class='card aviso'>Não foi possível ligar ao serviço de autenticação. O exame não foi iniciado.</div><p><a class='btn sec' href='#/exames'>Voltar aos exames</a></p>";
      return;
    }
    if (!authUser) {
      try { localStorage.setItem("estrada.exame.pendente", String(n)); } catch (e) {}
      location.hash = "#/entrar";
      telaAutenticacao();
      return;
    }
    if (!temAcesso(n)) {
      var explicacaoBloqueio = n > 51 ?
        "Este exame não está disponível." :
        (n > 25 ? "Este exame está bloqueado e exige um plano Completo, com acesso aos Exames 1–51." :
          "Este exame está bloqueado e exige um plano Básico ou Completo, com acesso aos Exames 1–25 ou 1–51.");
      app.innerHTML = "<h1>Exame " + n + "</h1><div class='card aviso'><p>" + explicacaoBloqueio + "</p>" +
        "<p><a class='btn' href='#/planos'>Consultar planos</a> <a class='btn sec' href='#/exames'>Voltar aos exames</a></p></div>";
      return;
    }
    var Q = EX[n];
    if (!Array.isArray(Q) || Q.length !== Number(A.perguntasPorExame || 25)) {
      app.innerHTML = "<h1>Exame " + n + "</h1><div class='card'><p>Este exame ainda não está disponível integralmente.</p>" +
        "<a class='btn sec' href='#/exames'>Voltar</a></div>";
      return;
    }
    var recuperado = lerEstadoExame(n, Q);
    if (recuperado && recuperado.invalido) {
      // Dados inválidos deste exame não devem bloquear a abertura nem pedir confirmação.
      // As tentativas válidas dos restantes exames permanecem intactas.
      limparEstadoExame(n);
      recuperado = null;
    }
    if (recuperado) {
      estado = recuperado;
    } else {
      var ordemNova = baralharOrdemPerguntas(Q.length);
      var origensBase = Array.isArray(EX_ORIGENS[n]) ? EX_ORIGENS[n].slice() : null;
      estado = { n:n, Q:aplicarOrdemPerguntas(Q, ordemNova), ordem:ordemNova,
        origens:origensBase, versaoDistribuicao:Number((window.EXAMES_DISTRIBUICAO_META || {}).versao || 1),
        i:0, fim:Date.now() + Number(A.minutos || 60) * 60000, resp:{}, res:null };
    }
    if (restante() <= 0) {
      terminar("tempo");
      return;
    }
    renderQuestao();
    timer = setInterval(tick, 1000);
  }
  function restante() { return Math.max(0, Math.ceil((estado.fim - Date.now()) / 1000)); }
  function tick() {
    if (!estado || estado.res) return pararRelogio();
    var el = document.getElementById("tempo");
    var r = restante();
    if (el) el.textContent = fmt(r);
    if (r <= 0) terminar("tempo");
  }
  function renderQuestao(focoIndice) {
    if (!estado || estado.res) return;
    guardarEstadoExame();
    var Q = estado.Q, q = Q[estado.i], sel = estado.resp[estado.i];
    var respondidas = Object.keys(estado.resp).length;
    var h = "<div class='estado'><span>Exame " + estado.n + " · Pergunta " +
      (estado.i + 1) + " de " + Q.length + "</span><span class='tempo' id='tempo'>" +
      fmt(restante()) + "</span></div>";
    h += "<div class='progresso' aria-label='Progresso'><span style='width:" +
      Math.round((respondidas / Q.length) * 100) + "%'></span></div>";
    h += "<h2 id='titulo-pergunta' tabindex='-1'>" + esc(q.enunciado) + "</h2>";
    if (q.imagem && q.imagem.src) {
      var srcImagem = String(q.imagem.src);
      if (/D62-sinal-pdf-600dpi\\.png/i.test(srcImagem)) {
        h += "<div class='img-recorte-d62'><img class='img' src='" + esc(srcImagem) + "' alt='" + esc(q.imagem.descricao || "Sinal D62 — Visibilidade reduzida") + "'></div>";
      } else {
        h += "<img class='img' src='" + esc(srcImagem) + "' alt='" + esc(q.imagem.descricao || "Imagem da pergunta") + "'>";
      }
    } else if (q.quadro) {
      var nomeQuadro = String(q.quadro).replace(/\s+/g, "").split("").join(" ");
      h += "<div class='img quadro-identificador' role='img' aria-label='" + esc(nomeQuadro) + "'><span>" + esc(nomeQuadro) + "</span></div>";
    } else if (q.imagemGerar || q.imagem) {
      h += "<div class='img pend'>Imagem em preparação</div>";
    }
    h += "<div class='opcoes' role='group' aria-label='Alternativas'>";
    q.opcoes.forEach(function (o, k) {
      var escolhido = sel === k;
      h += "<button type='button' class='op" + (escolhido ? " seleccionado" : "") +
        "' data-action='responder' data-indice='" + k + "' aria-pressed='" + escolhido + "'>" +
        "<span class='letra'>" + String.fromCharCode(65 + k) + ")</span> " + esc(o) + "</button>";
    });
    h += "</div><div class='navegacao-exame'>";
    h += "<button class='btn sec' type='button' data-action='anterior'" +
      (estado.i === 0 ? " disabled" : "") + ">Anterior</button>";
    if (estado.i < Q.length - 1) h += "<button class='btn' type='button' data-action='proxima'>Próxima</button>";
    h += "</div><div class='rodape-exame'><span>" + respondidas + " de " + Q.length +
      " respondidas</span><button class='btn terminar' type='button' data-action='submeter'>Terminar e submeter</button></div>";
    app.innerHTML = h;
    var foco = typeof focoIndice === "number" ?
      app.querySelector("[data-action='responder'][data-indice='" + focoIndice + "']") :
      app.querySelector("#titulo-pergunta");
    if (foco && typeof foco.focus === "function") foco.focus();
  }
  function terminar(motivo) {
    if (!estado || estado.res) return;
    pararRelogio();
    limparEstadoExame(estado.n);
    var certas = 0, respondidas = 0;
    estado.Q.forEach(function (q, i) {
      if (Object.prototype.hasOwnProperty.call(estado.resp, i)) {
        respondidas++;
        if (estado.resp[i] === q.correta) certas++;
      }
    });
    var erradas = respondidas - certas, branco = estado.Q.length - respondidas;
    var notaFinal = Math.round(certas * Number(A.valorPorResposta || 0.8) * 10) / 10;
    var aprovado = estado.Q.length === Number(A.perguntasPorExame || 25) ?
      notaFinal >= Number(A.limiar || 18) : null;
    estado.res = { certas:certas, erradas:erradas, branco:branco, total:estado.Q.length,
      nota:notaFinal, aprovado:aprovado, n:estado.n, motivo:motivo || "manual",
      respostas:estado.Q.map(function (_, i) {
        return Object.prototype.hasOwnProperty.call(estado.resp, i) ? estado.resp[i] : null;
      }) };
    var idResultado = novoIdSync(), instante = Date.now();
    guardar({ id:idResultado, at:instante, n:estado.n, certas:certas, total:estado.Q.length, nota:estado.res.nota });
    var ultimoGuardado = {
      n:estado.n, ordem:estado.ordem.slice(),
      origens:Array.isArray(estado.origens) ? estado.origens.slice() : null,
      versaoDistribuicao:Number(estado.versaoDistribuicao || 1),
      respostas:estado.res.respostas, res:estado.res, at:instante
    };
    try { sessionStorage.setItem(chaveUltimoResultadoConta(), JSON.stringify(ultimoGuardado)); } catch (e) {}
    enviarResultado(idResultado, instante, estado.res, ultimoGuardado);
    location.hash = "#/resultado";
    resultado();
  }
  function semaforo(aprovado) {
    return "<div class='semaforo " + (aprovado ? "aprovado" : "reprovado") +
      "' role='img' aria-label='" + (aprovado ? "Semáforo verde: aprovado" : "Semáforo vermelho: reprovado") +
      "'><span class='luz vermelha'></span><span class='luz amarela'></span><span class='luz verde'></span></div>";
  }
  function resultado() {
    if (estado === null) restaurarUltimo();
    if (!estado || !estado.res) return inicio();
    var r = estado.res, aprovado = typeof r.aprovado === "boolean" ? r.aprovado : null;
    var h = "<h1>Resultado do exame " + r.n + "</h1><div class='card resultado-card'>" +
      (aprovado === null ? "" : semaforo(aprovado)) +
      "<div class='nota'>" + nota(r.nota) + " / 20 valores</div>" +
      (aprovado === null ? "" : "<h2 class='estado-final " + (aprovado ? "texto-aprovado" : "texto-reprovado") + "'>" +
      (aprovado ? "APROVADO" : "REPROVADO") + "</h2>") +
      "<p>Certas: <b>" + r.certas + "</b> · Erradas: <b>" + r.erradas +
      "</b> · Em branco: <b>" + r.branco + "</b></p>" +
      "<p>Tempo: " + (r.motivo === "tempo" ? "terminou; exame submetido automaticamente." : "submissão pelo candidato.") + "</p></div>";
    h += acoesResultado(r.n, false) + adSlotHTML("resultado-exame-inferior");
    app.innerHTML = h;
    montarAnuncios();
  }
  function acoesResultado(numeroExame, revisao) {
    var classe = revisao ? "acoes-resultado acoes-revisao" : "acoes-resultado";
    var rotulo = revisao ? "Navegação da revisão" : "Acções do resultado";
    return "<nav class='" + classe + "' aria-label='" + rotulo + "'>" +
      (revisao ? "<a class='btn' href='#/resultado'>Voltar ao resultado</a> " : "<a class='btn' href='#/rever'>Rever exame</a> ") +
      "<a class='btn sec' href='#/exames'>Ver exames</a> " +
      "<a class='btn' href='#/exame/" + Number(numeroExame) + "'>Fazer novamente</a> " +
      (revisao ? "<a class='btn sec' href='#/'>Menu inicial</a>" : "") +
      "</nav>";
  }
  function rever() {
    if (estado === null) restaurarUltimo();
    if (!estado || !estado.res) return resultado();
    var h = adSlotHTML("revisao-exame-superior") + acoesResultado(estado.n, true) +
      "<h1>Revisão do exame " + estado.n + "</h1>" +
      "<p>Consulta as tuas respostas, a resposta correcta e a explicação de cada pergunta.</p>";
    estado.Q.forEach(function (q, i) {
      var sel = estado.res.respostas[i], acertou = sel === q.correta;
      h += "<article class='card revisao-pergunta'><h2>Pergunta " + (i + 1) + "</h2>" +
        "<p>" + esc(q.enunciado) + "</p>";
      if (q.imagem && q.imagem.src) h += "<img class='img' src='" + esc(q.imagem.src) + "' alt='" +
        esc(q.imagem.descricao || "Imagem da pergunta") + "'>";
      h += "<ol type='A' class='lista-revisao'>";
      q.opcoes.forEach(function (o, k) {
        var classe = k === q.correta ? " resposta-correcta" : (k === sel ? " resposta-errada" : "");
        h += "<li class='" + classe + "'>" + esc(o);
        if (k === sel) h += " <b>(a tua resposta)</b>";
        if (k === q.correta) h += " <b>(resposta correcta)</b>";
        h += "</li>";
      });
      h += "</ol><p class='explicacao-revisao'>" + (sel === null ? "<b>Não respondida.</b> " :
        (acertou ? "<b>Resposta correcta.</b> " : "<b>Resposta incorrecta.</b> ")) +
        esc(q.explicacao) + "</p></article>";
      if (i === 11) h += adSlotHTML("revisao-entre-perguntas");
    });
    h += acoesResultado(estado.n, true) + adSlotHTML("revisao-exame-inferior");
    app.innerHTML = h;
    montarAnuncios();
  }
  app.addEventListener("submit", terminarAutenticacao);
  // O botão Sair é renderizado em #conta-utilizador, fora de #app.
  // Por isso, a delegação de cliques do conteúdo principal não o recebe.
  var contaUtilizador = document.getElementById("conta-utilizador");
  if (contaUtilizador) {
    contaUtilizador.addEventListener("click", function (event) {
      var botaoSair = event.target.closest ? event.target.closest("[data-action=\"auth-logout\"]") : null;
      if (botaoSair) sairDaConta();
    });
  }
  app.addEventListener("click", function (event) {
    var alvo = event.target;
    // Aceita cliques no texto, no SVG ou nos caminhos internos do ícone.
    // O botão é o elemento que contém data-action.
    if (!alvo || !alvo.closest) return;
    alvo = alvo.closest("[data-action]");
    if (!alvo || !app.contains(alvo)) return;
    var acao = alvo.getAttribute("data-action");
    if (!acao) return;
    if (acao === "admin-entry") { adminMode = true; authFeedback = ""; location.hash = "#/admin-login"; telaAutenticacao(); return; }
    if (acao === "admin-normal") { adminMode = false; location.hash = "#/entrar"; telaAutenticacao(); return; }
    if (acao === "auth-mode") {
      authMode = authMode === "login" ? "registo" : "login";
      authFeedback = "";
      telaAutenticacao();
      return;
    }
    if (acao === "auth-logout") { sairDaConta(); return; }
    if (acao === "auth-reset") { recuperarPalavraPasse(); return; }
    if (acao === "auth-cancel") { try { localStorage.removeItem("estrada.exame.pendente"); } catch (e) {} return; }
    if (acao === "auth-google") { entrarComGoogle(); return; }
    if (acao === "admin-module") {
      var modulo = alvo.getAttribute("data-module");
      if (["overview","finance-center","users","subscriptions","subscription-finance","epay-receipts","adcash","payments","reports","feedback","payment-providers"].indexOf(modulo) !== -1) {
        adminModule = modulo;
        adminListFilters = {search:"",status:"",plan:"",from:"",to:""};
        carregarPainelAdmin();
      }
      return;
    }
    if (acao === "documento-download") { descarregarDocumento(alvo.getAttribute("data-ficheiro"), alvo); return; }
    if (!estado || estado.res) return;
    if (acao === "responder") {
      var indice = Number(alvo.getAttribute("data-indice"));
      if (indice >= 0 && indice < 4) {
        estado.resp[estado.i] = indice;
        if (Object.keys(estado.resp).length === estado.Q.length) terminar("completo");
        else renderQuestao(indice);
      }
    } else if (acao === "anterior" && estado.i > 0) {
      estado.i--; renderQuestao();
    } else if (acao === "proxima" && estado.i < estado.Q.length - 1) {
      estado.i++; renderQuestao();
    } else if (acao === "submeter") {
      var brancas = estado.Q.length - Object.keys(estado.resp).length;
      if (brancas > 0 && !confirm("Tens " + brancas +
          " pergunta(s) sem resposta. Valem zero. Submeter mesmo assim?")) return;
      terminar("manual");
    }
  });
  window.addEventListener("estrada:subscription-updated", function () {
    if (!authUser) return;
    carregarSubscricao(authUser).then(function () {
      if (location.hash !== "#/planos") rota();
    });
  });
  window.addEventListener("hashchange", function () {
    fecharMenu();
    rota();
  });
  iniciarAuth().then(function () { rota(); });
})();