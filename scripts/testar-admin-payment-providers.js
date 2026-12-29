"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const libPath = path.join(__dirname, "..", "lib", "payted.js");
delete require.cache[require.resolve(libPath)];
const payted = require(libPath);
const originalEnv = {
  key: process.env.PAYTED_API_KEY,
  appId: process.env.PAYTED_APP_ID,
  webhook: process.env.PAYTED_WEBHOOK_SECRET,
  enabled: process.env.PAYTED_ENABLED,
  b2c: process.env.PAYTED_B2C_APPROVED,
  c2bEnabled: process.env.PAYTED_C2B_ENABLED,
  b2cEnabled: process.env.PAYTED_B2C_ENABLED,
  subscriptionProvider: process.env.SUBSCRIPTION_PAYMENT_PROVIDER,
  autoPayout: process.env.PAYTED_AUTO_PAYOUT_ENABLED
};
const originalFetch = global.fetch;

(async () => {
  try {
    delete process.env.PAYTED_API_KEY;
    assert.equal(payted.configuration().configured, false);
    assert.equal(payted.configuration().environment, "unconfigured");
    await assert.rejects(() => payted.testConnection(), error => error.status === 409);

    process.env.PAYTED_API_KEY = "sk_sandbox_1234567890123456";
    process.env.PAYTED_APP_ID = "12345";
    process.env.PAYTED_WEBHOOK_SECRET = "webhook-secret-test";
    process.env.PAYTED_C2B_ENABLED = "false";
    process.env.PAYTED_B2C_ENABLED = "false";
    delete process.env.PAYTED_B2C_APPROVED;
    const sandbox = payted.configuration();
    assert.equal(sandbox.environment, "sandbox");
    assert.equal(sandbox.appIdConfigured, true);
    assert.equal(sandbox.webhookSecretConfigured, true);
    assert.equal(sandbox.c2bEnabled, false);
    assert.equal(sandbox.b2cEnabled, false);
    assert.equal(sandbox.autoPayoutEnabled, false);
    assert.equal(sandbox.b2cApproved, false);

    let requested = null;
    global.fetch = async (url, options) => {
      requested = { url, options };
      return { ok: true, status: 201, json: async () => ({
        success: true, pagamento_id: "TED123456", checkout_url: "https://pay.ted.co.mz/checkout/TED123456"
      }) };
    };
    const validation = await payted.testConnection();
    assert.equal(validation.configured, true);
    assert.equal(validation.networkVerified, false);
    assert.equal(requested, null, "a validação local não deve criar pedidos nem fazer chamadas não documentadas");

    process.env.PAYTED_C2B_ENABLED = "true";
    const checkout = await payted.createCheckout({
      amount: 80, externalReference: "estrada_12345678-1234-4234-8234-123456789012",
      transactionId: "12345678-1234-4234-8234-123456789012", planCode: "monthly_basic",
      returnUrl: "https://estrada-jb.onrender.com/return", cancelUrl: "https://estrada-jb.onrender.com/cancel"
    });
    assert.equal(checkout.paymentId, "TED123456");
    assert.equal(requested.url, "https://pay.ted.co.mz/api/checkout");
    const checkoutBody = JSON.parse(requested.options.body);
    assert.equal(checkoutBody.app_id, 12345);
    assert.equal(checkoutBody.percentagem_app, 100);
    assert.equal(checkoutBody.percentagem_parceiro, 0);
    assert.equal(checkoutBody.referencia_externa, "estrada_12345678-1234-4234-8234-123456789012");

    process.env.PAYTED_B2C_ENABLED = "true";
    process.env.PAYTED_B2C_APPROVED = "true";
    global.fetch = async (url, options) => {
      requested = { url, options };
      return { ok: true, status: 200, json: async () => ({ success: true, transfer_id: "TRF123", status: "processing" }) };
    };
    const transfer = await payted.transfer({ amount: 177.75, method: "mpesa", phone: "258841234567", reason: "Comissão" });
    assert.equal(transfer.transfer_id, "TRF123");
    assert.equal(requested.url, "https://pay.ted.co.mz/api/v1/transfers");
    assert.equal(JSON.parse(requested.options.body).to_phone, "258841234567");
    await payted.transfer({ amount: 177.75, method: "emola", phone: "861234567", reason: "Comissão" });
    assert.equal(JSON.parse(requested.options.body).to_phone, "258861234567", "números nacionais devem ser normalizados para o formato internacional");
    await assert.rejects(() => payted.transfer({ amount: 177.75, method: "emola", phone: "258841234567" }), error => error.status === 400);

    const crypto = require("node:crypto");
    process.env.PAYTED_WEBHOOK_SECRET = "webhook-secret-test";
    const rawWebhook = Buffer.from(JSON.stringify({ event: "payment.completed", data: {
      id: "TED123456", amount: 80, currency: "MZN", status: "completed", reference: "estrada_12345678-1234-4234-8234-123456789012"
    } }));
    const signature = crypto.createHmac("sha256", process.env.PAYTED_WEBHOOK_SECRET).update(rawWebhook).digest("hex");
    assert.equal(payted.verifyWebhook(rawWebhook, signature), true);
    assert.equal(payted.verifyWebhook(rawWebhook, "0".repeat(64)), false);
    const normalized = payted.normalisePayment(JSON.parse(rawWebhook.toString()));
    assert.equal(normalized.status, "paid");
    assert.equal(normalized.external_reference, "estrada_12345678-1234-4234-8234-123456789012");
    const metadataFallback = payted.normalisePayment({ event: "payment.completed", data: { id: "TED123456", amount: 80, currency: "MZN", status: "completed", reference: "OP-789", metadata: { transaction_id: "12345678-1234-4234-8234-123456789012" } } });
    assert.equal(metadataFallback.external_reference, "estrada_12345678-1234-4234-8234-123456789012");

    process.env.PAYTED_API_KEY = "sk_live_1234567890123456";
    process.env.PAYTED_B2C_APPROVED = "true";
    assert.equal(payted.configuration().environment, "live");
    assert.equal(payted.configuration().b2cApproved, true);

    const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
    const styles = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
    const server = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");
    const api = fs.readFileSync(path.join(__dirname, "..", "api", "admin", "payment-providers.js"), "utf8");
    const payoutApi = fs.readFileSync(path.join(__dirname, "..", "api", "admin", "affiliates", "payted-payout.js"), "utf8");
    const paytedCreate = fs.readFileSync(path.join(__dirname, "..", "api", "payments", "payted-create.js"), "utf8");
    const paytedWebhook = fs.readFileSync(path.join(__dirname, "..", "api", "payments", "payted-webhook.js"), "utf8");
    const affiliateWithdrawal = fs.readFileSync(path.join(__dirname, "..", "api", "affiliates", "withdrawal.js"), "utf8");
    const payoutService = fs.readFileSync(path.join(__dirname, "..", "lib", "payted-payout.js"), "utf8");
    assert.ok(app.includes('["payment-providers","Formas de pagamento"'), "separador administrativo de fornecedores");
    assert.ok(app.includes('if(adminModule==="payment-providers")'), "vista dos fornecedores");
    assert.ok(app.includes("test-payted") && app.includes("Abrir PayTED") && app.includes("Abrir ePay"), "acções reais de fornecedores");
    assert.ok(styles.includes(".admin-provider-grid") && styles.includes(".admin-provider-card"), "estilos dos cartões de fornecedores");
    assert.ok(server.includes('GET /api/admin/payment-providers') && server.includes('POST /api/admin/payment-providers'), "rotas GET/POST registadas");
    assert.ok(api.includes("authenticatedOwner") && api.includes("test-payted"), "endpoint protegido pelo proprietário");
    assert.ok(paytedCreate.includes("createCheckout") && paytedCreate.includes("checkoutTransactionId"), "checkout C2B idempotente");
    assert.ok(paytedWebhook.includes("verifyWebhook") && paytedWebhook.includes("applyProviderPayment"), "webhook PayTED assinado e reconciliado");
    assert.ok(payoutApi.includes("authenticatedOwner") && payoutApi.includes("paytedPayout.submit"), "payout B2C protegido contra repetição");
    assert.ok(affiliateWithdrawal.includes("autoPayoutEnabled") && affiliateWithdrawal.includes("automatic: true"), "o envio automático depende de flag explícita");
    assert.ok(payoutService.includes("paytedTransferState") && payoutService.includes("automatic") && payoutService.includes("unknown"), "serviço de payout com bloqueio anti-duplicação");
    assert.doesNotMatch(api, /PAYTED_API_KEY|PAYTED_WEBHOOK_SECRET/);

    const vm = require("node:vm");
    const apiSource = fs.readFileSync(path.join(__dirname, "..", "api", "admin", "payment-providers.js"), "utf8");
    let responseBody = null, responseStatus = 200, ownerAllowed = true;
    const apiContext = {
      module: { exports: {} },
      require(name) {
        if (name === "../../lib/admin") return { authenticatedOwner: async () => { if (!ownerAllowed) { const error = new Error("Acesso não autorizado."); error.status = 403; throw error; } return { uid: "owner" }; } };
        if (name === "../../lib/epay") return { json(res, status, body) { responseStatus = status; responseBody = body; } };
        if (name === "../../lib/payted") return { configuration: () => ({ configured: true, environment: "sandbox", appIdConfigured: true, webhookSecretConfigured: true, c2bEnabled: false, b2cEnabled: false, b2cApproved: false }), testConnection: async () => ({ configured: true, networkVerified: false, environment: "sandbox" }) };
        throw new Error("Dependência inesperada: " + name);
      },
      process: { env: { EPAY_SECRET_KEY: "sk_test_1234567890123456" } },
      Date
    };
    vm.runInNewContext(apiSource, apiContext);
    const handler = apiContext.module.exports;
    const response = { setHeader() {} };
    await handler({ method: "GET", headers: {} }, response);
    assert.equal(responseStatus, 200);
    assert.equal(responseBody.providers.payted.environment, "sandbox");
    assert.equal(responseBody.providers.epay.existingIntegrationPreserved, true);
    assert.equal(JSON.stringify(responseBody).includes("sk_test_"), false, "as chaves nunca saem na resposta");
    await handler({ method: "POST", headers: {}, body: { action: "test-payted" } }, response);
    assert.equal(responseStatus, 200);
    assert.equal(responseBody.configured, true);
    assert.equal(responseBody.networkVerified, false);
    ownerAllowed = false;
    await handler({ method: "GET", headers: {} }, response);
    assert.equal(responseStatus, 403, "o endpoint exige autorização do proprietário");
    console.log("testar-admin-payment-providers: OK");
  } finally {
    global.fetch = originalFetch;
    for (const [key, value] of Object.entries({
      PAYTED_API_KEY: originalEnv.key,
      PAYTED_APP_ID: originalEnv.appId,
      PAYTED_WEBHOOK_SECRET: originalEnv.webhook,
      PAYTED_B2C_APPROVED: originalEnv.b2c,
      PAYTED_C2B_ENABLED: originalEnv.c2bEnabled,
      PAYTED_B2C_ENABLED: originalEnv.b2cEnabled,
      SUBSCRIPTION_PAYMENT_PROVIDER: originalEnv.subscriptionProvider,
      PAYTED_AUTO_PAYOUT_ENABLED: originalEnv.autoPayout
    })) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
