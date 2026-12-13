"use strict";
const crypto = require("node:crypto");
// Sincronização multi-dispositivo do exame em curso e dos resultados (GER-037).
// Contrato: o servidor guarda por UID; ganha sempre o registo mais recente (updatedAt do cliente,
// limitado ao relógio do servidor); o cliente nunca escreve no Firestore.
const MAX_BODY = 24 * 1024;
const MAX_HISTORY = 20;
const MAX_EXAMES = 51;
const MAX_PERGUNTAS = 25;
const FUTURO_MAX_MS = 5 * 60 * 1000;
const isInt = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
function bad(msg) { const e = new Error(msg); e.status = 400; return e; }
function exameValido(n) { if (!isInt(n, 1, MAX_EXAMES)) throw bad("Exame inválido."); return n; }
function relogio(valor, agora) {
  if (!Number.isFinite(valor) || valor <= 0) throw bad("Data inválida.");
  return Math.min(Math.floor(valor), agora + FUTURO_MAX_MS);
}
function ordemValida(ordem) {
  if (!Array.isArray(ordem) || ordem.length !== MAX_PERGUNTAS) return false;
  const vistos = new Set();
  for (const i of ordem) { if (!isInt(i, 0, ordem.length - 1) || vistos.has(i)) return false; vistos.add(i); }
  return true;
}
function origensValidas(origens, total) {
  if (origens === null) return true;
  if (!Array.isArray(origens) || origens.length !== total) return false;
  const vistos = new Set();
  for (const origem of origens) {
    if (typeof origem !== "string") return false;
    const m = /^(\d{1,2}):(\d{1,2})$/.exec(origem);
    if (!m) return false;
    const exame = Number(m[1]), pergunta = Number(m[2]);
    const chave = exame + ":" + pergunta;
    if (!isInt(exame, 1, MAX_EXAMES) || !isInt(pergunta, 1, MAX_PERGUNTAS) || vistos.has(chave)) return false;
    vistos.add(chave);
  }
  return true;
}
function versaoDistribuicaoValida(valor) {
  const versao = valor === undefined || valor === null ? 1 : Number(valor);
  return isInt(versao, 1, 9);
}
function estadoValido(s) {
  if (!s || typeof s !== "object" || Array.isArray(s)) throw bad("Estado inválido.");
  if (!ordemValida(s.ordem)) throw bad("Ordem inválida.");
  const total = s.ordem.length;
  const origens = s.origens === undefined ? null : s.origens;
  if (!origensValidas(origens, total)) throw bad("Origens inválidas.");
  if (!isInt(s.i, 0, total - 1) || !Number.isFinite(s.fim) || s.fim <= 0) throw bad("Posição inválida.");
  if (!isInt(Number(s.versao), 1, 9) || !versaoDistribuicaoValida(s.versaoDistribuicao)) throw bad("Versão inválida.");
  if (!s.resp || typeof s.resp !== "object" || Array.isArray(s.resp)) throw bad("Respostas inválidas.");
  const resp = {};
  for (const k of Object.keys(s.resp)) {
    if (!/^\d{1,2}$/.test(k) || !isInt(Number(k), 0, total - 1) || !isInt(s.resp[k], 0, 3)) throw bad("Respostas inválidas.");
    resp[k] = s.resp[k];
  }
  return { versao: Number(s.versao), versaoDistribuicao: Number(s.versaoDistribuicao || 1),
    ordem: s.ordem.slice(), origens: origens ? origens.slice() : null, i: s.i, fim: Math.floor(s.fim), resp };
}
function resultadoValido(r) {
  if (!r || typeof r !== "object") throw bad("Resultado inválido.");
  const total = r.total;
  if (total !== MAX_PERGUNTAS || !isInt(r.certas, 0, total) || !isInt(r.erradas, 0, total) || !isInt(r.branco, 0, total)
    || r.certas + r.erradas + r.branco !== total || !Number.isFinite(r.nota))
    throw bad("Resultado inválido.");
  if (!Array.isArray(r.respostas) || r.respostas.length !== total || !r.respostas.every((x) => x === null || isInt(x, 0, 3)))
    throw bad("Respostas do resultado inválidas.");

  // O servidor valida a coerência do resultado antes de o guardar no histórico.
  // 25 perguntas × 0,8 valores; a aprovação começa nos 18/20 valores.
  const emBranco = r.respostas.filter((x) => x === null).length;
  const notaEsperada = Math.round(r.certas * 0.8 * 10) / 10;
  const aprovadoEsperado = notaEsperada >= 18;
  if (r.branco !== emBranco || r.erradas !== total - emBranco - r.certas ||
      Math.abs(r.nota - notaEsperada) > 0.001 || r.aprovado !== aprovadoEsperado)
    throw bad("Resultado inconsistente.");
  const motivo = typeof r.motivo === "string" ? r.motivo.slice(0, 20) : "manual";
  return { certas: r.certas, erradas: r.erradas, branco: r.branco, total, nota: notaEsperada, aprovado: aprovadoEsperado, n: exameValido(r.n),
    motivo, respostas: r.respostas.slice() };
}
const idProgresso = (uid, n) => uid + "__p" + n;
const idHistorico = (uid) => uid + "__hist";
function vazio(uid) { return { uid, kind: "history", items: [], last: null, finished: {} }; }
// Aplica um pedido de escrita. `t` é a transacção Firestore; devolve { status, body }.
async function aplicar(db, uid, pedido, agora) {
  agora = agora || Date.now();
  if (!pedido || typeof pedido !== "object") throw bad("Pedido inválido.");
  const tipo = pedido.type;
  if (tipo !== "progress" && tipo !== "result" && tipo !== "clear") throw bad("Tipo inválido.");
  const n = exameValido(pedido.n), at = relogio(pedido.updatedAt || pedido.at, agora);
  const refH = db.collection("exam_attempts").doc(idHistorico(uid));
  const refP = db.collection("exam_attempts").doc(idProgresso(uid, n));
  const estado = tipo === "progress" ? estadoValido(pedido.state) : null;
  let resumo = null, id = null;
  if (tipo === "result") {
    resumo = resultadoValido(pedido.result);
    if (resumo.n !== n) throw bad("Exame inconsistente.");
    id = String(pedido.id || "");
    if (!/^[A-Za-z0-9_-]{8,40}$/.test(id)) throw bad("Identificador inválido.");
  }
  const ultimo = tipo === "result" ? (() => {
    const l = pedido.last || {};
    if (!ordemValida(l.ordem) || l.ordem.length !== resumo.total) throw bad("Ordem inválida.");
    const origens = l.origens === undefined ? null : l.origens;
    if (!origensValidas(origens, resumo.total)) throw bad("Origens inválidas.");
    if (!versaoDistribuicaoValida(l.versaoDistribuicao)) throw bad("Versão de distribuição inválida.");
    return { n, id, at, ordem: l.ordem.slice(), origens, versaoDistribuicao: Number(l.versaoDistribuicao || 1), res: resumo };
  })() : null;
  const fingerprint = tipo === "result" ? crypto.createHash("sha256")
    .update(JSON.stringify({ n, id, at, resumo, ultimo })).digest("hex") : null;
  return db.runTransaction(async (t) => {
    const hSnap = await t.get(refH);
    if (hSnap.exists && hSnap.data().uid !== uid) {
      return { status: 409, body: { error: "Dados de sincronização inconsistentes.", reason: "uid_mismatch" } };
    }
    const h = hSnap.exists ? hSnap.data() : vazio(uid);
    h.items = Array.isArray(h.items) ? h.items : []; h.finished = h.finished || {};
    const fechado = Number(h.finished[n] || 0);
    if (tipo === "progress") {
      const pSnap = await t.get(refP);
      const guardado = pSnap.exists ? pSnap.data() : null;
      if (guardado && guardado.uid !== uid) return { status: 409, body: { error: "Dados de sincronização inconsistentes.", reason: "uid_mismatch" } };
      if (at <= fechado) return { status: 409, body: { error: "Exame já terminado noutro dispositivo.", reason: "finished" } };
      if (guardado && guardado.updatedAt >= at) return { status: 409, body: { error: "Existe uma versão mais recente.", reason: "stale" } };
      t.set(refP, { uid, kind: "progress", n, state: estado, updatedAt: at });
      return { status: 200, body: { ok: true } };
    }
    if (tipo === "clear") {
      const pSnap = await t.get(refP);
      if (pSnap.exists && pSnap.data().uid === uid && pSnap.data().updatedAt <= at) t.delete(refP);
      return { status: 200, body: { ok: true } };
    }
    // result: a mesma chave só pode repetir exactamente o mesmo conteúdo.
    const anterior = h.items.find((x) => x.id === id);
    if (anterior) {
      const mesmaIdentidade = anterior.n === n && anterior.certas === resumo.certas &&
        anterior.total === resumo.total && Math.abs(Number(anterior.nota) - resumo.nota) < 0.001;
      if (!mesmaIdentidade || (anterior.hash && anterior.hash !== fingerprint)) {
        return { status: 409, body: { error: "Identificador de resultado já utilizado.", reason: "id_conflict" } };
      }
      // Registos antigos sem hash continuam compatíveis, mas uma repetição nunca
      // pode reabrir, substituir o último resultado ou alterar a data de fecho.
      return { status: 200, body: { ok: true, duplicate: true } };
    }
    h.items.push({ id, n, certas: resumo.certas, total: resumo.total, nota: resumo.nota, at, hash: fingerprint });
    h.items.sort((a, b) => b.at - a.at); h.items = h.items.slice(0, MAX_HISTORY);
    if (!h.last || ultimo.at >= h.last.at) h.last = ultimo;
    h.finished[n] = Math.max(fechado, at);
    // Firestore exige todas as leituras antes da primeira escrita na transacção.
    const pSnap = await t.get(refP);
    if (pSnap.exists && pSnap.data().uid !== uid) {
      return { status: 409, body: { error: "Dados de sincronização inconsistentes.", reason: "uid_mismatch" } };
    }
    t.set(refH, { uid, kind: "history", items: h.items, last: h.last, finished: h.finished });
    if (pSnap.exists && pSnap.data().updatedAt <= at) t.delete(refP);
    return { status: 200, body: { ok: true } };
  });
}
// Lê tudo o que pertence ao UID.
async function ler(db, uid) {
  const hSnap = await db.collection("exam_attempts").doc(idHistorico(uid)).get();
  const guardado = hSnap.exists ? hSnap.data() : null;
  const h = guardado && guardado.uid === uid ? guardado : vazio(uid);
  const progress = {};
  const refs = [];
  for (let n = 1; n <= MAX_EXAMES; n++) refs.push(db.collection("exam_attempts").doc(idProgresso(uid, n)));
  const snaps = await Promise.all(refs.map((r) => r.get()));
  snaps.forEach((s, i) => { if (s.exists && s.data().uid === uid) progress[i + 1] = { state: s.data().state, updatedAt: s.data().updatedAt }; });
  return { progress, history: h.items || [], last: h.last || null, finished: h.finished || {} };
}
module.exports = { MAX_BODY, MAX_HISTORY, aplicar, ler, estadoValido, resultadoValido, idProgresso, idHistorico };
