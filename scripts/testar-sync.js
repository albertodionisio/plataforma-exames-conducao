#!/usr/bin/env node
"use strict";
// GER-037: testes do contrato de sincronização (isolamento por UID, conflitos, idempotência, validação).
const assert = require("node:assert/strict");
const sync = require("../lib/sync");
function fakeDb() {
  const store = new Map();
  const doc = (id) => ({ id, async get() { const v = store.get(id); return { exists: v !== undefined, data: () => v && JSON.parse(JSON.stringify(v)) }; } });
  return { store, collection: () => ({ doc }),
    async runTransaction(fn) {
      const ops = [];
      let iniciouEscrita = false;
      const t = {
        get(r) {
          if (iniciouEscrita) throw new Error("Firestore: todas as leituras devem ocorrer antes das escritas.");
          return r.get();
        },
        set(r, v) { iniciouEscrita = true; ops.push(() => store.set(r.id, JSON.parse(JSON.stringify(v)))); },
        delete(r) { iniciouEscrita = true; ops.push(() => store.delete(r.id)); }
      };
      const out = await fn(t); ops.forEach((o) => o()); return out;
    } };
}
const estado = (extra) => Object.assign({ versao: 4, versaoDistribuicao: 2, ordem: Array.from({ length: 25 }, (_, i) => 24 - i),
  origens: null, i: 3, fim: Date.now() + 3600000, resp: { 0: 1, 2: 3 } }, extra || {});
const prog = (n, at, extra) => ({ type: "progress", n, updatedAt: at, state: estado(extra) });
const resultado = (n, at, id) => ({ type: "result", id: id || "abc12345xyz", n, at, last: { ordem: estado().ordem, origens: null, versaoDistribuicao: 2 },
  result: { certas: 20, erradas: 3, branco: 2, total: 25, nota: 16, aprovado: false, n, motivo: "manual", respostas: [...Array(23).fill(1), null, null] } });
