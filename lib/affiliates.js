"use strict";

const crypto = require("node:crypto");

const POLICY = Object.freeze({
  currency: "MZN",
  commissionBps: Object.freeze([1500, 2000, 2500]),
  level2PaidReferrals: 7,
  level3AdditionalPaidReferrals: 10,
  minimumWithdrawalCents: 22500,
  withdrawalFeeBps: 2100
});

function fail(message, status) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

function cents(value) {
  const raw = String(value == null ? "" : value).trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(raw)) return null;
  const parts = raw.split(".");
  const result = Number(parts[0]) * 100 + Number((parts[1] || "").padEnd(2, "0"));
  return Number.isSafeInteger(result) ? result : null;
}

function money(value) {
  return (value / 100).toFixed(2);
}

function normaliseCode(value) {
  return String(value || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
}

function newCode() {
  return crypto.randomBytes(5).toString("hex").toUpperCase();
}

function tierForCount(count, currentTier) {
  const existing = Math.max(1, Math.min(3, Number(currentTier) || 1));
  if (existing >= 3) return 3;
  if (count >= POLICY.level2PaidReferrals + POLICY.level3AdditionalPaidReferrals) return 3;
  if (count >= POLICY.level2PaidReferrals) return 2;
  return existing;
}

function publicProfile(uid, data) {
  return {
    uid,
    code: data.code,
    tier: Number(data.tier) || 1,
    commissionPercent: POLICY.commissionBps[(Number(data.tier) || 1) - 1] / 100,
    paidReferrals: Number(data.paidReferrals) || 0,
    balance: money(Number(data.balanceCents) || 0),
    totalEarned: money(Number(data.totalEarnedCents) || 0),
    minimumWithdrawal: money(POLICY.minimumWithdrawalCents),
    nextTierTarget: (Number(data.tier) || 1) === 1 ? POLICY.level2PaidReferrals :
      (Number(data.tier) || 1) === 2 ? POLICY.level2PaidReferrals + POLICY.level3AdditionalPaidReferrals : null,
    tierHistory: Array.isArray(data.tierHistory) ? data.tierHistory : []
  };
}

async function ensureAffiliate(db, uid, admin) {
  if (!uid) fail("Conta inválida.", 401);
  const profileRef = db.collection("affiliates").doc(uid);
  const existing = await profileRef.get();
  if (existing.exists) return publicProfile(uid, existing.data());
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = newCode();
    const codeRef = db.collection("affiliate_codes").doc(code);
    try {
      await db.runTransaction(async tx => {
        const profileSnap = await tx.get(profileRef);
        if (profileSnap.exists) return;
        const codeSnap = await tx.get(codeRef);
        if (codeSnap.exists) return;
        const now = admin.firestore.FieldValue.serverTimestamp();
        tx.create(codeRef, { affiliateUid: uid, createdAt: now });
        tx.create(profileRef, {
          uid, code, tier: 1, paidReferrals: 0, balanceCents: 0, totalEarnedCents: 0,
          tierHistory: [{ tier: 1, paidReferrals: 0, at: new Date() }],
          createdAt: now, updatedAt: now
        });
      });
      const saved = await profileRef.get();
      if (saved.exists) return publicProfile(uid, saved.data());
    } catch (error) {
      if (attempt === 4) throw error;
    }
  }
  fail("Não foi possível gerar um código de convite único.", 503);
}

async function attributeUser(db, referredUid, rawCode, admin) {
  const code = normaliseCode(rawCode);
  if (!code) return { attributed: false, reason: "no_code" };
  const attributionRef = db.collection("affiliate_attributions").doc(referredUid);
  const codeRef = db.collection("affiliate_codes").doc(code);
  return db.runTransaction(async tx => {
    const attributionSnap = await tx.get(attributionRef);
    if (attributionSnap.exists) return { attributed: false, reason: "already_attributed" };
    const codeSnap = await tx.get(codeRef);
    if (!codeSnap.exists) return { attributed: false, reason: "invalid_code" };
    const affiliateUid = codeSnap.data().affiliateUid;
    if (!affiliateUid || affiliateUid === referredUid) return { attributed: false, reason: "self_referral" };
    const profileRef = db.collection("affiliates").doc(affiliateUid);
    const subscriptionRef = db.collection("subscriptions").doc(referredUid);
    const [profileSnap, subscriptionSnap] = await Promise.all([tx.get(profileRef), tx.get(subscriptionRef)]);
    if (!profileSnap.exists) return { attributed: false, reason: "inactive_code" };
    if (subscriptionSnap.exists) return { attributed: false, reason: "already_subscribed" };
    tx.create(attributionRef, {
      referredUid, affiliateUid, code, createdAt: admin.firestore.FieldValue.serverTimestamp(),
      firstPaidTransactionId: null, firstPaidAt: null, commissionReversed: false
    });
    return { attributed: true };
  });
}

