(function (root) {
  "use strict";

  // PUB-003: marcadores visuais nos locais reservados a publicidade.
  // Os marcadores são substituídos visualmente quando chega um criativo real.
  var POSICOES = {
    "catalogo-superior": "display-300x250",
    "quiz-sinais-superior": "display-728x90",
    "catalogo-entre-exames": "display-300x250",
    "catalogo-inferior": "display-300x250",
    "planos-superior": "display-728x90",
    "planos-entre-semanal-mensal": "display-728x90",
    "planos-inferior": "display-350x220",
    "resultado-exame-inferior": "display-300x250",
    "revisao-exame-superior": "display-300x250",
    "revisao-entre-perguntas": "display-300x250",
    "revisao-exame-inferior": "display-300x250",
    "codigo-estrada-cabecalho": "display-728x90",
    "sinais-transito-cabecalho": "display-728x90",
    "quiz-configuracao-inferior": "display-250x250",
    "quiz-resultado-inferior": "display-250x250"
  };
  var DIMENSOES = {
    "display-300x250": { largura: 300, altura: 250 },
    "display-728x90": { largura: 728, altura: 90 },
    "display-300x100": { largura: 300, altura: 100 },
    "display-250x250": { largura: 250, altura: 250 },
    "display-350x220": { largura: 350, altura: 220 }
  };
  var POR_PLANO = {
    free: Object.keys(POSICOES),
    weekly_basic: [
      "catalogo-superior", "catalogo-inferior", "quiz-sinais-superior",
      "resultado-exame-inferior", "revisao-exame-superior",
      "revisao-exame-inferior", "codigo-estrada-cabecalho",
      "sinais-transito-cabecalho", "quiz-configuracao-inferior"
    ],
    weekly_full: [
      "catalogo-superior", "quiz-sinais-superior",
      "revisao-exame-superior", "codigo-estrada-cabecalho",
      "sinais-transito-cabecalho", "quiz-configuracao-inferior"
    ],
    monthly_basic: [
      "catalogo-superior", "revisao-exame-superior", "quiz-sinais-superior"
    ],
    monthly_full: []
  };

  var planoActual = "";
  var pronto = false;

  function normalizarPlano(codigo) {
    return Object.prototype.hasOwnProperty.call(POR_PLANO, codigo) ? codigo : "free";
  }

  function podeMostrar(posicao) {
    if (!pronto || !Object.prototype.hasOwnProperty.call(POSICOES, posicao)) return false;
    return POR_PLANO[planoActual].indexOf(posicao) !== -1;
  }

  function criarSlot(posicao) {
    if (!podeMostrar(posicao)) return "";
    var formato = POSICOES[posicao];
    var dimensao = DIMENSOES[formato];
    var chave = posicao.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
    var marcador = "<div class='ad-placeholder' data-ad-placeholder>" +
      "<span class='ad-placeholder-label'>ADS · PUBLICIDADE</span>" +
      "<strong class='ad-placeholder-size'>" + dimensao.largura + " × " + dimensao.altura + " px</strong>" +
      "</div>";
    return "<aside id='publicidade-" + chave + "' class='ad-slot ad-slot--" + formato +
      "' data-ad-placement='" + posicao + "' data-ad-format='" + formato +
      "' aria-label='Espaço reservado para publicidade'>" + marcador + "</aside>";
  }

  function actualizarSlot(slot) {
    if (!slot) return;
    var permitido = podeMostrar(slot.getAttribute("data-ad-placement"));
    var temCriativo = !!slot.querySelector("iframe, img, object, embed, video, [data-ad-content]");
    var marcador = slot.querySelector("[data-ad-placeholder]");
    slot.hidden = !permitido;
    if (marcador) marcador.hidden = temCriativo;
  }

  function observarContentores() {
    if (!root.document || !root.document.body || !root.MutationObserver) return;
    var observador = new root.MutationObserver(function () {
      root.document.querySelectorAll(".ad-slot").forEach(actualizarSlot);
    });
    observador.observe(root.document.body, { childList: true, subtree: true });
  }

  function definirPlano(codigo, estadoPronto) {
    planoActual = normalizarPlano(codigo);
    pronto = estadoPronto === true;
    if (root.document) {
      root.document.documentElement.setAttribute("data-estrada-ad-plan", pronto ? planoActual : "a-validar");
      root.document.querySelectorAll(".ad-slot").forEach(actualizarSlot);
      root.document.dispatchEvent(new CustomEvent("estrada:ad-policy-updated", {
        detail: { planCode: pronto ? planoActual : null }
      }));
    }
  }

  root.ESTRADA_PUBLICIDADE = {
    posicoes: POSICOES,
    dimensoes: DIMENSOES,
    definirPlano: definirPlano,
    podeMostrar: podeMostrar,
    criarSlot: criarSlot,
    actualizarSlot: actualizarSlot,
    obterPlano: function () { return pronto ? planoActual : null; }
  };
  definirPlano("", false);
  observarContentores();
})(window);
