"use strict";
const assert = require("node:assert/strict");
const affiliates = require("../lib/affiliates");

class FakeDb {
  constructor() { this.data = new Map(); this.serial = Promise.resolve(); this.counter = 0; }
  collection(name) {
    const db = this;
    return {
      doc(id) {
        const key = id || "auto_" + (++db.counter);
        return {
          id: key, collection: name,
          get: async () => db.snapshot(name, key),
          _key: name + "/" + key
        };
      }
    };
  }
  snapshot(collection, id) {
    const value = this.data.get(collection + "/" + id);
    return { exists: value !== undefined, id, data: () => value && structuredClone(value) };
  }
  async runTransaction(fn) {
    let resolve;
    const previous = this.serial;
    this.serial = new Promise(r => { resolve = r; });
    await previous;
    const writes = [];
    const tx = {
      get: async ref => this.snapshot(ref.collection, ref.id),
      create: (ref, data) => writes.push({ kind: "create", ref, data: structuredClone(data) }),
      update: (ref, data) => writes.push({ kind: "update", ref, data: structuredClone(data) }),
      set: (ref, data, options) => writes.push({ kind: options && options.merge ? "merge" : "set", ref, data: structuredClone(data) })
    };
    try {
      const result = await fn(tx);
      for (const write of writes) {
        const key = write.ref._key;
        const current = this.data.get(key);
        if (write.kind === "create" && current !== undefined) throw new Error("already exists");
        if (write.kind === "update" && current === undefined) throw new Error("missing document");
        if (write.kind === "merge" || write.kind === "update") this.data.set(key, { ...(current || {}), ...write.data });
        else this.data.set(key, write.data);
      }
      return result;
    } finally { resolve(); }
  }
  seed(collection, id, data) { this.data.set(collection + "/" + id, structuredClone(data)); }
  read(collection, id) { return this.snapshot(collection, id).data(); }
}
const admin = { firestore: {
  FieldValue: { serverTimestamp: () => new Date() },
  Timestamp: { fromMillis: value => new Date(value) }
} };
async function main() {
  assert.equal(affiliates.cents("21"), 2100);
  assert.equal(affiliates.cents("21.01"), 2101);
  assert.equal(affiliates.cents("-1"), null);
  assert.equal(affiliates.tierForCount(7, 1), 2);
  assert.equal(affiliates.tierForCount(17, 2), 3);
  assert.equal(affiliates.tierForCount(1, 3), 3);

  const db = new FakeDb();
  db.seed("affiliates", "ownerA", { uid: "ownerA", code: "ABC123", tier: 1, paidReferrals: 0, balanceCents: 0, totalEarnedCents: 0 });
  db.seed("affiliate_codes", "ABC123", { affiliateUid: "ownerA" });
  const attributed = await affiliates.attributeUser(db, "user1", "abc-123", admin);
  assert.equal(attributed.attributed, true);
  const repeated = await affiliates.attributeUser(db, "user1", "ABC123", admin);
  assert.equal(repeated.reason, "already_attributed");
  const self = await affiliates.attributeUser(db, "ownerA", "ABC123", admin);
  assert.equal(self.reason, "self_referral");

  const paid = await db.runTransaction(tx => affiliates.recordFirstPaidPurchase(tx, db, {
    uid: "user1", transactionId: "11111111-1111-4111-8111-111111111111", amount: "50.00", paidAt: new Date()
  }, admin));
  assert.equal(paid.credited, true);
  assert.equal(paid.amountCents, 750);
  assert.equal(db.read("affiliates", "ownerA").balanceCents, 750);

  const renewal = await db.runTransaction(tx => affiliates.recordFirstPaidPurchase(tx, db, {
    uid: "user1", transactionId: "22222222-2222-4222-8222-222222222222", amount: "150.00", paidAt: new Date()
  }, admin));
  assert.equal(renewal.reason, "not_first_purchase");
  assert.equal(db.read("affiliates", "ownerA").balanceCents, 750);

  const reversed = await affiliates.reverseFirstPurchase(db, "user1", "11111111-1111-4111-8111-111111111111", "refund", admin);
  assert.equal(reversed.reversed, true);
  const reversedAgain = await affiliates.reverseFirstPurchase(db, "user1", "11111111-1111-4111-8111-111111111111", "refund", admin);
  assert.equal(reversedAgain.duplicate, true);
  assert.equal(db.read("affiliates", "ownerA").balanceCents, 0);
  assert.equal(db.read("affiliates", "ownerA").paidReferrals, 1);

  const tierDb = new FakeDb();
  tierDb.seed("affiliates", "tierOwner", { uid: "tierOwner", code: "TIER01", tier: 1, paidReferrals: 0, balanceCents: 0, totalEarnedCents: 0 });
  for (let i = 1; i <= 18; i++) {
    const uid = "ref" + i;
    tierDb.seed("affiliate_attributions", uid, { referredUid: uid, affiliateUid: "tierOwner", firstPaidTransactionId: null });
    const credit = await tierDb.runTransaction(tx => affiliates.recordFirstPaidPurchase(tx, tierDb, {
      uid, transactionId: String(i).padStart(8, "0") + "-1111-4111-8111-111111111111", amount: "100.00"
    }, admin));
    if (i === 7) assert.equal(credit.rateBps, 1500);
    if (i === 8) assert.equal(credit.rateBps, 2000);
    if (i === 17) assert.equal(credit.rateBps, 2000);
    if (i === 18) assert.equal(credit.rateBps, 2500);
  }
  const tierProfile = tierDb.read("affiliates", "tierOwner");
  assert.equal(tierProfile.tier, 3);
  assert.equal(tierProfile.paidReferrals, 18);
  assert.deepEqual(tierProfile.tierHistory.map(item => item.tier), [1, 2, 3]);

  assert.equal(affiliates.POLICY.minimumWithdrawalCents, 22500);
  const payoutDb = new FakeDb();
  payoutDb.seed("affiliates", "payoutOwner", { uid: "payoutOwner", tier: 1, paidReferrals: 0, balanceCents: 50000, totalEarnedCents: 50000 });
  const payout = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "225", method: "mpesa", phone: "841234567", idempotencyKey: "withdrawal-test-key-001"
  }, admin);
  assert.equal(payout.amount, "225.00");
  assert.equal(payout.fee, "47.25");
  assert.equal(payout.net, "177.75");
  assert.equal(payoutDb.read("affiliates", "payoutOwner").balanceCents, 27500);
  const duplicatePayout = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "225", method: "mpesa", phone: "841234567", idempotencyKey: "withdrawal-test-key-001"
  }, admin);
  assert.equal(duplicatePayout.id, payout.id);
  assert.equal(duplicatePayout.duplicate, true);
  assert.equal(payoutDb.read("affiliates", "payoutOwner").balanceCents, 27500,
    "repetir o mesmo pedido não pode descontar o saldo novamente");
  const reusedKey = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "230", method: "mpesa", phone: "841234567", idempotencyKey: "withdrawal-test-key-001"
  }, admin).then(() => false, error => error.status === 409);
  assert.equal(reusedKey, true, "uma chave não pode ser reutilizada com outro valor");
  await affiliates.reviewWithdrawal(payoutDb, payout.id, "reject", admin);
  assert.equal(payoutDb.read("affiliates", "payoutOwner").balanceCents, 50000);
  const belowMinimum = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "224.99", method: "emola", phone: "861234567", idempotencyKey: "withdrawal-test-key-002"
  }, admin).then(() => false, () => true);
  assert.equal(belowMinimum, true);
  const wrongNetworkPrefix = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "225", method: "mpesa", phone: "861234567", idempotencyKey: "withdrawal-test-key-006"
  }, admin).then(() => false, error => error.status === 400);
  assert.equal(wrongNetworkPrefix, true, "o prefixo deve corresponder à carteira escolhida");
  const approved = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "225", method: "emola", phone: "+258861234567", idempotencyKey: "withdrawal-test-key-003"
  }, admin);
  assert.equal((await affiliates.reviewWithdrawal(payoutDb, approved.id, "approve", admin, { actorUid: "owner" })).status, "approved");
  const paidWithoutReference = await affiliates.reviewWithdrawal(payoutDb, approved.id, "paid", admin, { actorUid: "owner" }).then(() => false, error => error.status === 400);
  assert.equal(paidWithoutReference, true, "não se pode marcar como pago sem referência da transferência");
  assert.equal((await affiliates.reviewWithdrawal(payoutDb, approved.id, "paid", admin, { actorUid: "owner", paymentReference: "MPESA-20261228-001" })).status, "paid");
  const paidAgain = await affiliates.reviewWithdrawal(payoutDb, approved.id, "paid", admin, { actorUid: "owner", paymentReference: "MPESA-20261228-001" });
  assert.equal(paidAgain.duplicate, true, "repetir a confirmação com a mesma referência deve ser idempotente");
  const secondApproved = await affiliates.requestWithdrawal(payoutDb, "payoutOwner", {
    amount: "225", method: "emola", phone: "+258861234567", idempotencyKey: "withdrawal-test-key-005"
  }, admin);
  await affiliates.reviewWithdrawal(payoutDb, secondApproved.id, "approve", admin, { actorUid: "owner" });
  const reusedPaymentReference = await affiliates.reviewWithdrawal(payoutDb, secondApproved.id, "paid", admin, {
    actorUid: "owner", paymentReference: "MPESA-20261228-001"
  }).then(() => false, error => error.status === 409);
  assert.equal(reusedPaymentReference, true, "uma referência não pode liquidar dois levantamentos diferentes");

  const concurrentDb = new FakeDb();
  concurrentDb.seed("affiliates", "concurrentOwner", { uid: "concurrentOwner", tier: 1, paidReferrals: 0, balanceCents: 22500, totalEarnedCents: 22500 });
  const concurrent = await Promise.all([
    affiliates.requestWithdrawal(concurrentDb, "concurrentOwner", {
      amount: "225", method: "mpesa", phone: "841234567", idempotencyKey: "withdrawal-concurrent-001"
    }, admin),
    affiliates.requestWithdrawal(concurrentDb, "concurrentOwner", {
      amount: "225", method: "mpesa", phone: "841234567", idempotencyKey: "withdrawal-concurrent-001"
    }, admin)
  ]);
  assert.equal(concurrent[0].id, concurrent[1].id, "pedidos simultâneos idênticos devem convergir para um único levantamento");
  assert.equal(concurrentDb.read("affiliates", "concurrentOwner").balanceCents, 0,
    "pedidos simultâneos não podem descontar o mesmo saldo duas vezes");

  const blockedDb = new FakeDb();
  blockedDb.seed("affiliates", "blockedOwner", { uid: "blockedOwner", tier: 1, paidReferrals: 1, balanceCents: 50000, totalEarnedCents: 50000 });
  const blockedRequest = await affiliates.requestWithdrawal(blockedDb, "blockedOwner", {
    amount: "225", method: "mpesa", phone: "841234567", idempotencyKey: "withdrawal-test-key-004"
  }, admin);
  blockedDb.seed("affiliates", "blockedOwner", { uid: "blockedOwner", tier: 1, paidReferrals: 1, balanceCents: -750, totalEarnedCents: 5000 });
  const blockedApproval = await affiliates.reviewWithdrawal(blockedDb, blockedRequest.id, "approve", admin).then(() => false, error => error.status === 409);
  assert.equal(blockedApproval, true, "um saldo negativo após reversão não pode ser aprovado para transferência");
  console.log("testar-afiliados: OK");
}
main().catch(error => { console.error(error); process.exit(1); });