async function recordFirstPaidPurchase(tx, db, data, admin) {
  const uid = String(data.uid || "");
  const transactionId = String(data.transactionId || "");
  const amountCents = cents(data.amount);
  if (!uid || !transactionId || amountCents === null || amountCents <= 0) return { credited: false, reason: "invalid_payment" };
  const attributionRef = db.collection("affiliate_attributions").doc(uid);
  const attributionSnap = await tx.get(attributionRef);
  if (!attributionSnap.exists) return { credited: false, reason: "not_referred" };
  const attribution = attributionSnap.data();
  if (attribution.firstPaidTransactionId) return { credited: false, reason: "not_first_purchase" };
  const affiliateUid = attribution.affiliateUid;
  if (!affiliateUid || affiliateUid === uid) return { credited: false, reason: "invalid_attribution" };
  const profileRef = db.collection("affiliates").doc(affiliateUid);
  const ledgerRef = db.collection("affiliate_ledger").doc("commission_" + transactionId);
  const [profileSnap, ledgerSnap] = await Promise.all([tx.get(profileRef), tx.get(ledgerRef)]);
  if (!profileSnap.exists) return { credited: false, reason: "affiliate_missing" };
  if (ledgerSnap.exists) return { credited: false, reason: "already_credited" };
  const profile = profileSnap.data();
  const tierAtPurchase = Math.max(1, Math.min(3, Number(profile.tier) || 1));
  const rateBps = POLICY.commissionBps[tierAtPurchase - 1];
  const commissionCents = Math.round(amountCents * rateBps / 10000);
  const referralCount = (Number(profile.paidReferrals) || 0) + 1;
  const nextTier = tierForCount(referralCount, tierAtPurchase);
  const now = admin.firestore.FieldValue.serverTimestamp();
  const tierHistory = Array.isArray(profile.tierHistory) && profile.tierHistory.length
    ? profile.tierHistory.slice()
    : [{ tier: tierAtPurchase, paidReferrals: Math.max(0, referralCount - 1), at: profile.createdAt || new Date() }];
  if (nextTier > tierAtPurchase) tierHistory.push({ tier: nextTier, paidReferrals: referralCount, at: new Date() });
  tx.create(ledgerRef, {
    type: "commission", affiliateUid, referredUid: uid, transactionId,
    amountCents: commissionCents, baseAmountCents: amountCents, rateBps,
    tierAtPurchase, status: "available", createdAt: now
  });
  tx.update(attributionRef, {
    firstPaidTransactionId: transactionId,
    firstPaidAt: data.paidAt || now,
    commissionLedgerId: ledgerRef.id,
    commissionReversed: false
  });
  tx.update(profileRef, {
    paidReferrals: referralCount,
    tier: nextTier,
    balanceCents: (Number(profile.balanceCents) || 0) + commissionCents,
    totalEarnedCents: (Number(profile.totalEarnedCents) || 0) + commissionCents,
    tierHistory,
    updatedAt: now,
    ...(nextTier > tierAtPurchase ? { tierUpdatedAt: now } : {})
  });
  return { credited: true, affiliateUid, amountCents: commissionCents, rateBps, tierAtPurchase, tier: nextTier };
}

async function reverseFirstPurchaseInTransaction(tx, db, referredUid, transactionId, reason, admin) {
  const attributionRef = db.collection("affiliate_attributions").doc(referredUid);
  const attributionSnap = await tx.get(attributionRef);
  if (!attributionSnap.exists) return { reversed: false, reason: "not_referred" };
  const attribution = attributionSnap.data();
  if (attribution.firstPaidTransactionId !== transactionId) return { reversed: false, reason: "not_first_purchase" };
  const ledgerId = attribution.commissionLedgerId || ("commission_" + transactionId);
  const commissionRef = db.collection("affiliate_ledger").doc(ledgerId);
  const reversalRef = db.collection("affiliate_ledger").doc("reversal_" + transactionId);
  const profileRef = db.collection("affiliates").doc(attribution.affiliateUid);
  const [commissionSnap, reversalSnap, profileSnap] = await Promise.all([
    tx.get(commissionRef), tx.get(reversalRef), tx.get(profileRef)
  ]);
  if (reversalSnap.exists || attribution.commissionReversed) return { reversed: true, duplicate: true };
  if (!commissionSnap.exists || !profileSnap.exists) return { reversed: false, reason: "commission_missing" };
  const commission = commissionSnap.data();
  const profile = profileSnap.data();
  const amountCents = Number(commission.amountCents);
  if (!Number.isSafeInteger(amountCents) || amountCents <= 0) return { reversed: false, reason: "invalid_commission" };
  const now = admin.firestore.FieldValue.serverTimestamp();
  tx.create(reversalRef, {
    type: "commission_reversal", affiliateUid: attribution.affiliateUid, referredUid,
    transactionId, amountCents: -amountCents, reason: String(reason || "refund_or_cancellation").slice(0, 240),
    reversesLedgerId: ledgerId, createdAt: now
  });
  tx.update(profileRef, {
    balanceCents: (Number(profile.balanceCents) || 0) - amountCents,
    updatedAt: now
  });
  tx.update(attributionRef, { commissionReversed: true, commissionReversedAt: now });
  return { reversed: true, amountCents };
}

