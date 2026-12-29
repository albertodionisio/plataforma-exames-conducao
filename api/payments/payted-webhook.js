"use strict";
const lib = require("../../lib/epay");
const payted = require("../../lib/payted");
module.exports = async function paytedWebhook(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return lib.json(res, 405, { error: "Método não permitido." }); }
  try {
    const raw = await lib.readRawBody(req);
    if (!payted.verifyWebhook(raw, req.headers["x-payted-signature"]))
      return lib.json(res, 401, { error: "Assinatura do webhook PayTED inválida." });
    const payload = lib.parseJson(raw);
    const payment = payted.normalisePayment(payload);
    if (!payment || !payment.id || !payment.external_reference || !payment.status)
      return lib.json(res, 200, { received: true, ignored: true, reason: "evento sem dados de pagamento reconhecidos" });
    const result = await lib.applyProviderPayment(lib.getAdmin().firestore(), payment);
    if (!result.matched && !["external_reference inválida", "transacção não encontrada"].includes(result.reason))
      return lib.json(res, 400, { error: "Dados do pagamento PayTED não correspondem à transacção ESTRADA-JB." });
    return lib.json(res, 200, {
      received: true, provider: "payted", matched: result.matched,
      ignored: !result.matched, duplicate: !!result.duplicate
    });
  } catch (error) {
    console.error("Falha no webhook PayTED:", error && error.message);
    return lib.json(res, lib.safeError(error), { error: "Não foi possível processar o webhook PayTED." });
  }
};
module.exports.config = { api: { bodyParser: false } };
