"use strict";
const crypto = require("node:crypto");
const PROJECT_ID = "plataforma-exames-conducao";
const EPAY_BASE = "https://checkout.epay.co.mz/api/v1";
const MAX_BODY = 32 * 1024;
const PLANS = Object.freeze({
  weekly_basic: { name: "Semanal Básico", description: "ESTRADA-JB — Subscrição Semanal Básica", amount: 50, days: 7, graceDays: 0, exams: 25 },
  weekly_full: { name: "Semanal Completo", description: "ESTRADA-JB — Subscrição Semanal Completa", amount: 80, days: 7, graceDays: 0, exams: 51 },
  monthly_basic: { name: "Mensal Básico", description: "ESTRADA-JB — Subscrição Mensal Básica", amount: 80, days: 30, graceDays: 5, exams: 25 },
  monthly_full: { name: "Mensal Completo", description: "ESTRADA-JB — Subscrição Mensal Completa", amount: 150, days: 30, graceDays: 5, exams: 51 }
});
function json(res, status, data) {
  res.status(status).setHeader("Cache-Control", "no-store").json(data);
}
function getAdmin() {
  const admin = require("firebase-admin");
  if (admin.apps.length) return admin.app();
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON não configurada.");
  const serviceAccount = JSON.parse(raw);
  if (serviceAccount.project_id !== PROJECT_ID) throw new Error("A credencial Firebase pertence a outro projecto.");
  return admin.initializeApp({ credential: admin.credential.cert(serviceAccount), projectId: PROJECT_ID });
}
async function authenticatedUser(req) {
  const match = /^Bearer\s+(.+)$/i.exec(String(req.headers.authorization || ""));
  if (!match) { const e = new Error("Inicia sessão para continuar."); e.status = 401; throw e; }
  const admin = require("firebase-admin");
  return admin.auth(getAdmin()).verifyIdToken(match[1], true);
}
function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_BODY) { const e = new Error("Corpo demasiado grande."); e.status = 413; reject(e); req.destroy(); return; }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}
function parseJson(raw) {
  try { return JSON.parse(raw.toString("utf8")); }
  catch (_) { const e = new Error("JSON inválido."); e.status = 400; throw e; }
}
function timingSafeHex(actual, expected) {
  if (typeof actual !== "string" || typeof expected !== "string" ||
      !/^[a-f0-9]{64}$/i.test(actual) || !/^[a-f0-9]{64}$/i.test(expected)) return false;
  const a = Buffer.from(actual, "hex"), b = Buffer.from(expected, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function verifyPaymentCallback(raw, signature, secret) {
  if (!secret || typeof signature !== "string") return false;
  return timingSafeHex(signature.trim(), crypto.createHmac("sha256", secret).update(raw).digest("hex"));
}
function verifyStoreWebhook(raw, signature, secret, nowSeconds) {
  if (!secret || typeof signature !== "string") return false;
  const m = /^t=(\d+),v1=([a-f0-9]{64})$/i.exec(signature.trim());
  if (!m) return false;
  const timestamp = Number(m[1]), now = Number.isFinite(nowSeconds) ? nowSeconds : Math.floor(Date.now()/1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(m[1] + ".").update(raw).digest("hex");
  return timingSafeHex(m[2], expected);
}
function amountToCents(value) {
  const s = String(value == null ? "" : value).trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(s)) return null;
  const p = s.split(".");
  return Number(p[0]) * 100 + Number((p[1] || "").padEnd(2, "0"));
}
function baseUrl(req) {
  const configured = process.env.APP_BASE_URL;
  if (configured) {
    const u = new URL(configured);
    if ((u.protocol !== "https:" && u.hostname !== "localhost") ||
        u.username || u.password || u.pathname !== "/" || u.search || u.hash) {
      throw new Error("APP_BASE_URL deve ser uma origem HTTPS válida.");
    }
    return u.origin;
  }

  // Em produção, usar apenas o domínio de produção configurado pela Vercel.
  // Nunca usar VERCEL_URL como retorno: em Preview é o hostname efémero do deployment.
  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    const productionHost = String(process.env.VERCEL_PROJECT_PRODUCTION_URL).toLowerCase();
    if (!/^[a-z0-9.-]+$/.test(productionHost) || productionHost.includes("..")) {
      throw new Error("Domínio de produção inválido.");
    }
    return "https://" + productionHost;
  }

  // Preservar o host realmente utilizado pelo browser (incluindo o alias estável).
  // A allowlist impede que um Host arbitrário transforme o callback num open redirect.
  const host = String((req && req.headers && req.headers.host) || process.env.VERCEL_URL || "").trim().toLowerCase();
  if (host === "localhost:3000" || /^127\.0\.0\.1:\d+$/.test(host)) return "http://" + host;
  const hostPermitido = host === "plataforma-exames-conducao.vercel.app" ||
    host === "estrada-jb.onrender.com" ||
    /^plataforma-exames-conducao-(?:git-)?[a-z0-9-]+-jjb18\.vercel\.app$/.test(host);
  if (!hostPermitido) throw new Error("Host da aplicação não autorizado.");
  return "https://" + host;
}
function epaySecret() {
  const value = process.env.EPAY_SECRET_KEY;
  if (!value || !/^sk_(test|live)_[A-Za-z0-9_-]{12,}$/.test(value)) throw new Error("EPAY_SECRET_KEY não configurada ou inválida.");
  return value;
}
function epayEnvironment() {
  return epaySecret().startsWith("sk_live_") ? "live" : "sandbox";
}
async function epayRequest(path, options) {
  const response = await fetch(EPAY_BASE + path, {
    ...options,
    headers: { Authorization: "Bearer " + epaySecret(), Accept: "application/json",
      "Content-Type": "application/json", ...(options && options.headers || {}) }
  });
  let data; try { data = await response.json(); } catch (_) { data = null; }
  if (!response.ok) {
    const e = new Error("A ePay não conseguiu processar o pedido.");
    e.status = response.status >= 400 && response.status < 500 ? 422 : 502; throw e;
  }
  // Preservar o envelope da listagem para não perder has_more e o cursor.
  if (data && data.object === "list" && Array.isArray(data.data)) return data;
  return data && (data.payment || data.data || data);
}
function checkoutTransactionId(uid, idempotencyKey) {
  if (typeof uid !== "string" || !uid.trim() ||
      typeof idempotencyKey !== "string" ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(idempotencyKey)) {
    const error = new Error("Chave de idempotência inválida.");
    error.status = 400;
    throw error;
  }
  const bytes = crypto.createHash("sha256").update(uid + "\\u0000" + idempotencyKey.toLowerCase()).digest();
  bytes[6] = (bytes[6] & 0x0f) | 0x80;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString("hex");
  return hex.slice(0,8) + "-" + hex.slice(8,12) + "-" + hex.slice(12,16) + "-" +
    hex.slice(16,20) + "-" + hex.slice(20,32);
}
function commercialClassForTransaction(transaction) {
  const data = transaction || {};
  const environment = String(data.providerEnvironment || "");
  const plan = PLANS[String(data.planCode || "")];
  const expectedCents = plan ? amountToCents(plan.amount) : null;
  const actualCents = amountToCents(data.amount);
  if (environment === "sandbox")
    return { commercialClass: "test", commercialClassificationReason: "sandbox_environment" };
  if (environment !== "live")
    return { commercialClass: "unclassified", commercialClassificationReason: "provider_environment_unknown" };
  if (!plan || expectedCents === null || actualCents === null || actualCents !== expectedCents)
    return { commercialClass: "unclassified", commercialClassificationReason: "plan_or_amount_mismatch" };
  return { commercialClass: "commercial", commercialClassificationReason: "live_plan_and_amount_match" };
}
function accountUidFromTransaction(transaction) {
  if (!transaction || typeof transaction.uid !== "string" || !transaction.uid.trim()) return null;
  if (transaction.accountUid != null &&
      (typeof transaction.accountUid !== "string" || transaction.accountUid !== transaction.uid)) return null;
  return transaction.accountUid || transaction.uid;
}
function txIdFromReference(reference) {
  const m = /^estrada_([a-f0-9-]{36})$/i.exec(String(reference || ""));
  return m ? m[1].toLowerCase() : null;
}
async function applyProviderPayment(db, payment) {
  const id = txIdFromReference(payment && payment.external_reference);
  if (!id) return { matched: false, reason: "external_reference inválida" };
  const paymentRef = db.collection("payment_transactions").doc(id);
  const snapshot = await paymentRef.get();
  if (!snapshot.exists) return { matched: false, reason: "transacção não encontrada" };
  const saved = snapshot.data();
  const accountUid = accountUidFromTransaction(saved);
  if (!accountUid) return { matched: false, reason: "conta de destino inválida" };
  if (!payment.id) return { matched: false, reason: "identificador do pagamento ausente" };
  if (amountToCents(payment.amount) !== amountToCents(saved.amount) || payment.currency !== "MZN")
    return { matched: false, reason: "valor ou moeda não correspondem" };
  if (saved.providerPaymentId && String(saved.providerPaymentId) !== String(payment.id))
    return { matched: false, reason: "identificador do pagamento não corresponde" };
  if (!["paid", "failed", "pending", "cancelled", "refunded"].includes(payment.status))
    return { matched: false, reason: "estado de pagamento desconhecido" };
  const paymentStatus = payment.status;
  const admin = require("firebase-admin");
  const subscriptionRef = db.collection("subscriptions").doc(accountUid);
  return db.runTransaction(async tx => {
    const currentSnap = await tx.get(paymentRef), current = currentSnap.data();
    if (!current) return { matched: false, reason: "transacção removida" };
    if (accountUidFromTransaction(current) !== accountUid)
      return { matched: false, reason: "conta de destino alterada" };
    if (current.providerPaymentId && String(current.providerPaymentId) !== String(payment.id))
      return { matched: false, reason: "identificador do pagamento não corresponde" };
    const classification = !current.commercialClass ? {
      ...commercialClassForTransaction(current),
      commercialClassifiedAt: admin.firestore.FieldValue.serverTimestamp()
    } : {};
    const nowTimestamp = admin.firestore.FieldValue.serverTimestamp();
    const refundedAtRaw = payment.refunded_at;
    const refundedAtMs = typeof refundedAtRaw === "number"
      ? (refundedAtRaw < 1000000000000 ? refundedAtRaw * 1000 : refundedAtRaw)
      : Date.parse(String(refundedAtRaw || ""));
    const refundedAt = Number.isFinite(refundedAtMs) && refundedAtMs > 0 && refundedAtMs <= Date.now() + 5 * 60 * 1000
      ? admin.firestore.Timestamp.fromMillis(refundedAtMs) : nowTimestamp;
    // Cancelamento e reembolso são estados distintos. Um reembolso pode
    // chegar depois de um cancelamento; nesse caso promove o estado sem
    // repetir a reversão da comissão. Eventos tardios nunca reactivam a compra.
    if (current.status === "refunded") {
      if (Object.keys(classification).length) tx.update(paymentRef, classification);
      return { matched: true, duplicate: true, status: "refunded", subscriptionActivated: current.subscriptionActivated === true };
    }
    if (current.status === "cancelled") {
      if (paymentStatus === "refunded") {
        tx.update(paymentRef, { ...classification, status: "refunded", refundedAt,
          updatedAt: nowTimestamp });
        return { matched: true, duplicate: false, status: "refunded",
          commissionReversed: current.subscriptionActivated === true, subscriptionActivated: current.subscriptionActivated === true };
      }
      if (Object.keys(classification).length) tx.update(paymentRef, classification);
      return { matched: true, duplicate: true, status: "cancelled", subscriptionActivated: current.subscriptionActivated === true };
    }
    if (current.status === "paid" && ["cancelled", "refunded"].includes(paymentStatus)) {
      const affiliate = require("./affiliates");
      const reversal = await affiliate.reverseFirstPurchaseInTransaction(tx, db, accountUid, id,
        paymentStatus === "refunded" ? "epay_refund" : "epay_cancellation", admin);
      const updateTerminal = { ...classification, status: paymentStatus, updatedAt: nowTimestamp };
      if (paymentStatus === "refunded") updateTerminal.refundedAt = refundedAt;
      else updateTerminal.cancelledAt = nowTimestamp;
      tx.update(paymentRef, updateTerminal);
      return { matched: true, duplicate: !!reversal.duplicate, status: paymentStatus,
        commissionReversed: reversal.reversed === true, subscriptionActivated: current.subscriptionActivated === true };
    }
    // Um estado "paid" é terminal perante pending/failed. Um novo evento
    // "paid" ainda pode concluir uma activação que tenha falhado.
    if (current.status === "paid" && paymentStatus !== "paid") {
      if (Object.keys(classification).length) tx.update(paymentRef, classification);
      return { matched: true, duplicate: true, status: "paid",
        subscriptionActivated: current.subscriptionActivated === true };
    }
    if (paymentStatus === "paid" && current.subscriptionActivated === true) {
      if (Object.keys(classification).length) tx.update(paymentRef, classification);
      return { matched: true, duplicate: true, status: "paid", subscriptionActivated: true };
    }
    const update = {
      ...classification,
      status: paymentStatus, providerPaymentId: String(payment.id || current.providerPaymentId || ""),
      paymentType: payment.payment_type || null, updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    // Guardar apenas fee/net_amount efectivamente devolvidos pela ePay.
    const feeCents = amountToCents(payment.fee);
    const netCents = amountToCents(payment.net_amount);
    if (feeCents !== null) update.providerFee = (feeCents / 100).toFixed(2);
    if (netCents !== null) update.providerNetAmount = (netCents / 100).toFixed(2);
    if (feeCents !== null || netCents !== null) {
      update.financialDataSource = "epay_api";
      update.financialSyncedAt = admin.firestore.FieldValue.serverTimestamp();
    }
    if (paymentStatus === "paid") {
      const subSnap = await tx.get(subscriptionRef), existing = subSnap.exists ? subSnap.data() : null;
      const now = Date.now();
      const paidAtParsed = payment.paid_at ? Date.parse(payment.paid_at) : now;
      const paidAtMs = Number.isFinite(paidAtParsed) && paidAtParsed > 0 && paidAtParsed <= now + 5 * 60 * 1000 ? paidAtParsed : now;
      const oldEnd = existing && existing.endsAt && typeof existing.endsAt.toMillis === "function" ? existing.endsAt.toMillis() : 0;
      const durationDays = Number(current.durationDays);
      const graceDays = Number(current.graceDays || 0);
      if (!Number.isFinite(durationDays) || durationDays <= 0 || !Number.isFinite(graceDays) || graceDays < 0)
        return { matched: false, reason: "duração ou carência da subscrição inválida" };
      const endsAtMs = Math.max(paidAtMs, oldEnd) + durationDays * 86400000;
      // A comissão de afiliado só nasce na primeira compra paga do UID indicado.
      // A atribuição, o ledger e a activação da assinatura partilham a mesma
      // transacção Firestore para impedir duplicações em callbacks concorrentes.
      const affiliate = require("./affiliates");
      await affiliate.recordFirstPaidPurchase(tx, db, {
        uid: accountUid, transactionId: id, amount: current.amount,
        paidAt: admin.firestore.Timestamp.fromMillis(paidAtMs)
      }, admin);
      tx.set(subscriptionRef, {
        uid: accountUid, planCode: current.planCode, planName: current.planName, exams: current.exams,
        status: "active", provider: "epay", providerEnvironment: current.providerEnvironment || "legacy_unknown",
        lastPaymentTransactionId: id,
        startsAt: admin.firestore.Timestamp.fromMillis(paidAtMs),
        endsAt: admin.firestore.Timestamp.fromMillis(endsAtMs),
        graceUntil: admin.firestore.Timestamp.fromMillis(endsAtMs + graceDays * 86400000),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      update.paidAt = admin.firestore.Timestamp.fromMillis(paidAtMs);
      update.subscriptionActivated = true;
      tx.update(paymentRef, update);
      return { matched: true, duplicate: false, status: "paid", subscriptionActivated: true };
    }
    tx.update(paymentRef, update);
    return { matched: true, duplicate: false, status: paymentStatus, subscriptionActivated: false };
  });
}
function getDb() { const admin = require("firebase-admin"); return admin.firestore(getAdmin()); }
function serverTimestamp() { const admin = require("firebase-admin"); return admin.firestore.FieldValue.serverTimestamp(); }
function safeError(error) {
  if (error && error.status) return error.status;
  if (error && typeof error.code === "string" && /^auth\/(argument-error|invalid-id-token|id-token-expired|user-disabled|user-not-found)$/.test(error.code)) return 401;
  return 503;
}
module.exports = { PLANS, json, getAdmin, getDb, serverTimestamp, authenticatedUser, readRawBody, parseJson,
  verifyPaymentCallback, verifyStoreWebhook, amountToCents, accountUidFromTransaction, baseUrl, epaySecret, epayEnvironment,
  epayRequest, txIdFromReference, checkoutTransactionId, commercialClassForTransaction, applyProviderPayment, safeError };
