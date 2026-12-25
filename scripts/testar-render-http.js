"use strict";

const assert = require("node:assert/strict");

const baseUrl = new URL(process.env.RENDER_API_BASE_URL || "https://estrada-jb-api.onrender.com");
const healthUrl = new URL("/healthz", baseUrl);
const attempts = Number(process.env.RENDER_SMOKE_ATTEMPTS || 30);
const delayMs = Number(process.env.RENDER_SMOKE_DELAY_MS || 5000);


const protectedRoutes = [
  ["POST", "/api/payments/create"],
  ["GET", "/api/payments/status"],
  ["GET", "/api/sync/state"],
  ["POST", "/api/sync/state"],
  ["POST", "/api/affiliates/attribute"],
  ["GET", "/api/affiliates/dashboard"],
  ["GET", "/api/affiliates/profile"],
  ["POST", "/api/affiliates/profile"],
  ["GET", "/api/affiliates/withdrawal"],
  ["POST", "/api/affiliates/withdrawal"],
  ["POST", "/api/admin/affiliates/reverse"],
  ["GET", "/api/admin/affiliates/withdrawal"],
  ["POST", "/api/admin/affiliates/withdrawal"],
  ["GET", "/api/admin/overview"],
  ["GET", "/api/admin/analytics"],
  ["GET", "/api/admin/list?resource=users"]
];

async function verifyProtectedRoutes(baseUrl) {
  for (const [method, route] of protectedRoutes) {
    const response = await fetch(new URL(route, baseUrl), {
      method,
      headers: { accept: "application/json", ...(method === "POST" ? { "content-type": "application/json" } : {}) },
      body: method === "POST" ? "{}" : undefined,
      signal: AbortSignal.timeout(10000)
    });
    const responseText = await response.text();
    assert.equal(response.status, 401,
      method + " " + route + " deveria exigir autenticação (401), recebeu " + response.status + ": " + responseText.slice(0, 240));
  }
}

async function main() {
  let lastFailure;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(healthUrl, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(10000)
      });
      const responseText = await response.text();

      if (response.status === 200) {
        const body = JSON.parse(responseText);
        assert.equal(body.ok, true, "Health check não confirmou ok=true.");
        assert.equal(body.service, "estrada-jb-api", "Health check respondeu com serviço inesperado.");
        await verifyProtectedRoutes(baseUrl);
        console.log("Render HTTP smoke test: /healthz e as rotas protegidas de afiliados e administração responderam correctamente.");
        return;
      }

      const failure = new Error("HTTP " + response.status + " em /healthz: " + responseText.slice(0, 300));
      if (response.status < 500 && response.status !== 429) {
        lastFailure = failure;
        break;
      }
      lastFailure = failure;
    } catch (error) {
      if (error instanceof SyntaxError || error.code === "ERR_ASSERTION") throw error;
      lastFailure = error;
    }

    if (attempt < attempts) {
      console.log("Render ainda não respondeu correctamente (" + attempt + "/" + attempts + "); nova tentativa em " + delayMs + " ms.");
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }

  throw new Error("Render HTTP smoke test falhou após " + attempts + " tentativas: " + (lastFailure?.message || "sem resposta"));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
