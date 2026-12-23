"use strict";
const epay = require("../../lib/epay");
const affiliates = require("../../lib/affiliates");
module.exports = async function affiliateAttribute(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await epay.authenticatedUser(req);
    const code = req.body && req.body.referralCode;
    const admin = require("firebase-admin");
    const account = await admin.auth(epay.getAdmin()).getUser(user.uid);
    const createdAt = Date.parse(account.metadata && account.metadata.creationTime || "");
    const authAt = Number(user.auth_time) * 1000;
    // Atribuição só na sessão de criação da conta; o código guardado pelo
    // link pode aguardar até 30 dias, mas não pode ser aplicado a contas antigas.
    if (!Number.isFinite(createdAt) || !Number.isFinite(authAt) || Math.abs(authAt - createdAt) > 10 * 60 * 1000)
      return epay.json(res, 200, { attributed: false, reason: "not_signup_session" });
    const result = await affiliates.attributeUser(epay.getDb(), user.uid, code, admin);
    return epay.json(res, 200, result);
  } catch (error) {
    console.error("Falha na atribuição de afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status) ? error.message : "Não foi possível guardar o código de convite." });
  }
};
