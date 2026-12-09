"use strict";
const lib = require("../../lib/epay");
const sync = require("../../lib/sync");
module.exports = async function syncState(req, res) {
  if (req.method !== "GET" && req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return lib.json(res, 405, { error: "Método não permitido." }); }
  try {
    const user = await lib.authenticatedUser(req);
    const db = lib.getDb();
    if (req.method === "GET") return lib.json(res, 200, await sync.ler(db, user.uid));
    const raw = await lib.readRawBody(req);
    if (raw.length > sync.MAX_BODY) return lib.json(res, 413, { error: "Pedido demasiado grande." });
    const out = await sync.aplicar(db, user.uid, lib.parseJson(raw));
    return lib.json(res, out.status, out.body);
  } catch (error) {
    console.error("Falha na sincronização ESTRADA:", error && error.message);
    return lib.json(res, lib.safeError(error), { error: error && (error.status === 401 || error.status === 400) ? error.message :
      "Não foi possível sincronizar. O exame continua guardado neste dispositivo." });
  }
};
