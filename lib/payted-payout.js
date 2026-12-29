"use strict";
const crypto = require("node:crypto");
const payted = require("./payted");

async function submit(db, requestId, admin, actorUid, options) {
  options = options || {};
  const automatic = options.automatic === true;
  const config = payted.configuration();
  if (!config.configured || !config.b2cEnabled || !config.b2cApproved)
    throw Object.assign(new Error("PayTED B2C ainda não está configurado e aprovado."), { status: 409 });
  if (automatic && !config.autoPayoutEnabled)
    throw Object.assign(new Error("O envio automático de levantamentos PayTED está desactivado."), { status: 409 });
  const ref = db.collection("affiliate_withdrawals").doc(String(requestId));
  const attemptId = crypto.randomUUID();
  const claim = await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw Object.assign(new Error("Pedido de levantamento não encontrado."), { status: 404 });
    const item = snap.data();
    if (automatic ? item.status !== "pending" : item.status !== "approved")
      throw Object.assign(new Error(automatic ? "O pedido já não está pendente." : "Só é possível enviar pedidos previamente aprovados."), { status: 409 });
    if (item.paytedTransferState)
      throw Object.assign(new Error("Este pedido já tem uma tentativa PayTED. Consulta o painel do fornecedor antes de qualquer nova operação."), { status: 409 });
    if (!["mpesa","emola"].includes(item.method) || !item.phone ||
        !Number.isSafeInteger(Number(item.netCents)) || Number(item.netCents) < 10000 || Number(item.netCents) > 50000000)
      throw Object.assign(new Error("Os dados da carteira ou o valor líquido do pedido são inválidos para a PayTED."), { status: 409 });
    const now = admin.firestore.FieldValue.serverTimestamp();
    const update = {
      paytedTransferState: "submitting", paytedTransferAttemptId: attemptId,
      paytedTransferStartedAt: now, paytedTransferStartedBy: actorUid || (automatic ? "payted_auto" : null),
      updatedAt: now
    };
    if (automatic) {
      update.status = "approved";
      update.reviewedBy = "payted_auto";
      update.reviewedAt = now;
      update.paytedAutoApproved = true;
    }
    tx.update(ref, update);
    return { amount: (Number(item.netCents) / 100).toFixed(2), method: item.method, phone: item.phone };
  });
  let result;
  try {
    result = await payted.transfer({
      amount: Number(claim.amount), method: claim.method, phone: claim.phone,
      reason: "Comissão afiliado ESTRADA-JB " + String(requestId).slice(-18)
    });
  } catch (error) {
    await ref.update({
      paytedTransferState: "unknown", paytedTransferErrorAt: admin.firestore.FieldValue.serverTimestamp(),
      paytedTransferErrorCode: Number.isFinite(error.providerStatus) ? error.providerStatus : null,
      paytedTransferError: "A chamada PayTED não foi confirmada. Verificar o painel do fornecedor antes de qualquer nova tentativa.",
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
    return { ok: false, status: "unknown", error: "A PayTED não confirmou o resultado. O pedido ficou bloqueado para evitar pagamento duplicado; verifica o painel do fornecedor." };
  }
  const providerStatus = String(result.status || result.state || "").toLowerCase();
  const transferId = result.transfer_id || result.id || result.transaction_id || null;
  const accepted = result.success === true || ["success","completed","paid","pending","processing"].includes(providerStatus);
  const rejected = result.success === false || ["failed","error","rejected"].includes(providerStatus);
  const state = rejected ? "rejected" : accepted ? "submitted" : "unknown";
  await ref.update({
    paytedTransferState: state,
    paytedTransferId: transferId ? String(transferId).slice(0,180) : null,
    paytedTransferProviderStatus: providerStatus || null,
    paytedTransferSubmittedAt: admin.firestore.FieldValue.serverTimestamp(),
    paytedTransferResponseRecordedAt: admin.firestore.FieldValue.serverTimestamp(),
    paytedTransferError: state === "unknown" ? "Resposta sem estado final reconhecido; confirmar no painel PayTED." : null,
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  });
  return {
    ok: state === "submitted", status: state,
    transferId: transferId ? String(transferId) : null,
    providerStatus: providerStatus || null,
    note: state === "submitted"
      ? "Pedido enviado à PayTED. Confirma a transferência no painel antes de marcar o levantamento como pago."
      : state === "rejected"
        ? "A PayTED recusou a transferência. O pedido permanece reservado; revê a causa no painel antes de decidir."
        : "A resposta não permite confirmar o resultado. Não repitas a transferência; verifica o painel PayTED."
  };
}
module.exports = { submit };
