"use strict";
const epay = require("../../lib/epay");
const affiliates = require("../../lib/affiliates");
module.exports = async function affiliateAttribute(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await epay.authenticatedUser(req);
    const code = req.body && req.body.referralCode;
    const result = await affiliates.attributeUser(epay.getDb(), user.uid, code, require("firebase-admin"));
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha na atribuição de afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status) ? error.message : "Não foi possível guardar o código de convite." });
  }
};
