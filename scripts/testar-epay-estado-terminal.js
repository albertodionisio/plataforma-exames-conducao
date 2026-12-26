#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const Module = require("node:module");

const documents = new Map();
const writes = [];
const fakeAdmin = {
  firestore() { return db; }
};
fakeAdmin.firestore.FieldValue = { serverTimestamp: () => ({ serverTimestamp: true }) };
fakeAdmin.firestore.Timestamp = {
  fromMillis: value => ({ toMillis: () => value }),
  now: () => ({ toMillis: () => Date.now() })
};
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) {
  if (request === "firebase-admin") return fakeAdmin;
  return originalLoad.call(this, request, parent, isMain);
};

function reference(collection, id) {
  return {
    collection, id,
    async get() {
      const value = documents.get(collection + "/" + id);
      return { exists: value !== undefined, data: () => value && { ...value } };
    }
  };
}
const db = {
  collection(name) { return { doc: id => reference(name, id) }; },
  async runTransaction(work) {
    return work({
      async get(ref) {
        const value = documents.get(ref.collection + "/" + ref.id);
        return { exists: value !== undefined, data: () => value && { ...value } };
      },
      create(ref, value) {
        writes.push({ type: "create", ref });
        documents.set(ref.collection + "/" + ref.id, { ...value });
      },
      update(ref, patch) {
        writes.push({ type: "update", ref });
        documents.set(ref.collection + "/" + ref.id, { ...documents.get(ref.collection + "/" + ref.id), ...patch });
      },
      set(ref, value) {
        writes.push({ type: "set", ref });
        documents.set(ref.collection + "/" + ref.id, { ...value });
      }
    });
  }
};

(async () => {
  const lib = require("../lib/epay");
  const id = "123e4567-e89b-42d3-a456-426614174000";
  const key = "payment_transactions/" + id;
  const base = {
    uid: "uid-account", accountUid: "uid-account", planCode: "monthly_full",
    planName: "Mensal Completo", exams: 51, amount: "150.00", currency: "MZN",
    durationDays: 30, graceDays: 5, providerPaymentId: "provider-1",
    providerEnvironment: "sandbox", commercialClass: "test"
  };
  documents.set(key, { ...base, status: "paid", subscriptionActivated: true });
  for (const status of ["pending", "failed"]) {
    writes.length = 0;
    const result = await lib.applyProviderPayment(db, {
      id: "provider-1", external_reference: "estrada_" + id,
      amount: "150.00", currency: "MZN", status
    });
    assert.equal(result.matched, true);
    assert.equal(result.status, "paid", "evento tardio não pode rebaixar estado pago");
    assert.equal(result.subscriptionActivated, true);
    assert.equal(result.duplicate, true);
    assert.equal(documents.get(key).status, "paid");
    assert.equal(writes.length, 0, "evento tardio não deve escrever nem alterar a subscrição");
  }

  // Um cancelamento/reembolso assinado depois do pagamento reverte a
  // comissão da primeira compra, sem permitir que um aviso paid atrasado
  // reactive a mesma transacção.
  documents.set("affiliate_attributions/uid-account", {
    referredUid: "uid-account", affiliateUid: "affiliate-owner",
    firstPaidTransactionId: id, commissionLedgerId: "commission_" + id,
    commissionReversed: false
  });
  documents.set("affiliates/affiliate-owner", { uid: "affiliate-owner", balanceCents: 2250 });
  documents.set("affiliate_ledger/commission_" + id, { amountCents: 2250, affiliateUid: "affiliate-owner" });
  writes.length = 0;
  const cancelled = await lib.applyProviderPayment(db, {
    id: "provider-1", external_reference: "estrada_" + id,
    amount: "150.00", currency: "MZN", status: "refunded"
  });
  assert.equal(cancelled.status, "refunded");
  assert.equal(cancelled.commissionReversed, true);
  assert.equal(documents.get(key).status, "refunded");
  assert.ok(documents.get(key).refundedAt, "o instante do reembolso deve ficar registado");
  assert.equal(documents.get("affiliates/affiliate-owner").balanceCents, 0);
  assert.equal(documents.get("affiliate_attributions/uid-account").commissionReversed, true);
  assert.ok(documents.has("affiliate_ledger/reversal_" + id));

  writes.length = 0;
  const latePaid = await lib.applyProviderPayment(db, {
    id: "provider-1", external_reference: "estrada_" + id,
    amount: "150.00", currency: "MZN", status: "paid"
  });
  assert.equal(latePaid.status, "refunded");
  assert.equal(latePaid.duplicate, true);
  assert.equal(writes.length, 0);

  // Se o pagamento foi marcado como pago mas a activação falhou, eventos
  // antigos não podem rebaixar o estado; um novo evento paid poderá retentar.
  documents.set(key, { ...base, status: "paid", subscriptionActivated: false });
  writes.length = 0;
  const delayedFailure = await lib.applyProviderPayment(db, {
    id: "provider-1", external_reference: "estrada_" + id,
    amount: "150.00", currency: "MZN", status: "failed"
  });
  assert.equal(delayedFailure.status, "paid");
  assert.equal(delayedFailure.subscriptionActivated, false);
  assert.equal(documents.get(key).status, "paid");
  assert.equal(documents.get(key).subscriptionActivated, false);
  assert.equal(writes.length, 0);

  // Cancelamento mantém estado próprio; um reembolso posterior promove-o
  // sem repetir qualquer reversão já processada.
  const id2 = "123e4567-e89b-42d3-a456-426614174001";
  const key2 = "payment_transactions/" + id2;
  documents.set(key2, { ...base, providerPaymentId: "provider-2", status: "paid", subscriptionActivated: false });
  const cancellation = await lib.applyProviderPayment(db, {
    id: "provider-2", external_reference: "estrada_" + id2,
    amount: "150.00", currency: "MZN", status: "cancelled"
  });
  assert.equal(cancellation.status, "cancelled");
  assert.ok(documents.get(key2).cancelledAt);
  assert.equal(documents.get(key2).refundedAt, undefined);
  const refundAfterCancellation = await lib.applyProviderPayment(db, {
    id: "provider-2", external_reference: "estrada_" + id2,
    amount: "150.00", currency: "MZN", status: "refunded"
  });
  assert.equal(refundAfterCancellation.status, "refunded");
  assert.ok(documents.get(key2).refundedAt);

  console.log("testar-epay-estado-terminal: OK");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  Module._load = originalLoad;
});
