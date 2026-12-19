(function (root) {
  "use strict";

  // PUB-002: política central de posições publicitárias. Não carrega scripts de
  // fornecedores nem cria pedidos de anúncios; apenas autoriza os contentores.
  var POSICOES = {
    "inicio-inferior": "display-300x250",
    "catalogo-superior": "display-300x250",
    "quiz-sinais-superior": "display-728x90",
    "catalogo-entre-exames": "display-300x250",
    "catalogo-inferior": "display-300x250",
    "planos-entre-cartoes": "display-300x250",
    "resultado-exame-inferior": "display-300x250",
    "revisao-exame-superior": "display-300x250",
    "revisao-entre-perguntas": "display-300x250",
    "revisao-exame-inferior": "display-300x250",
    "codigo-estrada-cabecalho": "display-300x100",
    "sinais-transito-cabecalho": "display-300x100",
    "quiz-configuracao-inferior": "display-250x250",
    "quiz-resultado-inferior": "display-250x250"
  };

  // Cada nível mantém menos posições activas. Mensal Completo não tem
  // contentores no DOM: a página recompõe-se sem qualquer vestígio de anúncio.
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
      "catalogo-superior", "revisao-exame-superior", "quiz-sinais-superior",
      "quiz-configuracao-inferior"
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
    var chave = posicao.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
    return "<aside id='publicidade-" + chave + "' class='ad-slot ad-slot--" + formato +
      "' data-ad-placement='" + posicao + "' data-ad-format='" + formato +
      "' aria-label='Publicidade' hidden></aside>";
  }

  function actualizarSlot(slot) {
    if (!slot) return;
    var permitido = podeMostrar(slot.getAttribute("data-ad-placement"));
    var temCriativo = !!slot.querySelector("iframe, img, object, embed, video, [data-ad-content]");
    var pedidoEmCurso = slot.getAttribute("data-ad-request-started") === "true";
    slot.hidden = !(permitido && (temCriativo || pedidoEmCurso));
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
    definirPlano: definirPlano,
    podeMostrar: podeMostrar,
    criarSlot: criarSlot,
    actualizarSlot: actualizarSlot,
    obterPlano: function () { return pronto ? planoActual : null; }
  };
  definirPlano("", false);
  observarContentores();
})(window);
