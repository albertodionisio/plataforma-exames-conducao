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
  b2c: process.env.PAYTED_B2C_APPROVED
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
    process.env.PAYTED_ENABLED = "false";
    delete process.env.PAYTED_B2C_APPROVED;
    const sandbox = payted.configuration();
    assert.equal(sandbox.environment, "sandbox");
    assert.equal(sandbox.appIdConfigured, true);
    assert.equal(sandbox.webhookSecretConfigured, true);
    assert.equal(sandbox.enabled, false);
    assert.equal(sandbox.b2cApproved, false);

    let requested = null;
    global.fetch = async (url, options) => {
      requested = { url, options };
      return { ok: true, status: 200, json: async () => ({ data: [] }) };
    };
    const connected = await payted.testConnection();
    assert.equal(connected.connected, true);
    assert.equal(connected.environment, "sandbox");
    assert.equal(requested.url, "https://pay.ted.co.mz/api/v1/payments?limit=1");
    assert.equal(requested.options.method, "GET");
    assert.equal(requested.options.headers.Authorization, "Bearer " + process.env.PAYTED_API_KEY);

    global.fetch = async () => ({ ok: false, status: 403, json: async () => ({}) });
    await assert.rejects(() => payted.testConnection(), error => error.providerStatus === 403);

    process.env.PAYTED_API_KEY = "sk_live_1234567890123456";
    process.env.PAYTED_B2C_APPROVED = "true";
    assert.equal(payted.configuration().environment, "live");
    assert.equal(payted.configuration().b2cApproved, true);

    const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
    const styles = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
    const server = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");
    const api = fs.readFileSync(path.join(__dirname, "..", "api", "admin", "payment-providers.js"), "utf8");
    assert.ok(app.includes('["payment-providers","Formas de pagamento"'), "separador administrativo de fornecedores");
    assert.ok(app.includes('if(adminModule==="payment-providers")'), "vista dos fornecedores");
    assert.ok(app.includes("test-payted") && app.includes("Abrir PayTED") && app.includes("Abrir ePay"), "acções reais de fornecedores");
    assert.ok(styles.includes(".admin-provider-grid") && styles.includes(".admin-provider-card"), "estilos dos cartões de fornecedores");
    assert.ok(server.includes('GET /api/admin/payment-providers') && server.includes('POST /api/admin/payment-providers'), "rotas GET/POST registadas");
    assert.ok(api.includes("authenticatedOwner") && api.includes("test-payted"), "endpoint protegido pelo proprietário");
    assert.doesNotMatch(api, /PAYTED_API_KEY|PAYTED_WEBHOOK_SECRET/);

    const vm = require("node:vm");
    const apiSource = fs.readFileSync(path.join(__dirname, "..", "api", "admin", "payment-providers.js"), "utf8");
    let responseBody = null, responseStatus = 200, ownerAllowed = true;
    const apiContext = {
      module: { exports: {} },
      require(name) {
        if (name === "../../lib/admin") return { authenticatedOwner: async () => { if (!ownerAllowed) { const error = new Error("Acesso não autorizado."); error.status = 403; throw error; } return { uid: "owner" }; } };
        if (name === "../../lib/epay") return { json(res, status, body) { responseStatus = status; responseBody = body; } };
        if (name === "../../lib/payted") return { configuration: () => ({ configured: true, environment: "sandbox", appIdConfigured: true, webhookSecretConfigured: true, enabled: false, b2cApproved: false }), testConnection: async () => ({ connected: true, providerStatus: 200, environment: "sandbox" }) };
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
    assert.equal(responseBody.connected, true);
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
      PAYTED_ENABLED: originalEnv.enabled,
      PAYTED_B2C_APPROVED: originalEnv.b2c
    })) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
