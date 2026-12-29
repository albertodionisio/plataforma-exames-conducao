"use strict";
const lib = require("../../lib/epay");
const payted = require("../../lib/payted");
module.exports = async function createPaytedPayment(req, res) {
  let paymentRef = null, createdNew = false;
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return lib.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await lib.authenticatedUser(req);
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const plan = lib.PLANS[body.planCode];
    if (!plan) return lib.json(res, 400, { error: "Escolhe um plano pago válido." });
    const idempotencyKey = String(req.headers["idempotency-key"] || "").trim();
    if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(idempotencyKey))
      return lib.json(res, 400, { error: "Pedido de pagamento inválido. Actualiza a página e tenta novamente." });
    const requestId = lib.checkoutTransactionId(user.uid, idempotencyKey);
    const db = lib.getDb();
    paymentRef = db.collection("payment_transactions").doc(requestId);
    const externalReference = "estrada_" + requestId;
    const created = await db.runTransaction(async tx => {
      const snap = await tx.get(paymentRef);
      if (snap.exists) {
        const old = snap.data();
        if (old.uid !== user.uid) { const e = new Error("Referência de pagamento inválida."); e.status = 403; throw e; }
        if (old.planCode !== body.planCode || old.provider !== "payted")
          return { conflict: true, existing: true, data: old };
        const updatedAtMs = old.updatedAt && typeof old.updatedAt.toMillis === "function" ? old.updatedAt.toMillis() : 0;
        const expired = old.status === "creating" && (!updatedAtMs || Date.now() - updatedAtMs > 120000);
        if (old.paymentUrl || ["pending","paid","cancelled","refunded","creation_unknown"].includes(old.status) || (old.status === "creating" && !expired))
          return { existing: true, data: old };
        if (old.status === "failed") {
          tx.update(paymentRef, { status: "creating", updatedAt: lib.serverTimestamp() });
          return { existing: false, retry: true };
        }
        if (expired) {
          tx.update(paymentRef, { status: "creation_unknown", updatedAt: lib.serverTimestamp() });
          return { existing: true, data: { ...old, status: "creation_unknown" } };
        }
        return { existing: true, data: old };
      }
      const classification = lib.commercialClassForTransaction({
        planCode: body.planCode, amount: plan.amount.toFixed(2), providerEnvironment: payted.configuration().environment
      });
      tx.create(paymentRef, {
        uid: user.uid, accountUid: user.uid, planCode: body.planCode, planName: plan.name,
        exams: plan.exams, amount: plan.amount.toFixed(2), currency: "MZN",
        durationDays: plan.days, graceDays: plan.graceDays, status: "creating",
        provider: "payted", providerEnvironment: payted.configuration().environment,
        ...classification, commercialClassifiedAt: lib.serverTimestamp(),
        externalReference, idempotencyKey, createdAt: lib.serverTimestamp(), updatedAt: lib.serverTimestamp()
      });
      return { existing: false, retry: false };
    });
    createdNew = !created.existing;
    if (created.existing) {
      if (created.conflict) return lib.json(res, 409, { error: "Esta chave já foi usada noutro pagamento. Actualiza a página." });
      if (created.data.paymentUrl) return lib.json(res, 200, {
        transactionId: requestId, payment_url: created.data.paymentUrl, status: created.data.status, provider: "payted"
      });
      return lib.json(res, 409, { error: created.data.status === "creation_unknown" ? "O resultado da criação PayTED é incerto. Verifica o dashboard do fornecedor antes de tentar novamente para evitar checkouts duplicados." : "O pagamento está a ser preparado ou já foi processado. Consulta o estado antes de repetir." });
    }
    const origin = lib.baseUrl(req);
    const checkout = await payted.createCheckout({
      amount: plan.amount, externalReference, transactionId: requestId, planCode: body.planCode,
      returnUrl: origin + "/?payment=" + encodeURIComponent(requestId) + "#/planos-payted",
      cancelUrl: origin + "/?payment=" + encodeURIComponent(requestId) + "#/planos-payted"
    });
    await paymentRef.update({
      providerPaymentId: checkout.paymentId, paymentUrl: checkout.checkoutUrl,
      status: checkout.status, updatedAt: lib.serverTimestamp()
    });
    return lib.json(res, 201, {
      transactionId: requestId, payment_url: checkout.checkoutUrl, status: checkout.status, provider: "payted"
    });
  } catch (error) {
    if (paymentRef && createdNew) {
      const definitiveFailure = [400,401,403,404,409,422].includes(Number(error.status)) ||
        (Number.isFinite(error.providerStatus) && error.providerStatus < 500);
      try { await paymentRef.update({ status: definitiveFailure ? "failed" : "creation_unknown", updatedAt: lib.serverTimestamp() }); } catch (_) {}
    }
    console.error("Falha ao criar checkout PayTED:", error && error.message);
    return lib.json(res, lib.safeError(error), { error: error && [400,401,403,409].includes(error.status)
      ? error.message : "Não foi possível iniciar o pagamento PayTED. Tenta novamente mais tarde." });
  }
};