(async () => {
  const db = fakeDb(), A = "uidA", B = "uidB", t0 = 1700000000000, agora = t0 + 1000;
  // gravar e ler; isolamento por UID
  assert.equal((await sync.aplicar(db, A, prog(5, t0), agora)).status, 200);
  assert.equal((await sync.aplicar(db, A, prog(5, t0 + 10), agora)).status, 200, "mais recente ganha");
  const stale = await sync.aplicar(db, A, prog(5, t0 + 5), agora);
  assert.equal(stale.status, 409); assert.equal(stale.body.reason, "stale");
  assert.deepEqual(Object.keys((await sync.ler(db, A)).progress), ["5"]);
  assert.deepEqual((await sync.ler(db, B)).progress, {}, "outra conta não vê o exame");
  assert.deepEqual((await sync.ler(db, B)).history, []);
  // resultado: idempotente, fecha o exame em curso e bloqueia dispositivo atrasado
  assert.equal((await sync.aplicar(db, A, resultado(5, t0 + 100), agora)).status, 200);
  const repetido = await sync.aplicar(db, A, resultado(5, t0 + 100), agora);
  assert.equal(repetido.status, 200);
  assert.equal(repetido.body.duplicate, true, "a repetição exacta deve ser idempotente");
  const ultimoOriginal = (await sync.ler(db, A)).last;
  const colisao = resultado(5, t0 + 100);
  colisao.last.ordem = colisao.last.ordem.slice().reverse();
  const conflito = await sync.aplicar(db, A, colisao, agora);
  assert.equal(conflito.status, 409, "a mesma chave não pode reutilizar-se com outro conteúdo");
  assert.equal(conflito.body.reason, "id_conflict");
  const outroExameMesmoId = await sync.aplicar(db, A, resultado(6, t0 + 101), agora);
  assert.equal(outroExameMesmoId.status, 409, "a mesma chave não pode representar outro exame");
  let r = await sync.ler(db, A);
  assert.deepEqual(r.last, ultimoOriginal, "um retry ou colisão não pode substituir o último resultado");
  assert.equal(r.history.length, 1, "o mesmo id não duplica");
  assert.deepEqual(r.progress, {}, "o exame em curso é apagado ao terminar");
  assert.equal(r.last.res.nota, 16);
  const tardio = await sync.aplicar(db, A, prog(5, t0 + 50), agora);
  assert.equal(tardio.status, 409); assert.equal(tardio.body.reason, "finished");
  assert.equal((await sync.aplicar(db, A, prog(5, t0 + 200), agora)).status, 200, "nova tentativa posterior é aceite");
  // histórico limitado a 20 e último resultado = o mais recente
  for (let k = 0; k < 25; k++) await sync.aplicar(db, A, resultado(7, t0 + 1000 + k, "id" + String(k).padStart(8, "0")), t0 + 5000);
  r = await sync.ler(db, A);
  assert.equal(r.history.length, 20); assert.equal(r.history[0].at, t0 + 1024);
  // um resultado antigo não substitui o último
  await sync.aplicar(db, A, resultado(8, t0 + 10, "antigo00001"), t0 + 5000);
  assert.equal((await sync.ler(db, A)).last.n, 7);
  // limpar
  await sync.aplicar(db, A, prog(9, t0 + 6000), t0 + 7000);
  await sync.aplicar(db, A, { type: "clear", n: 9, updatedAt: t0 + 6500 }, t0 + 7000);
  assert.equal((await sync.ler(db, A)).progress[9], undefined);
  // origens legítimas da distribuição global são aceites no progresso e no último resultado.
  const origensValidas = Array.from({ length: 25 }, (_, i) => "1:" + (i + 1));
  assert.equal((await sync.aplicar(db, B, prog(3, t0 + 8000, { origens: origensValidas }), t0 + 9000)).status, 200);
  const resultadoComOrigens = Object.assign(resultado(3, t0 + 9001, "origenes0001"), {
    last: { ordem: estado().ordem, origens: origensValidas, versaoDistribuicao: 2 }
  });
  assert.equal((await sync.aplicar(db, B, resultadoComOrigens, t0 + 9000)).status, 200);
  assert.deepEqual((await sync.ler(db, B)).progress, {}, "o resultado válido limpa o progresso associado");
  const lastCom = (extra) => Object.assign({ ordem: estado().ordem, origens: origensValidas,
    versaoDistribuicao: 2 }, extra || {});
  const invalidos = [
    prog(0, t0), prog(52, t0), prog(61, t0), prog(5, t0, { ordem: [0, 0, 1] }), prog(5, t0, { ordem: Array.from({ length: 24 }, (_, i) => i) }), prog(5, t0, { ordem: Array.from({ length: 26 }, (_, i) => i) }), Object.assign(resultado(5, t0), { result: { certas: 20, erradas: 2, branco: 2, total: 24, nota: 16, aprovado: false, n: 5, motivo: "manual", respostas: Array(24).fill(1) } }), prog(5, t0, { resp: { 0: 4 } }), prog(5, t0, { resp: { 30: 1 } }),
    prog(5, t0, { i: 25 }), prog(5, t0, { versaoDistribuicao: 0 }), prog(5, t0, { origens: ["x"] }),
    prog(5, t0, { origens: Array(25).fill("0:1") }),
    prog(5, t0, { origens: ["1:1", ...Array.from({ length: 24 }, (_, i) => "1:" + (i + 1))] }),
    prog(5, t0, { origens: ["1:1", "01:1", ...Array.from({ length: 23 }, (_, i) => "1:" + (i + 2))] }),
    prog(5, t0, { origens: Array.from({ length: 25 }, (_, i) => "52:" + (i + 1)) }),
    Object.assign(resultado(5, t0), { last: lastCom({ versaoDistribuicao: 10 }) }),
    Object.assign(resultado(5, t0), { last: lastCom({ versaoDistribuicao: 0 }) }),
    { type: "outro", n: 1, updatedAt: t0 }, prog(5, "agora"),
    Object.assign(resultado(5, t0), { id: "!" }), Object.assign(resultado(5, t0), { n: 6 }),
    Object.assign(resultado(5, t0), { result: { ...resultado(5, t0).result, nota: 100 } }),
    Object.assign(resultado(5, t0), { result: { ...resultado(5, t0).result, aprovado: true } }),
    Object.assign(resultado(5, t0), { result: { ...resultado(5, t0).result, branco: 0 } }),
    Object.assign(resultado(5, t0), { result: { ...resultado(5, t0).result, erradas: 1 } }),
    Object.assign(resultado(5, t0), { result: { ...resultado(5, t0).result, respostas: Array(25).fill(1) } }),
    Object.assign(resultado(5, t0), { result: { ...resultado(5, t0).result, aprovado: null } })
  ];
  for (const p of invalidos) await assert.rejects(() => sync.aplicar(db, B, p, agora), (e) => e.status === 400);
  assert.deepEqual((await sync.ler(db, B)).progress, {}, "pedidos inválidos não gravam nada");
  // o relógio do cliente é limitado ao do servidor (+5 min): não consegue "ganhar para sempre"
  await sync.aplicar(db, B, prog(2, agora + 10 * 365 * 86400000), agora);
  assert.ok((await sync.ler(db, B)).progress[2].updatedAt <= agora + 300000);
  // dados de uma conta nunca ficam em documentos de outra
  for (const [id, v] of db.store) assert.ok(id.startsWith(v.uid + "__"), "id " + id + " pertence ao UID do documento");
  // Documentos com UID interno divergente nunca podem ser lidos, sobrescritos ou apagados.
  const historicoContaminado = fakeDb();
  historicoContaminado.store.set(sync.idHistorico("uidC"), {
    uid: "uidD", kind: "history", items: [{ id: "privado0001", n: 1, certas: 25, total: 25, nota: 20 }],
    last: null, finished: {}
  });
  const leituraHistoricoContaminado = await sync.ler(historicoContaminado, "uidC");
  assert.deepEqual(leituraHistoricoContaminado.history, [], "um histórico com UID divergente não pode ser exposto");
  assert.equal((await sync.aplicar(historicoContaminado, "uidC", prog(1, t0 + 100))).status, 409,
    "uma escrita não pode reutilizar um documento de histórico pertencente a outro UID");

  const progressoContaminado = fakeDb();
  progressoContaminado.store.set(sync.idProgresso("uidC", 2), {
    uid: "uidD", kind: "progress", n: 2, state: estado(), updatedAt: t0
  });
  assert.deepEqual((await sync.ler(progressoContaminado, "uidC")).progress, {},
    "um progresso com UID divergente não pode ser exposto");
  assert.equal((await sync.aplicar(progressoContaminado, "uidC", prog(2, t0 + 100))).status, 409,
    "um progresso de outro UID não pode ser sobrescrito");
  assert.equal((await sync.aplicar(progressoContaminado, "uidC", { type: "clear", n: 2, updatedAt: t0 + 200 })).status, 200);
  assert.equal(progressoContaminado.store.get(sync.idProgresso("uidC", 2)).uid, "uidD",
    "limpar o progresso não pode apagar um documento com UID divergente");

  console.log("testar-sync: OK");
})().catch((e) => { console.error(e); process.exit(1); });
