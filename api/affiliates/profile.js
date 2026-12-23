"use strict";
const epay = require("../../lib/epay");
const affiliates = require("../../lib/affiliates");
module.exports = async function affiliateProfile(req, res) {
  if (req.method !== "GET" && req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await epay.authenticatedUser(req);
    if (req.method === "POST") {
      const profile = await affiliates.ensureAffiliate(epay.getDb(), user.uid, require("firebase-admin"));
      const origin = epay.baseUrl(req);
      return epay.json(res, 200, { profile, referralLink: origin + "/?ref=" + encodeURIComponent(profile.code) + "#/entrar" });
    }
    const snap = await epay.getDb().collection("affiliates").doc(user.uid).get();
    if (!snap.exists) return epay.json(res, 200, { active: false, profile: null });
    const profile = affiliates.publicProfile(user.uid, snap.data());
    const origin = epay.baseUrl(req);
    return epay.json(res, 200, { active: true, profile, referralLink: origin + "/?ref=" + encodeURIComponent(profile.code) + "#/entrar" });
  } catch (error) {
    console.error("Falha no perfil de afiliado:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status) ? error.message : "Não foi possível consultar o perfil de afiliado." });
  }
};
