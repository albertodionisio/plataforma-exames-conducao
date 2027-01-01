(function () {
  "use strict";

  var ambiente = typeof window !== "undefined" ? window : globalThis;
  var BASE = "/original/extraido/quizz/";
  var bancoPromise = null;
  var estado = null;
  var relogio = null;
  var appLigada = false;
  var CHAVE_SOM = "estrada-jb-quiz-sinais-som";
  var somActivado = lerPreferenciaSom();
  var contextoAudio = null;

  function lerPreferenciaSom() {
    try {
      var valor = window.localStorage.getItem(CHAVE_SOM);
      return valor === null ? true : valor === "ligado";
    } catch (_) { return true; }
  }

  function guardarPreferenciaSom() {
    try { window.localStorage.setItem(CHAVE_SOM, somActivado ? "ligado" : "desligado"); } catch (_) {}
  }

  function tocarSom(acertou) {
    if (!somActivado) return;
    try {
      var Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!contextoAudio) contextoAudio = new Audio();
      if (contextoAudio.state === "suspended") contextoAudio.resume();
      var agora = contextoAudio.currentTime;
      var notas = acertou ? [784, 1046] : [330, 247];
      notas.forEach(function (frequencia, indice) {
        var inicio = agora + indice * 0.13;
        var oscilador = contextoAudio.createOscillator();
        var volume = contextoAudio.createGain();
        oscilador.type = "sine";
        oscilador.frequency.setValueAtTime(frequencia, inicio);
        volume.gain.setValueAtTime(0.0001, inicio);
        volume.gain.exponentialRampToValueAtTime(0.12, inicio + 0.025);
        volume.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.12);
        oscilador.connect(volume);
        volume.connect(contextoAudio.destination);
        oscilador.start(inicio);
        oscilador.stop(inicio + 0.13);
      });
    } catch (_) { /* O feedback visual continua disponível se o dispositivo não suportar áudio. */ }
  }

  function controloSomHTML() {
    var icone = somActivado
      ? "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M11 5 6 9H3v6h3l5 4V5Z'/><path d='M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13'/></svg>"
      : "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M11 5 6 9H3v6h3l5 4V5Z'/><path d='m17 9 5 6m0-6-5 6'/></svg>";
    return "<button type='button' class='quiz-som' data-quiz-acao='alternar-som' aria-label='" + (somActivado ? "Desactivar som" : "Activar som") + "' aria-pressed='" + (somActivado ? "true" : "false") + "' title='" + (somActivado ? "Som ligado" : "Som desligado") + "'>" + icone + "</button>";
  }

  var NOMES = {
    "Agente regulador de transito": "Agente regulador de trânsito",
    "perigo": "Sinais de perigo",
    "proibicao": "Sinais de proibição",
    "obrigacao": "Sinais de obrigação",
    "afeccaoavia": "Afetação à via",
    "combinados": "Sinais combinados",
    "cedencia": "Cedência de passagem",
    "informacao": "Sinais de informação",
    "indicacao": "Sinais de indicação"
  };

  function escapar(valor) {
    return String(valor == null ? "" : valor).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function baralhar(lista) {
    var copia = lista.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i]; copia[i] = copia[j]; copia[j] = tmp;
    }
    return copia;
  }

  function prepararAlternativas(pergunta) {
    var alternativas = baralhar(pergunta.alternativas);
    return {
      alternativas: alternativas,
      indiceCorrecto: alternativas.indexOf(pergunta.resposta_correcta_texto)
    };
  }

  function prepararPerguntas(perguntas) {
    return perguntas.map(function (pergunta) {
      var preparacao = prepararAlternativas(pergunta);
      return Object.assign({}, pergunta, {
        alternativas_apresentadas: preparacao.alternativas,
        indice_correcto_apresentado: preparacao.indiceCorrecto
      });
    });
  }

  function carregarBanco() {
    if (!bancoPromise) {
      bancoPromise = fetch(BASE + "quizz-corrigido.json").then(function (resposta) {
        if (!resposta.ok) throw new Error("Não foi possível carregar o banco do Quiz (" + resposta.status + ").");
        return resposta.json();
      }).then(function (dados) {
        if (!dados || !Array.isArray(dados.perguntas) || dados.perguntas.length !== 417) {
          throw new Error("O banco do Quiz não contém as 417 perguntas esperadas.");
        }
        var validas = dados.perguntas.filter(function (q) {
          return Array.isArray(q.alternativas) && q.alternativas.length === 4 &&
            q.imagem && q.imagem.ficheiro &&
            q.resposta_correcta_indice >= 0 && q.resposta_correcta_indice < 4 &&
            q.alternativas[q.resposta_correcta_indice] === q.resposta_correcta_texto;
        });
        if (validas.length !== 417) throw new Error("O banco do Quiz contém perguntas incompletas ou inconsistentes.");
        return validas;
      }).catch(function (erro) {
        bancoPromise = null;
        throw erro;
      });
    }
    return bancoPromise;
  }

  function pararRelogio() {
    if (relogio) window.clearInterval(relogio);
    relogio = null;
  }

  function categorias(perguntas) {
    var contagem = {};
    perguntas.forEach(function (q) { contagem[q.categoria] = (contagem[q.categoria] || 0) + 1; });
    return Object.keys(contagem).sort(function (a, b) {
      return (NOMES[a] || a).localeCompare(NOMES[b] || b, "pt");
    }).map(function (id) {
      return { id: id, nome: NOMES[id] || id, total: contagem[id] };
    });
  }

  function ecrãInicial(app, mensagem) {
    pararRelogio();
    carregarBanco().then(function (perguntas) {
      if (location.hash.replace("#", "") !== "/quiz-sinais") return;
      var lista = categorias(perguntas);
      var opcoes = lista.map(function (c) {
        return "<option value='" + escapar(c.id) + "'>" + escapar(c.nome) + " (" + c.total + ")</option>";
      }).join("");
      app.innerHTML =
        "<section class='quiz-sinais'>" +
          (window.ESTRADA_ADS ? window.ESTRADA_ADS.html("quiz-sinais-superior") : "") +\n          (window.ESTRADA_ADS && window.ESTRADA_ADS.referralHTML ? window.ESTRADA_ADS.referralHTML("quiz-referencia") : "") +
          "<header class='quiz-cabecalho'><p class='quiz-etiqueta'>TREINO DE SINALIZAÇÃO</p><div class='quiz-cabecalho-topo'><h1>Quiz de Sinais</h1>" + controloSomHTML() + "</div>" +
          "<p>Escolhe uma categoria e identifica o significado dos sinais. Podes treinar com ou sem limite de tempo.</p></header>" +
          "<div class='quiz-cartao quiz-configuracao'>" +
            "<label for='quiz-categoria'>Categoria</label>" +
            "<select id='quiz-categoria' class='quiz-select'>" + opcoes + "</select>" +
            "<p class='quiz-ajuda' id='quiz-total-categoria'>" + lista[0].total + " perguntas disponíveis.</p>" +
            "<label for='quiz-temporizador'>Tempo por pergunta</label>" +
            "<select id='quiz-temporizador' class='quiz-select'><option value='0'>Sem limite de tempo</option><option value='30'>30 segundos</option></select>" +
            "<button type='button' class='btn quiz-iniciar' data-quiz-acao='iniciar'>Iniciar quiz</button>" +
            (window.ESTRADA_ADS ? window.ESTRADA_ADS.html("quiz-configuracao-inferior") : "") +
          "</div>" +
          (mensagem ? "<p class='quiz-erro' role='alert'>" + escapar(mensagem) + "</p>" : "") +
        "</section>";
      if (window.ESTRADA_ADS) {
        window.ESTRADA_ADS.mount(app);
      }
      var select = app.querySelector("#quiz-categoria");
      if (estado && select && lista.some(function (c) { return c.id === estado.categoria; })) select.value = estado.categoria;
      actualizarTotal(app, lista);
    }).catch(function (erro) {
      app.innerHTML = "<section class='quiz-sinais'><h1>Quiz de Sinais</h1><div class='quiz-erro' role='alert'>Não foi possível carregar o Quiz de Sinais. Verifica a ligação e tenta novamente.</div><a class='btn sec' href='#/exames'>Voltar aos exames</a></section>";
    });
  }

  function actualizarTotal(app, lista) {
    var select = app.querySelector("#quiz-categoria");
    var total = app.querySelector("#quiz-total-categoria");
    if (!select || !total) return;
    var categoria = lista.find(function (c) { return c.id === select.value; });
    total.textContent = categoria ? categoria.total + (categoria.total === 1 ? " pergunta disponível." : " perguntas nesta categoria.") : "";
  }

  function iniciar(app) {
    var select = app.querySelector("#quiz-categoria");
    var temporizador = app.querySelector("#quiz-temporizador");
    var categoria = select && select.value;
    var segundos = temporizador ? Number(temporizador.value) : 0;
    carregarBanco().then(function (perguntas) {
      var seleccionadas = prepararPerguntas(baralhar(perguntas.filter(function (q) { return q.categoria === categoria; })));
      if (!seleccionadas.length) throw new Error("Esta categoria não tem perguntas disponíveis.");
      estado = {
        categoria: categoria,
        nomeCategoria: NOMES[categoria] || categoria,
        perguntas: seleccionadas,
        indice: 0,
        certas: 0,
        erradas: 0,
        semResposta: 0,
        segundos: segundos,
        restante: segundos,
        resposta: null,
        terminou: false
      };
      mostrarPergunta(app);
    }).catch(function (erro) { ecrãInicial(app, erro.message); });
  }

  function mostrarPergunta(app) {
    pararRelogio();
    if (!estado || estado.terminou) return;
    var q = estado.perguntas[estado.indice];
    var imagem = BASE + q.imagem.ficheiro.split("/").map(encodeURIComponent).join("/");
    var opcoes = q.alternativas_apresentadas.map(function (opcao, i) {
      var classe = "quiz-opcao";
      var disabled = estado.resposta !== null ? " disabled" : "";
      if (estado.resposta !== null && i === q.indice_correcto_apresentado) classe += " quiz-correcta";
      else if (estado.resposta === i) classe += " quiz-errada";
      return "<button type='button' class='" + classe + "' data-quiz-acao='responder' data-indice='" + i + "'" + disabled + ">" +
        "<span class='quiz-letra'>" + String.fromCharCode(65 + i) + "</span><span>" + escapar(opcao) + "</span></button>";
    }).join("");
    var feedback = "";
    if (estado.resposta !== null) {
      var acertou = estado.resposta === q.indice_correcto_apresentado;
      feedback = "<div class='quiz-feedback " + (acertou ? "positivo" : "negativo") + "' role='status'>" +
        (estado.expirou ? "Tempo esgotado. " : (acertou ? "Muito bem! " : "Não foi desta. ")) +
        "Resposta correta: <strong>" + escapar(q.resposta_correcta_texto) + "</strong></div>" +
        "<button type='button' class='btn quiz-iniciar' data-quiz-acao='seguinte'>" +
        (estado.indice === estado.perguntas.length - 1 ? "Ver resultado" : "Seguinte") + "</button>";
    }
    app.innerHTML =
      "<section class='quiz-sinais quiz-em-curso'>" +
        "<div class='quiz-progresso'><span>" + escapar(estado.nomeCategoria) + "</span><span>Pergunta " +
          (estado.indice + 1) + " de " + estado.perguntas.length + "</span></div>" +
        "<div class='quiz-barra-progresso' role='progressbar' aria-label='Progresso do quiz' aria-valuemin='1' aria-valuemax='" + estado.perguntas.length + "' aria-valuenow='" + (estado.indice + 1) + "'><span style='width:" + (((estado.indice + 1) / estado.perguntas.length) * 100) + "%'></span></div>" +
        (estado.segundos ? "<div class='quiz-contagem' id='quiz-contagem' aria-live='off'>" + estado.restante + " s</div>" : "") +
        "<h1>O sinal abaixo indica:</h1>" +
        "<figure class='quiz-figura'><img src='" + escapar(imagem) + "' alt='Sinal de trânsito da pergunta " +
          (q.numero || (estado.indice + 1)) + "' loading='eager' decoding='async'></figure>" +
        "<div class='quiz-opcoes'>" + opcoes + "</div>" + feedback +
        "<button type='button' class='quiz-sair' data-quiz-acao='sair'>Sair do quiz</button>" +
      "</section>";
    if (estado.segundos && estado.resposta === null) iniciarContagem(app);
  }

  function iniciarContagem(app) {
    pararRelogio();
    estado.restante = estado.segundos;
    relogio = window.setInterval(function () {
      if (!estado || estado.resposta !== null) { pararRelogio(); return; }
      estado.restante -= 1;
      var el = app.querySelector("#quiz-contagem");
      if (el) el.textContent = estado.restante + " s";
      if (estado.restante <= 0) {
        pararRelogio();
        estado.semResposta += 1;
        estado.expirou = true;
        estado.resposta = -1;
        tocarSom(false);
        mostrarPergunta(app);
      }
    }, 1000);
  }

  function responder(app, indice) {
    if (!estado || estado.resposta !== null) return;
    pararRelogio();
    var q = estado.perguntas[estado.indice];
    estado.resposta = indice;
    estado.expirou = false;
    var acertou = indice === q.indice_correcto_apresentado;
    if (acertou) estado.certas += 1;
    else estado.erradas += 1;
    tocarSom(acertou);
    mostrarPergunta(app);
  }

  function seguinte(app) {
    if (!estado || estado.resposta === null) return;
    if (estado.indice >= estado.perguntas.length - 1) {
      mostrarResultado(app);
      return;
    }
    estado.indice += 1;
    estado.resposta = null;
    estado.expirou = false;
    estado.restante = estado.segundos;
    mostrarPergunta(app);
  }

  function mostrarResultado(app) {
    pararRelogio();
    if (!estado) return;
    estado.terminou = true;
    var total = estado.perguntas.length;
    var percentagem = Math.round((estado.certas / total) * 100);
    app.innerHTML =
      "<section class='quiz-sinais quiz-resultado'>" +
        "<p class='quiz-etiqueta'>RESULTADO</p><h1>Quiz concluído</h1>" +
        "<p class='quiz-resultado-categoria'>" + escapar(estado.nomeCategoria) + "</p>" +
        "<div class='quiz-nota-final'><strong>" + estado.certas + " / " + total + "</strong><span>" + percentagem + "% de respostas certas</span></div>" +
        "<div class='quiz-estatisticas'><div><strong>" + estado.certas + "</strong><span>Respostas certas</span></div>" +
        "<div><strong>" + estado.erradas + "</strong><span>Respostas erradas</span></div>" +
        "<div><strong>" + estado.semResposta + "</strong><span>Não respondidas</span></div></div>" +
        "<button type='button' class='btn quiz-iniciar' data-quiz-acao='repetir'>Repetir categoria</button>" +
        "<button type='button' class='btn sec quiz-secundario' data-quiz-acao='categorias'>Escolher outra categoria</button>" +
        "<a class='quiz-voltar' href='#/exames'>Voltar à plataforma</a>" +
        (window.ESTRADA_ADS ? window.ESTRADA_ADS.html("quiz-resultado-inferior") : "") +
      "</section>";
    if (window.ESTRADA_ADS) window.ESTRADA_ADS.mount(app);
  }

  function ligarEventos(app) {
    if (appLigada) return;
    appLigada = true;
    app.addEventListener("change", function (event) {
      if (event.target && event.target.id === "quiz-categoria") {
        carregarBanco().then(function (perguntas) { actualizarTotal(app, categorias(perguntas)); });
      }
    });
    app.addEventListener("click", function (event) {
      var alvo = event.target && event.target.closest ? event.target.closest("[data-quiz-acao]") : null;
      if (!alvo || !app.contains(alvo) || location.hash.replace("#", "") !== "/quiz-sinais") return;
      var acao = alvo.getAttribute("data-quiz-acao");
      if (acao === "alternar-som") {
        somActivado = !somActivado;
        guardarPreferenciaSom();
        ecrãInicial(app);
        return;
      }
      if (acao === "iniciar") { iniciar(app); return; }
      if (acao === "responder") { responder(app, Number(alvo.getAttribute("data-indice"))); return; }
      if (acao === "seguinte") { seguinte(app); return; }
      if (acao === "sair" || acao === "categorias") { ecrãInicial(app); return; }
      if (acao === "repetir") {
        if (!estado) return;
        var categoria = estado.categoria;
        var segundos = estado.segundos;
        carregarBanco().then(function (perguntas) {
          estado.perguntas = prepararPerguntas(baralhar(perguntas.filter(function (q) { return q.categoria === categoria; })));
          estado.indice = 0; estado.certas = 0; estado.erradas = 0; estado.semResposta = 0;
          estado.restante = segundos; estado.resposta = null; estado.expirou = false; estado.terminou = false;
          mostrarPergunta(app);
        });
      }
    });
  }

  ambiente.renderizarQuizSinais = function (app) {
    ligarEventos(app);
    ecrãInicial(app);
  };
  ambiente.destruirQuizSinais = function () { pararRelogio(); };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { nomes: NOMES, categorias: categorias, prepararAlternativas: prepararAlternativas, validarBanco: function (dados) {
      return !!(dados && Array.isArray(dados.perguntas) && dados.perguntas.length === 417 &&
        dados.perguntas.every(function (q) {
          return Array.isArray(q.alternativas) && q.alternativas.length === 4 &&
            q.imagem && q.imagem.ficheiro &&
            q.resposta_correcta_indice >= 0 && q.resposta_correcta_indice < 4 &&
            q.alternativas[q.resposta_correcta_indice] === q.resposta_correcta_texto;
        }));
    } };
  }
})();