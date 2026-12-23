"use strict";
const epay = require("../../../lib/epay");
const adminAuth = require("../../../lib/admin");
const affiliates = require("../../../lib/affiliates");
module.exports = async function reverseAffiliateCommission(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const body = req.body || {};
    const uid = String(body.referredUid || "").trim();
    const transactionId = String(body.transactionId || "").trim();
    if (!uid || uid.length > 128 || !/^[a-f0-9-]{36}$/i.test(transactionId))
      return epay.json(res, 400, { error: "Referência de compra inválida." });
    const result = await affiliates.reverseFirstPurchase(epay.getDb(), uid, transactionId,
      String(body.reason || "refund_or_cancellation"), require("firebase-admin"));
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha na reversão de comissão:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,404,409,503].includes(error.status) ? error.message : "Não foi possível reverter a comissão." });
  }
};
