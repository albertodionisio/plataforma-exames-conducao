/* Distribuição global determinística ESTRADA-JB.
 * Não altera os objectos das perguntas: apenas cria novas listas e um mapa de origem.
 * Versão 2: 51 exames x 25 perguntas; quota de imagens 15/16 por exame (após DADOS-082).
 */
(function (global) {
  "use strict";
  var originais = global.EXAMES || {};
  var totalExames = 51, porExame = 25, seed = 0x45535452;
  var imagens = [], semImagem = [], origemPorId = {}, examesOriginais = {};
  function aleatorio() {
    seed = (seed + 0x6D2B79F5) >>> 0;
    var t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function baralhar(lista) {
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(aleatorio() * (i + 1));
      var tmp = lista[i]; lista[i] = lista[j]; lista[j] = tmp;
    }
    return lista;
  }
  for (var n = 1; n <= totalExames; n++) {
    var lista = originais[n];
    if (!Array.isArray(lista) || lista.length !== porExame) {
      throw new Error("Distribuição global interrompida: Exame " + n + " não contém 25 perguntas.");
    }
    examesOriginais[n] = lista;
    for (var p = 0; p < lista.length; p++) {
      var id = n + ":" + (p + 1);
      var registo = { id:id, pergunta:lista[p] };
      origemPorId[id] = lista[p];
      ((lista[p].imagem && lista[p].imagem.src) ? imagens : semImagem).push(registo);
    }
  }
  if (imagens.length + semImagem.length !== totalExames * porExame) {
    throw new Error("Total global de perguntas inesperado.");
  }
  baralhar(imagens); baralhar(semImagem);
  var distribuicao = {}, origens = {}, cursorImagem = 0, cursorSemImagem = 0;
  for (var e = 1; e <= totalExames; e++) {
    var quotaImagem = Math.floor(imagens.length / totalExames) + (e <= (imagens.length % totalExames) ? 1 : 0);
    var ids = [], perguntas = [];
    for (var a = 0; a < quotaImagem; a++) {
      var comImagem = imagens[cursorImagem++];
      ids.push(comImagem.id); perguntas.push(comImagem.pergunta);
    }
    for (var b = quotaImagem; b < porExame; b++) {
      var sem = semImagem[cursorSemImagem++];
      ids.push(sem.id); perguntas.push(sem.pergunta);
    }
    var indices = [];
    for (var k = 0; k < porExame; k++) indices.push(k);
    baralhar(indices);
    distribuicao[e] = indices.map(function (i) { return perguntas[i]; });
    origens[e] = indices.map(function (i) { return ids[i]; });
  }
  if (cursorImagem !== imagens.length || cursorSemImagem !== semImagem.length) {
    throw new Error("A distribuição não consumiu todas as perguntas de origem.");
  }
  global.EXAMES_ORIGINAIS = examesOriginais;
  global.EXAMES_POR_ORIGEM = origemPorId;
  global.EXAMES_DISTRIBUIDOS = distribuicao;
  global.EXAMES_DISTRIBUIDOS_ORIGENS = origens;
  global.EXAMES_DISTRIBUICAO_META = {
    versao:2, semente:"0x45535452", exames:totalExames, perguntasPorExame:porExame,
    totalPerguntas:totalExames * porExame, comImagem:imagens.length,
    semImagem:semImagem.length, imagensPorExame:"distribuição equilibrada entre floor(total/51) e ceil(total/51)"
  };
})(window);
