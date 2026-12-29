"use strict";

const BASE_URL = "https://pay.ted.co.mz/api/v1";
const KEY_PATTERN = /^sk_(?:sandbox|test|live|prod)_[A-Za-z0-9_-]{12,}$/;

function apiKey() {
  const value = String(process.env.PAYTED_API_KEY || "").trim();
  return KEY_PATTERN.test(value) ? value : "";
}

function environment() {
  const value = apiKey();
  if (!value) return "unconfigured";
  return /^sk_(?:live|prod)_/.test(value) ? "live" : "sandbox";
}

function configuration() {
  const key = apiKey();
  return {
    configured: Boolean(key),
    environment: environment(),
    appIdConfigured: /^\d{1,12}$/.test(String(process.env.PAYTED_APP_ID || "").trim()),
    webhookSecretConfigured: Boolean(String(process.env.PAYTED_WEBHOOK_SECRET || "").trim()),
    enabled: String(process.env.PAYTED_ENABLED || "").trim().toLowerCase() === "true",
    b2cApproved: String(process.env.PAYTED_B2C_APPROVED || "").trim().toLowerCase() === "true"
  };
}

async function testConnection() {
  const key = apiKey();
  if (!key) {
    const error = new Error("Configura uma PAYTED_API_KEY válida no ambiente privado do backend Render.");
    error.status = 409;
    throw error;
  }
  const response = await fetch(BASE_URL + "/payments?limit=1", {
    method: "GET",
    headers: { Authorization: "Bearer " + key, Accept: "application/json" },
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) {
    const error = new Error(response.status === 401
      ? "A PayTED recusou a chave configurada (401). Confirma o ambiente e regenera a chave, se necessário."
      : response.status === 403
        ? "A chave foi reconhecida, mas a PayTED recusou esta operação por permissões (403)."
        : response.status === 429
          ? "A PayTED limitou temporariamente os pedidos (429). Tenta mais tarde."
          : "A PayTED respondeu com HTTP " + response.status + ".");
    error.status = 502;
    error.providerStatus = response.status;
    throw error;
  }
  const data = await response.json().catch(() => null);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    const error = new Error("A PayTED respondeu, mas o formato da resposta não corresponde ao esperado.");
    error.status = 502;
    throw error;
  }
  return { connected: true, providerStatus: response.status, environment: environment() };
}

module.exports = { BASE_URL, configuration, testConnection };
