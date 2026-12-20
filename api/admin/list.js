"use strict";
const epay = require("../../lib/epay");
const adminAuth = require("../../lib/admin");

const CONFIG = Object.freeze({
  users: { collection: "users", order: "createdAt" },
  subscriptions: { collection: "subscriptions", order: "updatedAt" },
  payments: { collection: "payment_transactions", order: "createdAt" }
});
function valueOrNull(value) { return value === undefined || value === null ? null : value; }
function publicRecord(resource, id, data) {
  if (resource === "users") return { uid: id, email: data.email || null, displayName: data.displayName || null,
    phone: data.phone || null, createdAt: data.createdAt || null, updatedAt: data.updatedAt || null };
  if (resource === "subscriptions") return { uid: id, planCode: data.planCode || null, planName: data.planName || null,
    exams: data.exams || null, status: data.status || null, startsAt: data.startsAt || null,
    endsAt: data.endsAt || null, graceUntil: data.graceUntil || null, updatedAt: data.updatedAt || null };
  return { transactionId: id, uid: data.uid || null, planCode: data.planCode || null, planName: data.planName || null,
    amount: valueOrNull(data.amount), currency: data.currency || null, status: data.status || null,
    provider: data.provider || null, providerEnvironment: data.providerEnvironment || null, paymentType: data.paymentType || null,
    providerFee: valueOrNull(data.providerFee), providerNetAmount: valueOrNull(data.providerNetAmount),
    financialDataSource: data.financialDataSource || null, financialSyncedAt: data.financialSyncedAt || null,
    externalReference: data.externalReference || null, providerPaymentId: data.providerPaymentId || null,
    createdAt: data.createdAt || null, paidAt: data.paidAt || null,
    subscriptionActivated: data.subscriptionActivated === true };
}
function asDate(value) {
  if (!value) return null;
  if (value.toDate && typeof value.toDate === "function") return value.toDate();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
function matches(resource, item, filters) {
  if (filters.status && String(item.status || "").toLowerCase() !== filters.status) return false;
  if (filters.plan && String(item.planCode || "").toLowerCase() !== filters.plan) return false;
  if (filters.search) {
    const haystack = JSON.stringify(item).toLowerCase();
    if (!haystack.includes(filters.search)) return false;
  }
  const dateValue = resource === "payments" ? (item.paidAt || item.createdAt) :
    resource === "subscriptions" ? (item.startsAt || item.updatedAt) : item.createdAt;
  const date = asDate(dateValue);
  if (filters.from && (!date || date < filters.from)) return false;
  if (filters.to && (!date || date > filters.to)) return false;
  return true;
}
module.exports = async function adminList(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return epay.json(res, 405, { error: "Método não permitido." }); }
  try {
    await adminAuth.authenticatedOwner(req);
    const params = req.query || {};
    const resource = String(params.resource || "");
    const config = CONFIG[resource];
    if (!config) return epay.json(res, 400, { error: "Módulo administrativo inválido." });
    const rawLimit = params.limit;
    const limit = rawLimit == null ? 25 : Number(rawLimit);
    if (!Number.isInteger(limit) || limit < 1 || limit > 100)
      return epay.json(res, 400, { error: "Limite de página inválido (1–100)." });
    const db = epay.getDb();
    const collection = db.collection(config.collection);
    const id = String(params.id || "").trim();
    if (id) {
      if (id.length > 180) return epay.json(res, 400, { error: "Identificador inválido." });
      const snap = await collection.doc(id).get();
      if (!snap.exists) return epay.json(res, 404, { error: "Registo não encontrado." });
      return epay.json(res, 200, { resource, item: publicRecord(resource, snap.id, snap.data()) });
    }
    const search = String(params.search || "").trim().toLowerCase().slice(0, 100);
    const status = String(params.status || "").trim().toLowerCase().slice(0, 40);
    const plan = String(params.plan || "").trim().toLowerCase().slice(0, 60);
    const from = params.from ? asDate(params.from) : null;
    const to = params.to ? asDate(params.to) : null;
    if ((params.from && !from) || (params.to && !to) || (from && to && from > to))
      return epay.json(res, 400, { error: "Intervalo de datas inválido." });
    const cursor = String(params.cursor || "");
    let query = collection.orderBy(config.order, "desc");
    if (cursor) {
      if (cursor.length > 180) return epay.json(res, 400, { error: "Cursor inválido." });
      const cursorDoc = await collection.doc(cursor).get();
      if (!cursorDoc.exists) return epay.json(res, 400, { error: "Cursor inválido." });
      query = query.startAfter(cursorDoc);
    }
    const filters = { search, status, plan, from, to };
    const items = [];
    let lastScanned = null;
    let pageCursor = null;
    let exhausted = false;
    let scanned = 0;
    while (items.length <= limit && !exhausted && scanned < 5000) {
      let batchQuery = query.limit(Math.min(250, 5000 - scanned));
      const batch = await batchQuery.get();
      if (!batch.docs.length) { exhausted = true; break; }
      for (const doc of batch.docs) {
        lastScanned = doc;
        scanned += 1;
        const item = publicRecord(resource, doc.id, doc.data());
        if (matches(resource, item, filters)) {
          items.push(item);
          if (items.length <= limit) pageCursor = doc.id;
        }
        if (items.length > limit) break;
      }
      if (items.length > limit) break;
      if (batch.docs.length < Math.min(250, 5000 - (scanned - batch.docs.length))) exhausted = true;
      else query = collection.orderBy(config.order, "desc").startAfter(lastScanned);
    }
    const hasMore = items.length > limit || !exhausted;
    const pageItems = items.slice(0, limit);
    return epay.json(res, 200, { resource, items: pageItems, hasMore,
      nextCursor: hasMore ? (items.length > limit ? pageCursor : (lastScanned && lastScanned.id)) : null, limit,
      scanned, scanLimitReached: scanned >= 5000 && !exhausted });
  } catch (error) {
    console.error("Falha na consulta administrativa:", error && error.message);
    return epay.json(res, epay.safeError(error), { error: error && [400,401,403,503].includes(error.status)
      ? error.message : "Não foi possível consultar os dados administrativos." });
  }
};
