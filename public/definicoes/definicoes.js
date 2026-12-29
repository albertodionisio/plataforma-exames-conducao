(function () {
  "use strict";
  var CHAVE_TEMA="estrada.tema";
  var botoesTema=Array.prototype.slice.call(document.querySelectorAll("[data-theme-choice]"));
  var estadoTema=document.getElementById("estado-tema");
  function temaGuardado(){try{return localStorage.getItem(CHAVE_TEMA)==="dark"?"dark":"light";}catch(e){return "light";}}
  function aplicarTema(tema,guardar){tema=tema==="dark"?"dark":"light";document.documentElement.setAttribute("data-theme",tema);document.documentElement.style.colorScheme=tema;var meta=document.querySelector("meta[name=theme-color]");if(meta)meta.setAttribute("content",tema==="dark"?"#111a29":"#14284b");botoesTema.forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-theme-choice")===tema));});if(estadoTema)estadoTema.textContent="Tema "+(tema==="dark"?"escuro":"claro")+" seleccionado. A preferência fica guardada neste dispositivo.";if(guardar){try{localStorage.setItem(CHAVE_TEMA,tema);}catch(e){if(estadoTema)estadoTema.textContent="Tema alterado nesta página, mas não foi possível guardar a preferência neste dispositivo.";}}}
  aplicarTema(temaGuardado(),false);
  botoesTema.forEach(function(b){b.addEventListener("click",function(){aplicarTema(b.getAttribute("data-theme-choice"),true);});});
  window.addEventListener("storage",function(e){if(e.key===CHAVE_TEMA)aplicarTema(e.newValue,false);});


  // DEF-003: notificações locais, sem push nem pedidos automáticos de permissão.
  var CHAVE_NOTIFICACOES = "estrada.notificacoes.ativas";
  var estadoNotificacoes = document.getElementById("estado-notificacoes");
  var activarNotificacoes = document.getElementById("activar-notificacoes");
  var desactivarNotificacoes = document.getElementById("desactivar-notificacoes");
  var testarNotificacao = document.getElementById("testar-notificacao");

  function notificacoesGuardadas() {
    try { return localStorage.getItem(CHAVE_NOTIFICACOES) === "true"; }
    catch (e) { return false; }
  }

  function actualizarEstadoNotificacoes(mensagem) {
    if (!estadoNotificacoes) return;
    var seguro = window.isSecureContext;
    var suportado = seguro && "Notification" in window;
    var permissao = suportado ? Notification.permission : "unsupported";
    var activo = notificacoesGuardadas() && permissao === "granted";
    if (mensagem) estadoNotificacoes.textContent = mensagem;
    else if (!seguro) estadoNotificacoes.textContent = "Indisponível: o navegador exige uma ligação segura (HTTPS) para apresentar notificações.";
    else if (!("Notification" in window)) estadoNotificacoes.textContent = "Este navegador não suporta notificações.";
    else if (permissao === "denied") estadoNotificacoes.textContent = "Permissão bloqueada no navegador. Altera-a nas definições do site para poderes activar.";
    else if (permissao === "default") estadoNotificacoes.textContent = "Ainda não autorizadas. Só será pedido acesso quando tocares em «Activar notificações».";
    else if (activo) estadoNotificacoes.textContent = "Notificações autorizadas e activas neste dispositivo.";
    else estadoNotificacoes.textContent = "O navegador autorizou notificações, mas os avisos da ESTRADA-JB estão desactivados.";
    if (activarNotificacoes) activarNotificacoes.hidden = !suportado || (permissao === "granted" && activo);
    if (desactivarNotificacoes) desactivarNotificacoes.hidden = !activo;
    if (testarNotificacao) testarNotificacao.hidden = !activo;
  }

  if (activarNotificacoes) activarNotificacoes.addEventListener("click", async function () {
    if (!window.isSecureContext || !("Notification" in window)) {
      actualizarEstadoNotificacoes();
      return;
    }
    try {
      var permissao = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
      if (permissao === "granted") {
        try { localStorage.setItem(CHAVE_NOTIFICACOES, "true"); }
        catch (e) { actualizarEstadoNotificacoes("A permissão foi concedida, mas não foi possível guardar a preferência neste dispositivo."); return; }
        actualizarEstadoNotificacoes("Notificações activadas. Podes enviar uma notificação de teste.");
      } else if (permissao === "denied") {
        actualizarEstadoNotificacoes("Permissão recusada. Para voltar a permitir, altera a autorização nas definições do navegador.");
      } else {
        actualizarEstadoNotificacoes("Pedido não autorizado. As notificações continuam desactivadas.");
      }
    } catch (e) {
      actualizarEstadoNotificacoes("Não foi possível pedir autorização ao navegador.");
    }
  });

  if (desactivarNotificacoes) desactivarNotificacoes.addEventListener("click", function () {
    try { localStorage.setItem(CHAVE_NOTIFICACOES, "false"); }
    catch (e) { actualizarEstadoNotificacoes("Não foi possível guardar a preferência neste dispositivo."); return; }
    actualizarEstadoNotificacoes("Avisos da ESTRADA-JB desactivados neste dispositivo. A permissão do navegador não foi revogada.");
  });

  if (testarNotificacao) testarNotificacao.addEventListener("click", function () {
    if (!("Notification" in window) || Notification.permission !== "granted" || !notificacoesGuardadas()) {
      actualizarEstadoNotificacoes();
      return;
    }
    try {
      new Notification("ESTRADA-JB", { body: "As notificações estão activas neste dispositivo." });
      actualizarEstadoNotificacoes("Notificação de teste enviada.");
    } catch (e) {
      actualizarEstadoNotificacoes("O navegador não conseguiu apresentar a notificação de teste.");
    }
  });

  window.addEventListener("focus", function () { actualizarEstadoNotificacoes(); });
  actualizarEstadoNotificacoes();

  // DEF-005: apresentar apenas os dados reais já persistidos pelo fluxo de exames.
  // DEF-006: apresentar o estado global de acesso que a configuração realmente permite conhecer.
  var estadoSubscricao = document.getElementById("estado-subscricao");
  var planoIndividual = document.getElementById("plano-individual");

  var utilizadorSubscricao = null;
  var sequenciaConsultaSubscricao = 0;

  // Zona AdCash 12608622 (300×250) no fundo das Definições. O Mensal Completo não recebe publicidade.
  var anuncioPedido = false;
  function mostrarAnuncio() {
    var caixa = document.getElementById("anuncio-definicoes");
    if (!caixa || anuncioPedido) return;
    anuncioPedido = true;
    caixa.hidden = false;
    var biblioteca = document.createElement("script");
    biblioteca.id = "aclib";
    biblioteca.src = "https://www.acscdn.com/script/aclib.js";
    biblioteca.onload = function () {
      var chamada = document.createElement("script");
      chamada.text = "aclib.runBanner({ zoneId: '12608622' });";
      caixa.appendChild(chamada);
      // In-Page Push 12608614: flutuante, só nesta página.
      var push = document.createElement("script");
      push.text = "aclib.runInPagePush({ zoneId: '12608614', maxAds: 2 });";
      document.body.appendChild(push);
    };
    document.head.appendChild(biblioteca);
  }

  function millisSubscricao(valor) {
    if (valor && typeof valor.toMillis === "function") return valor.toMillis();
    if (valor instanceof Date) return valor.getTime();
    if (typeof valor === "number") return valor;
    var convertido = Date.parse(valor);
    return Number.isFinite(convertido) ? convertido : NaN;
  }

  function dataSubscricao(valor) {
    var ms = millisSubscricao(valor);
    return Number.isFinite(ms) ? new Date(ms).toLocaleDateString("pt-MZ", {
      day: "2-digit", month: "long", year: "numeric"
    }) : "data não disponível";
  }

  function mostrarEstadoSubscricao(titulo, mensagem, link) {
    if (!estadoSubscricao) return;
    estadoSubscricao.textContent = "";
    estadoSubscricao.appendChild(elemento("strong", "", titulo));
    var paragrafo = elemento("p", "", mensagem);
    if (link) {
      paragrafo.appendChild(document.createTextNode(" "));
      var ancora = elemento("a", "", link.texto);
      ancora.href = link.href;
      paragrafo.appendChild(ancora);
    }
    estadoSubscricao.appendChild(paragrafo);
  }

  function consultarSubscricao(utilizador) {
    if (!utilizador || !estadoSubscricao) return;
    var sequencia = ++sequenciaConsultaSubscricao;
    mostrarEstadoSubscricao("A consultar a tua subscrição…", "A confirmar o plano e a validade associados à tua conta.");
    if (!window.firebase || typeof window.firebase.firestore !== "function") {
      mostrarEstadoSubscricao("Não foi possível consultar a subscrição", "O serviço de dados não está disponível neste momento. Actualiza a página para tentar novamente.");
      return;
    }
    var db;
    try { db = window.firebase.firestore(); }
    catch (erro) {
      mostrarEstadoSubscricao("Não foi possível consultar a subscrição", "O serviço de dados não está disponível neste momento. Actualiza a página para tentar novamente.");
      return;
    }
    db.collection("subscriptions").doc(utilizador.uid).get().then(function (snap) {
      if (sequencia !== sequenciaConsultaSubscricao || !utilizadorSubscricao ||
          utilizadorSubscricao.uid !== utilizador.uid) return;
      if (!snap || !snap.exists) {
        mostrarAnuncio();
        var gratuitos = Number(window.APP && window.APP.gratuitos || 0);
        mostrarEstadoSubscricao("Sem subscrição paga activa",
          "A tua conta utiliza actualmente o acesso gratuito a " + gratuitos + " exames. Podes consultar os planos disponíveis.",
          { texto: "Ver planos", href: "../../#/planos" });
        if (planoIndividual) planoIndividual.textContent = "Não existe uma subscrição paga activa associada à tua conta.";
        return;
      }
      var assinatura = typeof snap.data === "function" ? snap.data() || {} : {};
      var nomes = {
        weekly_basic: "Semanal Básico",
        weekly_full: "Semanal Completo",
        monthly_basic: "Mensal Básico",
        monthly_full: "Mensal Completo"
      };
      var limites = { weekly_basic: 25, monthly_basic: 25, weekly_full: 51, monthly_full: 51 };
      var codigo = String(assinatura.planCode || "");
      var validoAte = Math.max(millisSubscricao(assinatura.endsAt) || 0, millisSubscricao(assinatura.graceUntil) || 0);
      if (!(codigo === "monthly_full" && assinatura.status === "active" && validoAte > Date.now())) mostrarAnuncio();
      var nome = nomes[codigo];
      var limite = limites[codigo];
      var quantidade = Number(assinatura.exams);
      var quantidadeValida = limite === 51 ? (quantidade === 50 || quantidade === 51) : quantidade === limite;
      if (!nome || !quantidadeValida) {
        mostrarEstadoSubscricao("Não foi possível validar o plano",
          "Os dados da subscrição não correspondem a um pacote reconhecido. Não alterámos o acesso; contacta o suporte através do formulário de feedback.");
        if (planoIndividual) planoIndividual.textContent = "Os dados do plano precisam de ser verificados pelo suporte.";
        return;
      }
      var inicio = millisSubscricao(assinatura.startsAt);
      var fim = millisSubscricao(assinatura.endsAt);
      var carencia = millisSubscricao(assinatura.graceUntil);
      var agora = Date.now();
      var estado = String(assinatura.status || "");
      if (estado !== "active") {
        var estados = { pending: "Pagamento pendente", failed: "Pagamento não concluído", cancelled: "Subscrição cancelada", expired: "Subscrição expirada" };
        var rotulo = estados[estado] || "Subscrição não activa";
        mostrarEstadoSubscricao(rotulo, "Plano: " + nome + ". A subscrição não concede acesso pago enquanto não estiver activa.");
        if (planoIndividual) planoIndividual.textContent = nome + " · " + rotulo + ".";
        return;
      }
      if (!Number.isFinite(inicio) || !Number.isFinite(fim) || inicio > agora) {
        mostrarEstadoSubscricao("Não foi possível validar a validade",
          "O registo do plano " + nome + " não contém datas válidas. Não assumimos que o acesso pago esteja activo.");
        if (planoIndividual) planoIndividual.textContent = nome + " · validade por confirmar.";
        return;
      }
      if (fim > agora) {
        mostrarEstadoSubscricao("Plano activo",
          nome + " · acesso aos Exames 1–" + limite + " até " + dataSubscricao(assinatura.endsAt) + ".");
        if (planoIndividual) planoIndividual.textContent = nome + " · activo até " + dataSubscricao(assinatura.endsAt) + ".";
      } else if (Number.isFinite(carencia) && carencia > agora) {
        mostrarEstadoSubscricao("Plano em período de tolerância",
          nome + " · o período de tolerância termina em " + dataSubscricao(assinatura.graceUntil) + ".");
        if (planoIndividual) planoIndividual.textContent = nome + " · em período de tolerância até " + dataSubscricao(assinatura.graceUntil) + ".";
      } else {
        mostrarEstadoSubscricao("Subscrição expirada",
          nome + " · a validade terminou em " + dataSubscricao(assinatura.endsAt) + ". Consulta os planos para renovar o acesso.",
          { texto: "Ver planos", href: "../../#/planos" });
        if (planoIndividual) planoIndividual.textContent = nome + " · expirada em " + dataSubscricao(assinatura.endsAt) + ".";
      }
    }).catch(function () {
      if (sequencia !== sequenciaConsultaSubscricao || !utilizadorSubscricao ||
          utilizadorSubscricao.uid !== utilizador.uid) return;
      mostrarEstadoSubscricao("Não foi possível consultar a subscrição",
        "Não conseguimos obter o estado do teu plano. Actualiza a página para tentar novamente; não apresentamos uma validade presumida.");
      if (planoIndividual) planoIndividual.textContent = "Estado da subscrição temporariamente indisponível.";
    });
  }

  function actualizarSubscricao() {
    if (!estadoSubscricao) return;
    var appConfig = window.APP;
    if (!appConfig || typeof appConfig !== "object" || !appConfig.firebase) {
      mostrarEstadoSubscricao("Configuração de acesso indisponível",
        "Não foi possível ler a configuração da aplicação.");
      return;
    }
    if (appConfig.modoTesteAcessoPago === true) {
      var intervalo = Array.isArray(appConfig.examesAbertosTeste) && appConfig.examesAbertosTeste.length === 2
        ? appConfig.examesAbertosTeste.map(Number) : null;
      if (intervalo && intervalo.every(Number.isFinite)) {
        mostrarEstadoSubscricao("Modo de testes activo",
          "A configuração abre temporariamente os exames " + intervalo[0] + " a " + intervalo[1] + ". Este acesso não é uma subscrição individual.");
        mostrarAnuncio();
        if (planoIndividual) planoIndividual.textContent = "O modo de testes não representa uma subscrição individual nem tem validade pessoal.";
        return;
      }
    }
    if (!window.firebase || typeof window.firebase.auth !== "function") {
      mostrarEstadoSubscricao("Consulta de subscrição indisponível",
        "O serviço de autenticação não carregou. Actualiza a página para tentar novamente.");
      if (planoIndividual) planoIndividual.textContent = "Não foi possível confirmar o plano individual.";
      return;
    }
    try {
      var app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(appConfig.firebase);
      var auth = window.firebase.auth(app);
      if (!auth || typeof auth.onAuthStateChanged !== "function") throw new Error("Observador de sessão indisponível.");
      auth.onAuthStateChanged(function (utilizador) {
        utilizadorSubscricao = utilizador || null;
        if (!utilizador) {
          mostrarAnuncio();
          sequenciaConsultaSubscricao++;
          mostrarEstadoSubscricao("Inicia sessão para consultar o teu plano",
            "O estado, a validade e os exames incluídos só podem ser confirmados depois de entrares na tua conta.",
            { texto: "Iniciar sessão", href: "../../#/entrar" });
          if (planoIndividual) planoIndividual.textContent = "Inicia sessão para consultar o teu plano individual.";
          return;
        }
        consultarSubscricao(utilizador);
      });
      window.addEventListener("estrada:subscription-updated", function () {
        if (utilizadorSubscricao) consultarSubscricao(utilizadorSubscricao);
      });
      window.addEventListener("focus", function () {
        if (utilizadorSubscricao) consultarSubscricao(utilizadorSubscricao);
      });
    } catch (erro) {
      mostrarEstadoSubscricao("Consulta de subscrição indisponível",
        "Não foi possível iniciar a consulta autenticada. Actualiza a página para tentar novamente.");
      if (planoIndividual) planoIndividual.textContent = "Não foi possível confirmar o plano individual.";
    }
  }

  var listaHistorico = document.getElementById("historico-exames");
  var resumoProgresso = document.getElementById("resumo-progresso");
  var atalhoUltimoResultado = document.getElementById("atalho-ultimo-resultado");

  function lerHistoricoLocal() {
    try {
      var dados = JSON.parse(localStorage.getItem("hist") || "[]");
      if (!Array.isArray(dados)) return [];
      return dados.filter(function (item) {
        if (!item || ["n", "certas", "total", "nota"].some(function (key) {
          return item[key] === null || item[key] === undefined || String(item[key]).trim() === "";
        })) return false;
        var numeroExame = Number(item.n);
        var certas = Number(item.certas);
        var total = Number(item.total);
        var nota = Number(item.nota);
        return Number.isInteger(numeroExame) && numeroExame >= 1 && numeroExame <= 51 &&
          Number.isInteger(certas) && certas >= 0 && Number.isInteger(total) && total >= 1 && total <= 25 &&
          certas <= total && Number.isFinite(nota) && nota >= 0 && nota <= 20;
      }).slice(0, 20);
    } catch (e) {
      return null;
    }
  }

  function elemento(tag, classe, texto) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  function actualizarAprendizagem() {
    if (!listaHistorico || !resumoProgresso) return;
    var historico = lerHistoricoLocal();
    listaHistorico.textContent = "";
    resumoProgresso.textContent = "";
    if (historico === null) {
      listaHistorico.appendChild(elemento("p", "estado-vazio", "Não foi possível ler o histórico guardado neste navegador. Verifica as permissões de armazenamento do site."));
      return;
    }
    if (!historico.length) {
      resumoProgresso.appendChild(elemento("p", "estado-vazio", "Ainda não existem exames concluídos neste dispositivo."));
      listaHistorico.appendChild(elemento("p", "estado-vazio", "Quando terminares um exame, o respectivo resumo aparecerá aqui."));
    } else {
      var soma = 0, melhor = 0, aprovados = 0, examesUnicos = {};
      historico.forEach(function (item) {
        var nota = Number(item.nota);
        soma += nota;
        melhor = Math.max(melhor, nota);
        if (nota >= 18) aprovados++;
        examesUnicos[String(Number(item.n))] = true;
      });
      var metricas = [
        ["Tentativas", String(historico.length)],
        ["Exames praticados", String(Object.keys(examesUnicos).length)],
        ["Média", (soma / historico.length).toFixed(1).replace(".", ",") + "/20"],
        ["Melhor nota", melhor.toFixed(1).replace(".", ",") + "/20"],
        ["Aprovações", String(aprovados)]
      ];
      metricas.forEach(function (par) {
        var cartao = elemento("div", "metrica-progresso");
        cartao.appendChild(elemento("span", "metrica-rotulo", par[0]));
        cartao.appendChild(elemento("strong", "metrica-valor", par[1]));
        resumoProgresso.appendChild(cartao);
      });
      historico.forEach(function (item, indice) {
        var nota = Number(item.nota);
        var aprovado = nota >= 18;
        var linha = elemento("article", "item-historico");
        var topo = elemento("div", "historico-topo");
        topo.appendChild(elemento("strong", "", "Exame " + Number(item.n)));
        topo.appendChild(elemento("span", aprovado ? "estado-aprovacao aprovado" : "estado-aprovacao reprovado", aprovado ? "Aprovado" : "Reprovado"));
        linha.appendChild(topo);
        linha.appendChild(elemento("p", "historico-detalhe", Number(item.certas) + " certas em " + Number(item.total) + " perguntas"));
        linha.appendChild(elemento("p", "historico-nota", nota.toFixed(1).replace(".", ",") + " / 20 valores"));
        linha.appendChild(elemento("small", "historico-data", "Registo local " + (indice + 1) + " · sem data guardada"));
        listaHistorico.appendChild(linha);
      });
    }
    if (atalhoUltimoResultado) {
      var disponivel = false;
      try {
        var ultima = JSON.parse(sessionStorage.getItem("ultima") || "null");
        disponivel = !!(ultima && ultima.res && Number.isFinite(Number(ultima.n)));
      } catch (e) {}
      atalhoUltimoResultado.textContent = "";
      atalhoUltimoResultado.hidden = !disponivel;
      if (disponivel) {
        var link = elemento("a", "", "Abrir o último resultado desta sessão");
        link.href = "../../#/resultado";
        atalhoUltimoResultado.appendChild(link);
        atalhoUltimoResultado.appendChild(document.createTextNode(" · a revisão completa só fica recuperável enquanto os dados da sessão existirem."));
      }
    }
  }
  actualizarSubscricao();
  actualizarAprendizagem();
  window.addEventListener("storage", function (e) {
    if (e.key === "hist" || e.key === null) actualizarAprendizagem();
  });

  var links = Array.prototype.slice.call(
    document.querySelectorAll(".atalhos a[href^='#']")
  );

  function actualizarAtalho() {
    var hash = window.location.hash;
    links.forEach(function (link) {
      if (link.getAttribute("href") === hash) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      window.requestAnimationFrame(actualizarAtalho);
    });
  });

  window.addEventListener("hashchange", actualizarAtalho);
  actualizarAtalho();
})();
