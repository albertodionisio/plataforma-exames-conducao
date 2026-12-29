"use strict";
const crypto = require("node:crypto");
const epay = require("../../../lib/epay");
const adminAuth = require("../../../lib/admin");
const payted = require("../../../lib/payted");
module.exports = async function paytedAffiliatePayout(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  let withdrawalRef = null, attemptId = null;
  try {
    const owner = await adminAuth.authenticatedOwner(req);
    const body = req.body || {};
    const id = String(body.withdrawalId || "").trim();
    if (!id || id.length > 180) return epay.json(res, 400, { error: "Pedido de levantamento inválido." });
    const providerConfig = payted.configuration();
    if (!providerConfig.configured || !providerConfig.b2cEnabled || !providerConfig.b2cApproved)
      return epay.json(res, 409, { error: "PayTED B2C ainda não está configurado e aprovado. O pedido permanece aprovado, sem tentativa de transferência." });
    const db = epay.getDb();
    withdrawalRef = db.collection("affiliate_withdrawals").doc(id);
    attemptId = crypto.randomUUID();
    const claim = await db.runTransaction(async tx => {
      const snap = await tx.get(withdrawalRef);
      if (!snap.exists) { const e = new Error("Pedido de levantamento não encontrado."); e.status = 404; throw e; }
      const item = snap.data();
      if (item.status !== "approved") { const e = new Error("Só é possível enviar pedidos previamente aprovados."); e.status = 409; throw e; }
      if (item.paytedTransferState) { const e = new Error("Este pedido já tem uma tentativa PayTED. Consulta o painel PayTED antes de qualquer nova operação."); e.status = 409; throw e; }
      if (!["mpesa","emola"].includes(item.method) || !item.phone || !Number.isSafeInteger(Number(item.netCents)) || Number(item.netCents) < 1) {
        const e = new Error("Os dados da carteira ou o valor líquido do pedido são inválidos."); e.status = 409; throw e;
      }
      tx.update(withdrawalRef, {
        paytedTransferState: "submitting", paytedTransferAttemptId: attemptId,
        paytedTransferStartedAt: epay.serverTimestamp(), paytedTransferStartedBy: owner.uid,
        updatedAt: epay.serverTimestamp()
      });
      return { amount: (Number(item.netCents) / 100).toFixed(2), method: item.method, phone: item.phone };
    });
    let result;
    try {
      result = await payted.transfer({
        amount: Number(claim.amount), method: claim.method, phone: claim.phone,
        reason: "Comissão afiliado ESTRADA-JB " + id.slice(-18)
      });
    } catch (error) {
      await withdrawalRef.update({
        paytedTransferState: "unknown", paytedTransferErrorAt: epay.serverTimestamp(),
        paytedTransferErrorCode: Number.isFinite(error.providerStatus) ? error.providerStatus : null,
        paytedTransferError: "A chamada PayTED não foi confirmada. Verificar o painel do fornecedor antes de qualquer nova tentativa.",
        updatedAt: epay.serverTimestamp()
      });
      return epay.json(res, 502, {
        ok: false, status: "unknown",
        error: "A PayTED não confirmou o resultado da transferência. O pedido ficou bloqueado para evitar um pagamento duplicado; verifica o painel PayTED."
      });
    }
    const providerStatus = String(result.status || result.state || "").toLowerCase();
    const transferId = result.transfer_id || result.id || result.transaction_id || null;
    const explicitAccepted = result.success === true || ["success","completed","paid","pending","processing"].includes(providerStatus);
    const explicitRejected = result.success === false || ["failed","error","rejected"].includes(providerStatus);
    const state = explicitRejected ? "rejected" : explicitAccepted ? "submitted" : "unknown";
    await withdrawalRef.update({
      paytedTransferState: state,
      paytedTransferId: transferId ? String(transferId).slice(0,180) : null,
      paytedTransferProviderStatus: providerStatus || null,
      paytedTransferSubmittedAt: epay.serverTimestamp(),
      paytedTransferResponseRecordedAt: epay.serverTimestamp(),
      paytedTransferError: state === "unknown" ? "Resposta sem estado final reconhecido; confirmar no painel PayTED." : null,
      updatedAt: epay.serverTimestamp()
    });
    return epay.json(res, state === "rejected" ? 502 : 200, {
      ok: state === "submitted", status: state,
      transferId: transferId ? String(transferId) : null,
      providerStatus: providerStatus || null,
      note: state === "submitted"
        ? "Pedido enviado à PayTED. Confirma a transferência no painel antes de marcar o levantamento como pago."
        : state === "rejected"
          ? "A PayTED recusou a transferência. O pedido permanece reservado; revê a causa no painel antes de decidir."
          : "A resposta não permite confirmar o resultado. Não repitas a transferência; verifica o painel PayTED."
    });
  } catch (error) {
    console.error("Falha no envio PayTED de levantamento afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), {
      error: error && [400,401,403,404,409].includes(error.status) ? error.message : "Não foi possível enviar o levantamento à PayTED."
    });
  }
};
