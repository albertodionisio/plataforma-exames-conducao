"use strict";
const adminAuth = require("../../lib/admin");
const epay = require("../../lib/epay");
const payted = require("../../lib/payted");

function status() {
  const paytedConfig = payted.configuration();
  const epayKey = String(process.env.EPAY_SECRET_KEY || "").trim();
  const epayConfigured = /^sk_(?:test|live)_[A-Za-z0-9_-]{12,}$/.test(epayKey);
  return {
    providers: {
      payted: {
        name: "PayTED",
        ...paytedConfig,
        receiving: {
          documented: true,
          enabled: paytedConfig.c2bEnabled,
          selectedForSubscriptions: String(process.env.SUBSCRIPTION_PAYMENT_PROVIDER || "epay").trim().toLowerCase() === "payted"
        },
        payouts: {
          enabled: paytedConfig.b2cEnabled,
          approved: paytedConfig.b2cApproved,
          methods: ["mpesa", "emola"]
        },
        methods: ["mpesa", "emola"]
      },
      epay: {
        name: "ePay",
        configured: epayConfigured,
        environment: epayConfigured ? (epayKey.startsWith("sk_live_") ? "live" : "sandbox") : "unconfigured",
        enabled: epayConfigured,
        existingIntegrationPreserved: true
      }
    },
    portals: {
      payted: "https://pay.ted.co.mz/",
      epay: "https://painel.epay.co.mz/"
    },
    checkedAt: new Date().toISOString()
  };
}

module.exports = async function paymentProviders(req, res) {
  try {
    await adminAuth.authenticatedOwner(req);
    if (req.method === "GET") return epay.json(res, 200, status());
    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return epay.json(res, 405, { error: "Método não permitido." });
    }
    const action = String(req.body && req.body.action || "");
    if (action !== "test-payted") return epay.json(res, 400, { error: "Acção de teste inválida." });
    try {
      const result = await payted.testConnection();
      return epay.json(res, 200, { ok: true, provider: "payted", ...result, testedAt: new Date().toISOString() });
    } catch (error) {
      return epay.json(res, Number(error.status) || 502, {
        ok: false,
        provider: "payted",
        error: error.message || "Não foi possível testar a ligação PayTED.",
        providerStatus: Number.isFinite(error.providerStatus) ? error.providerStatus : null
      });
    }
  } catch (error) {
    return epay.json(res, Number(error.status) || 500, { error: error.message || "Não foi possível consultar os fornecedores." });
  }
};
