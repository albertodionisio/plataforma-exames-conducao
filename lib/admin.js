"use strict";
const epay = require("./epay");

// A autorização falha fechada: sem ADMIN_OWNER_UID configurado no ambiente
// do servidor, nenhuma conta recebe acesso administrativo.
async function authenticatedOwner(req) {
  const configuredUid = String(process.env.ADMIN_OWNER_UID || "").trim();
  if (!configuredUid) {
    const error = new Error("A autorização administrativa ainda não está configurada.");
    error.status = 503;
    throw error;
  }
  const user = await epay.authenticatedUser(req);
  if (!user || typeof user.uid !== "string" || user.uid !== configuredUid) {
    const error = new Error("Acesso não autorizado.");
    error.status = 403;
    throw error;
  }
  return { uid: user.uid };
}

module.exports = { authenticatedOwner };