async function reverseFirstPurchase(db, referredUid, transactionId, reason, admin) {
  return db.runTransaction(tx => reverseFirstPurchaseInTransaction(tx, db, referredUid, transactionId, reason, admin));
}

async function requestWithdrawal(db, uid, input, admin) {
  const amountCents = cents(input && input.amount);
  if (amountCents === null || amountCents < POLICY.minimumWithdrawalCents)
    fail("O levantamento mínimo é 225 MT.", 400);
  const method = String(input && input.method || "").trim().toLowerCase();
  if (!["mpesa", "emola"].includes(method)) fail("Escolhe M-Pesa ou e-Mola.", 400);
  const phone = String(input && input.phone || "").trim().replace(/[\s()-]/g, "");
  const localPhone = phone.replace(/^\+?258/, "");
  const validPhone = /^\d{9}$/.test(localPhone) && (method === "mpesa"
    ? /^(84|85)\d{7}$/.test(localPhone)
    : /^(86|87|88)\d{7}$/.test(localPhone));
  if (!validPhone) fail("O número indicado não corresponde à rede M-Pesa (84/85) ou e-Mola (86/87/88) seleccionada.", 400);
  const idempotencyKey = String(input && input.idempotencyKey || "").trim();
  if (!/^[A-Za-z0-9._:-]{16,128}$/.test(idempotencyKey))
    fail("Não foi possível validar este pedido. Actualiza a página e tenta novamente.", 400);
  const feeCents = Math.round(amountCents * POLICY.withdrawalFeeBps / 10000);
  const netCents = amountCents - feeCents;
  if (netCents <= 0) fail("O valor líquido do levantamento deve ser positivo.", 400);
  const profileRef = db.collection("affiliates").doc(uid);
  const requestId = "withdrawal_" + crypto.createHash("sha256").update(uid).update(":").update(idempotencyKey).digest("hex");
  const requestRef = db.collection("affiliate_withdrawals").doc(requestId);
  const ledgerRef = db.collection("affiliate_ledger").doc("withdrawal_" + requestId);
  return db.runTransaction(async tx => {
    const [requestSnap, profileSnap] = await Promise.all([tx.get(requestRef), tx.get(profileRef)]);
    if (requestSnap.exists) {
      const existing = requestSnap.data();
      if (Number(existing.amountCents) !== amountCents || existing.method !== method || existing.phone !== phone)
        fail("Esta chave já foi utilizada noutro pedido. Actualiza a página para iniciar um novo levantamento.", 409);
      return {
        id: requestRef.id, amount: money(Number(existing.amountCents) || 0),
        fee: money(Number(existing.feeCents) || 0), net: money(Number(existing.netCents) || 0),
        status: existing.status || "pending", duplicate: true
      };
    }
    if (!profileSnap.exists) fail("Activa primeiro o teu perfil de afiliado.", 400);
    const profile = profileSnap.data();
    const balance = Number(profile.balanceCents) || 0;
    if (balance < amountCents) fail("O saldo disponível é insuficiente para este levantamento.", 400);
    const now = admin.firestore.FieldValue.serverTimestamp();
    const keyHash = crypto.createHash("sha256").update(idempotencyKey).digest("hex");
    tx.update(profileRef, { balanceCents: balance - amountCents, updatedAt: now });
    tx.create(ledgerRef, {
      type: "withdrawal_request", affiliateUid: uid, withdrawalId: requestRef.id,
      amountCents: -amountCents, feeCents, netCents, status: "reserved",
      idempotencyKeyHash: keyHash, createdAt: now
    });
    tx.create(requestRef, {
      affiliateUid: uid, amountCents, feeCents, netCents, currency: "MZN",
      method, phone, status: "pending", ledgerId: ledgerRef.id,
      idempotencyKeyHash: keyHash, createdAt: now, updatedAt: now
    });
    return { id: requestRef.id, amount: money(amountCents), fee: money(feeCents), net: money(netCents), status: "pending", duplicate: false };
  });
}
async function reviewWithdrawal(db, requestId, action, admin, options) {
  options = options || {};
  const actorUid = String(options.actorUid || "").trim();
  if (!["approve", "reject", "paid"].includes(action)) fail("Acção de levantamento inválida.", 400);
  const requestRef = db.collection("affiliate_withdrawals").doc(requestId);
  return db.runTransaction(async tx => {
    const requestSnap = await tx.get(requestRef);
    if (!requestSnap.exists) fail("Pedido de levantamento não encontrado.", 404);
    const request = requestSnap.data();
    if (action === "approve") {
      if (request.status !== "pending") fail("Só é possível aprovar pedidos pendentes.", 409);
      const profileSnap = await tx.get(db.collection("affiliates").doc(request.affiliateUid));
      if (!profileSnap.exists || (Number(profileSnap.data().balanceCents) || 0) < 0)
        fail("O saldo ficou negativo após uma reversão. Rejeita o pedido ou aguarda novas comissões antes de aprovar.", 409);
      tx.update(requestRef, { status: "approved", reviewedBy: actorUid || null, reviewedAt: admin.firestore.FieldValue.serverTimestamp(), updatedAt: admin.firestore.FieldValue.serverTimestamp() });
      return { status: "approved" };
    }
    if (action === "paid") {
      const paymentReference = String(options.paymentReference || "").trim();
      if (!/^[A-Za-z0-9._:/-]{4,160}$/.test(paymentReference))
        fail("Indica a referência da transferência M-Pesa/e-Mola para confirmar o pagamento.", 400);
      const referenceId = crypto.createHash("sha256")
        .update(String(request.method || "")).update(":").update(paymentReference.toUpperCase()).digest("hex");
      const referenceRef = db.collection("affiliate_payout_references").doc(referenceId);
      const referenceSnap = await tx.get(referenceRef);
      if (referenceSnap.exists && referenceSnap.data().withdrawalId !== requestId)
        fail("Esta referência já está associada a outro levantamento.", 409);
      if (request.status === "paid") {
        if (request.paymentReference === paymentReference && referenceSnap.exists)
          return { status: "paid", duplicate: true };
        fail("Este levantamento já foi marcado como pago com outra referência.", 409);
      }
      if (request.status !== "approved") fail("O pedido tem de estar aprovado antes de ser marcado como pago.", 409);
      const now = admin.firestore.FieldValue.serverTimestamp();
      tx.create(referenceRef, {
        withdrawalId: requestId, affiliateUid: request.affiliateUid,
        method: request.method, paymentReference, createdAt: now
      });
      tx.update(requestRef, {
        status: "paid", paymentReference, paidBy: actorUid || null,
        paidAt: now, updatedAt: now
      });
      return { status: "paid", duplicate: false };
    }
    if (request.status === "rejected") return { status: "rejected", duplicate: true };
    if (!["pending", "approved"].includes(request.status)) fail("Este pedido já não pode ser rejeitado.", 409);
    const profileRef = db.collection("affiliates").doc(request.affiliateUid);
    const releaseRef = db.collection("affiliate_ledger").doc("release_" + requestId);
    const [profileSnap, releaseSnap] = await Promise.all([tx.get(profileRef), tx.get(releaseRef)]);
    if (!profileSnap.exists) fail("Perfil de afiliado não encontrado.", 409);
    if (!releaseSnap.exists) {
      const profile = profileSnap.data();
      const now = admin.firestore.FieldValue.serverTimestamp();
      tx.create(releaseRef, {
        type: "withdrawal_release", affiliateUid: request.affiliateUid,
        withdrawalId: requestId, amountCents: Number(request.amountCents),
        status: "available", createdAt: now
      });
      tx.update(profileRef, {
        balanceCents: (Number(profile.balanceCents) || 0) + Number(request.amountCents),
        updatedAt: now
      });
    }
    tx.update(requestRef, { status: "rejected", rejectedBy: actorUid || null, rejectedAt: admin.firestore.FieldValue.serverTimestamp(), updatedAt: admin.firestore.FieldValue.serverTimestamp() });
    return { status: "rejected" };
  });
}

module.exports = {
  POLICY, cents, money, normaliseCode, tierForCount, ensureAffiliate, attributeUser,
  recordFirstPaidPurchase, reverseFirstPurchase, reverseFirstPurchaseInTransaction, requestWithdrawal, reviewWithdrawal, publicProfile
};
