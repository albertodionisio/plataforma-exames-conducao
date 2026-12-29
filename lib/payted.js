"use strict";

const API_BASE = "https://pay.ted.co.mz/api";
const V1_BASE = API_BASE + "/v1";
const KEY_PATTERN = /^sk_(?:sandbox|test|live|prod)_[A-Za-z0-9_-]{12,}$/;

function secretKey() {
  const value = String(process.env.PAYTED_API_KEY || "").trim();
  return KEY_PATTERN.test(value) ? value : "";
}
function environment() {
  const key = secretKey();
  if (!key) return "unconfigured";
  return /^sk_(?:live|prod)_/.test(key) ? "live" : "sandbox";
}
function appId() {
  const value = String(process.env.PAYTED_APP_ID || "").trim();
  return /^\d{1,12}$/.test(value) ? Number(value) : null;
}
function configuration() {
  const key = secretKey();
  return {
    configured: Boolean(key),
    environment: environment(),
    appIdConfigured: appId() !== null,
    webhookSecretConfigured: Boolean(String(process.env.PAYTED_WEBHOOK_SECRET || "").trim()),
    c2bEnabled: String(process.env.PAYTED_C2B_ENABLED || "").trim().toLowerCase() === "true",
    b2cEnabled: String(process.env.PAYTED_B2C_ENABLED || "").trim().toLowerCase() === "true",
    b2cApproved: String(process.env.PAYTED_B2C_APPROVED || "").trim().toLowerCase() === "true",
    autoPayoutEnabled: String(process.env.PAYTED_AUTO_PAYOUT_ENABLED || "").trim().toLowerCase() === "true"
  };
}
function fail(message, status, providerStatus) {
  const error = new Error(message);
  error.status = status || 502;
  if (providerStatus) error.providerStatus = providerStatus;
  throw error;
}
async function request(url, options) {
  const key = secretKey();
  if (!key) fail("Configura uma chave privada PayTED válida no ambiente privado do backend Render.", 409);
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: "Bearer " + key,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(options && options.headers || {})
    },
    signal: AbortSignal.timeout(15000)
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const providerMessage = data && (data.message || data.error && data.error.message || data.error);
    fail(typeof providerMessage === "string" ? providerMessage.slice(0, 240) :
      "A PayTED respondeu com HTTP " + response.status + ".", 502, response.status);
  }
  if (!data || typeof data !== "object" || Array.isArray(data))
    fail("A PayTED devolveu uma resposta num formato inesperado.");
  return data;
}
function enabled(name) {
  return String(process.env[name] || "").trim().toLowerCase() === "true";
}
async function createCheckout(input) {
  if (!enabled("PAYTED_C2B_ENABLED")) fail("O recebimento de assinaturas PayTED ainda não foi activado.", 409);
  const id = appId();
  if (id === null) fail("Configura o PAYTED_APP_ID da aplicação PayTED no Render.", 409);
  const response = await request(API_BASE + "/checkout", {
    method: "POST",
    body: JSON.stringify({
      app_id: id,
      valor_total: Number(input.amount),
      referencia_externa: String(input.externalReference),
      parceiro_nome: "ESTRADA-JB",
      percentagem_app: 100,
      percentagem_parceiro: 0,
      return_url: String(input.returnUrl),
      cancel_url: String(input.cancelUrl),
      metadata: { source: "ESTRADA-JB", transaction_id: String(input.transactionId), plan_code: String(input.planCode) }
    })
  });
  const checkoutUrl = response.checkout_url || response.data && response.data.checkout_url;
  const paymentId = response.pagamento_id || response.data && response.data.pagamento_id;
  if (!response.success || !paymentId || !checkoutUrl) fail("A PayTED não devolveu um checkout completo.");
  let parsed;
  try { parsed = new URL(checkoutUrl); } catch (_) { fail("A PayTED devolveu um endereço de checkout inválido."); }
  if (parsed.protocol !== "https:" || !["pay.ted.co.mz", "payted.co.mz"].includes(parsed.hostname))
    fail("O endereço de checkout devolvido pela PayTED não pertence ao domínio oficial.");
  return { paymentId: String(paymentId), checkoutUrl: parsed.toString(), status: "pending", response };
}
async function getPayment(paymentId) {
  const id = String(paymentId || "").trim();
  if (!/^[A-Za-z0-9_-]{4,180}$/.test(id)) fail("Identificador de pagamento PayTED inválido.", 400);
  const data = await request(V1_BASE + "/payments/" + encodeURIComponent(id), { method: "GET" });
  return normalisePayment(data.data || data.payment || data);
}
async function transfer(input) {
  if (!enabled("PAYTED_B2C_ENABLED") || !enabled("PAYTED_B2C_APPROVED"))
    fail("Transferências B2C PayTED não estão activadas e aprovadas.", 409);
  if (!["mpesa", "emola"].includes(input.method)) fail("Carteira móvel inválida.", 400);
  const rawPhone = String(input.phone || "").replace(/\D/g, "");
  const phone = /^\d{9}$/.test(rawPhone) ? "258" + rawPhone : rawPhone;
  if (!/^258\d{9}$/.test(phone)) fail("Número M-Pesa/e-Mola inválido.", 400);
  const localNumber = phone.slice(3);
  const validNetwork = input.method === "mpesa" ? /^(84|85)\d{7}$/.test(localNumber) : /^(86|87|88)\d{7}$/.test(localNumber);
  if (!validNetwork) fail("O prefixo do número não corresponde à carteira seleccionada.", 400);
  const amount = Number(input.amount);
  if (!Number.isFinite(amount) || amount < 100 || amount > 500000) fail("A transferência deve respeitar os limites PayTED publicados (100 a 500.000 MZN).", 400);
  const data = await request(V1_BASE + "/transfers", {
    method: "POST",
    body: JSON.stringify({
      amount, currency: "MZN", method: input.method,
      to_phone: phone, reason: String(input.reason || "Comissão de afiliado ESTRADA-JB").slice(0, 120)
    })
  });
  return data;
}
function verifyWebhook(raw, signature) {
  const secret = String(process.env.PAYTED_WEBHOOK_SECRET || "");
  if (!secret || !Buffer.isBuffer(raw) || typeof signature !== "string") return false;
  const actual = signature.trim().replace(/^sha256=/i, "");
  if (!/^[a-f0-9]{64}$/i.test(actual)) return false;
  const expected = require("node:crypto").createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(actual, "hex"), b = Buffer.from(expected, "hex");
  return a.length === b.length && require("node:crypto").timingSafeEqual(a, b);
}
function normalisePayment(payload) {
  const data = payload && (payload.data || payload.payment || payload);
  if (!data || typeof data !== "object") return null;
  const rawStatus = String(data.status || payload.event || "").toLowerCase();
  const status = rawStatus === "completed" || rawStatus === "payment.completed" || rawStatus === "paid" ? "paid" :
    rawStatus === "failed" || rawStatus === "payment.failed" ? "failed" :
    rawStatus === "cancelled" || rawStatus === "payment.cancelled" ? "cancelled" :
    rawStatus === "refunded" || rawStatus === "payment.refunded" ? "refunded" :
    rawStatus === "pending" ? "pending" : null;
  const metadata = data.metadata && typeof data.metadata === "object" ? data.metadata : {};
  const suppliedReference = data.external_reference || data.referencia_externa || data.reference;
  const metadataReference = /^[a-f0-9-]{36}$/i.test(String(metadata.transaction_id || ""))
    ? "estrada_" + String(metadata.transaction_id).toLowerCase() : null;
  const externalReference = metadataReference && !/^estrada_[a-f0-9-]{36}$/i.test(String(suppliedReference || ""))
    ? metadataReference : suppliedReference;
  return {
    id: data.id || data.pagamento_id,
    external_reference: externalReference,
    amount: data.amount != null ? data.amount : data.valor_total,
    currency: data.currency || "MZN",
    status,
    paid_at: data.paid_at || data.completed_at,
    fee: data.fee,
    net_amount: data.net_amount,
    payment_type: data.method || data.payment_type
  };
}
async function testConnection() {
  if (!secretKey()) fail("A chave privada PayTED não está configurada.", 409);
  if (appId() === null) fail("O App ID PayTED não está configurado.", 409);
  // A documentação não publica um endpoint de health/listagem seguro. Não criar
  // cobranças nem transferências para fingir um teste de conectividade.
  return { configured: true, networkVerified: false, environment: environment(),
    note: "Credenciais e App ID presentes. A ligação será verificada com a primeira operação Sandbox ou consulta de pagamento documentada." };
}
module.exports = { API_BASE, V1_BASE, configuration, createCheckout, getPayment, transfer, verifyWebhook, normalisePayment, testConnection };
