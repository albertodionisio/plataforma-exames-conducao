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
  ["GET", "/api/admin/list?resource=users"],
  ["POST", "/api/admin/epay-sync"],
  ["POST", "/api/admin/overview?source=feedback"]
];

async function verifyCors(baseUrl) {
  const trustedOrigins = [
    "https://estrada-jb.onrender.com",
    "https://plataforma-exames-conducao.vercel.app"
  ];

  for (const origin of trustedOrigins) {
    const response = await fetch(new URL("/api/affiliates/dashboard", baseUrl), {
      method: "OPTIONS",
      headers: {
        origin,
        "access-control-request-method": "GET",
        "access-control-request-headers": "authorization,content-type"
      },
      signal: AbortSignal.timeout(10000)
    });
    assert.equal(response.status, 204, "CORS deve aceitar a origem de transição " + origin + "; recebeu " + response.status);
    assert.equal(response.headers.get("access-control-allow-origin"), origin,
      "CORS não devolveu Access-Control-Allow-Origin para " + origin);
  }

  const denied = await fetch(new URL("/api/affiliates/dashboard", baseUrl), {
    method: "OPTIONS",
    headers: {
      origin: "https://origem-nao-autorizada.invalid",
      "access-control-request-method": "GET"
    },
    signal: AbortSignal.timeout(10000)
  });
  assert.equal(denied.status, 403, "CORS deve rejeitar origens não autorizadas.");
}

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
        await verifyCors(baseUrl);
        await verifyProtectedRoutes(baseUrl);
        console.log("Render HTTP smoke test: /healthz, CORS e todas as rotas protegidas de pagamentos, sincronização, afiliados e administração responderam correctamente.");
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
