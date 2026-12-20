"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");

const CONFIG = Object.freeze({
  users: { collection: "users", order: "createdAt" },
  exams: { collection: "exam_attempts", order: "uid", filter: ["kind", "history"] },
  subscriptions: { collection: "subscriptions", order: "updatedAt" },
  payments: { collection: "payment_transactions", order: "createdAt" }
});
function publicRecord(resource, id, data) {
  if (resource === "users") return { uid: id, email: data.email || null, displayName: data.displayName || null,
    createdAt: data.createdAt || null, updatedAt: data.updatedAt || null };
  if (resource === "subscriptions") return { uid: id, planCode: data.planCode || null, planName: data.planName || null,
    exams: data.exams || null, status: data.status || null, startsAt: data.startsAt || null,
    endsAt: data.endsAt || null, graceUntil: data.graceUntil || null, updatedAt: data.updatedAt || null };
  if (resource === "payments") return { transactionId: id, uid: data.uid || null, planCode: data.planCode || null,
    amount: data.amount || null, currency: data.currency || null, status: data.status || null,
    provider: data.provider || null, providerEnvironment: data.providerEnvironment || null,
    paymentType: data.paymentType || null,
    providerFee: data.providerFee || null, providerNetAmount: data.providerNetAmount || null,
    financialDataSource: data.financialDataSource || null, financialSyncedAt: data.financialSyncedAt || null,
    externalReference: data.externalReference || null, providerPaymentId: data.providerPaymentId || null,
    createdAt: data.createdAt || null, paidAt: data.paidAt || null,
    subscriptionActivated: data.subscriptionActivated === true };
  const items = Array.isArray(data.items) ? data.items.map(item => ({
    id: item.id, n: item.n, certas: item.certas, total: item.total, nota: item.nota, at: item.at
  })) : [];
  return { uid: data.uid || null, items, last: data.last ? {
    n: data.last.n, id: data.last.id, at: data.last.at,
    certas: data.last.res && data.last.res.certas, nota: data.last.res && data.last.res.nota,
    aprovado: data.last.res && data.last.res.aprovado
  } : null };
}
module.exports = async function adminList(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const resource = String(req.query && req.query.resource || "");
    const config = CONFIG[resource];
    if (!config) return epay.json(res, 400, { error: "Módulo administrativo inválido." });
    const rawLimit = req.query && req.query.limit;
    const limit = rawLimit == null ? 25 : Number(rawLimit);
    if (!Number.isInteger(limit) || limit < 1 || limit > 100)
      return epay.json(res, 400, { error: "Limite de página inválido (1–100)." });
    const db = epay.getDb();
    let query = db.collection(config.collection);
    if (config.filter) query = query.where(config.filter[0], "==", config.filter[1]);
    query = query.orderBy(config.order, "desc");
    const cursor = String(req.query && req.query.cursor || "");
    if (cursor) {
      if (cursor.length > 180) return epay.json(res, 400, { error: "Cursor inválido." });
      const cursorDoc = await db.collection(config.collection).doc(cursor).get();
      if (!cursorDoc.exists) return epay.json(res, 400, { error: "Cursor inválido." });
      query = query.startAfter(cursorDoc);
    }
    const snap = await query.limit(limit + 1).get();
    const hasMore = snap.docs.length > limit;
    const docs = snap.docs.slice(0, limit);
    const items = docs.map(doc => publicRecord(resource, doc.id, doc.data()));
    return epay.json(res, 200, { resource, items, hasMore,
      nextCursor: hasMore && docs.length ? docs[docs.length - 1].id : null, limit });
  } catch (error) {
    console.error("Falha na consulta administrativa:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status)
      ? error.message : "Não foi possível consultar os dados administrativos." });
  }
};
