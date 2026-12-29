"use strict";
const epay = require("../../../lib/epay");
const adminAuth = require("../../../lib/admin");
const paytedPayout = require("../../../lib/payted-payout");
module.exports = async function paytedAffiliatePayout(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const owner = await adminAuth.authenticatedOwner(req);
    const id = String(req.body && req.body.withdrawalId || "").trim();
    if (!id || id.length > 180) return epay.json(res, 400, { error: "Pedido de levantamento inválido." });
    const result = await paytedPayout.submit(epay.getDb(), id, require("firebase-admin"), owner.uid, { automatic: false });
    return epay.json(res, result.ok ? 200 : 502, result);
  } catch (error) {
    console.error("Falha no envio PayTED de levantamento afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), {
      error: error && [400,401,403,404,409].includes(error.status) ? error.message : "Não foi possível enviar o levantamento à PayTED."
    });
  }
};
