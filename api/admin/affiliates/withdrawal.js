"use strict";
const epay = require("../../../lib/epay");
const adminAuth = require("../../../lib/admin");
const affiliates = require("../../../lib/affiliates");
module.exports = async function reviewAffiliateWithdrawal(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const body = req.body || {};
    const id = String(body.withdrawalId || "").trim();
    if (!id || id.length > 180) return epay.json(res, 400, { error: "Pedido de levantamento inválido." });
    const result = await affiliates.reviewWithdrawal(epay.getDb(), id, String(body.action || ""), require("firebase-admin"));
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha na revisão de levantamento afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,404,409,503].includes(error.status) ? error.message : "Não foi possível actualizar o pedido de levantamento." });
  }
};
