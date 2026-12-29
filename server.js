"use strict";
const http = require("node:http");
const { URL } = require("node:url");

const routes = {
  "POST /api/auth/phone": "./api/auth/phone",
  "POST /api/auth/email-check": "./api/auth/email-check",
  "POST /api/payments/create": "./api/payments/create",
  "POST /api/payments/payted-create": "./api/payments/payted-create",
  "POST /api/payments/payted-webhook": "./api/payments/payted-webhook",
  "POST /api/admin/affiliates/payted-payout": "./api/admin/affiliates/payted-payout",
  "GET /api/payments/status": "./api/payments/status",
  "POST /api/payments/callback": "./api/payments/callback",
  "POST /api/payments/webhook": "./api/payments/webhook",
  "POST /api/affiliates/attribute": "./api/affiliates/attribute",
  "GET /api/affiliates/dashboard": "./api/affiliates/dashboard",
  "GET /api/affiliates/profile": "./api/affiliates/profile",
  "POST /api/affiliates/profile": "./api/affiliates/profile",
  "GET /api/affiliates/withdrawal": "./api/affiliates/withdrawal",
  "POST /api/affiliates/withdrawal": "./api/affiliates/withdrawal",
  "POST /api/admin/affiliates/reverse": "./api/admin/affiliates/reverse",
  "GET /api/admin/affiliates/withdrawal": "./api/admin/affiliates/withdrawal",
  "POST /api/admin/affiliates/withdrawal": "./api/admin/affiliates/withdrawal",
  "GET /api/sync/state": "./api/sync/state",
  "POST /api/sync/state": "./api/sync/state",
  "GET /api/admin/overview": "./api/admin/overview",
  "POST /api/admin/overview": "./api/admin/overview",
  "GET /api/admin/analytics": "./api/admin/analytics",
  "GET /api/admin/list": "./api/admin/list",
  "POST /api/admin/epay-sync": "./api/admin/epay-sync",
  "GET /api/admin/payment-providers": "./api/admin/payment-providers",
  "POST /api/admin/payment-providers": "./api/admin/payment-providers"
};
const allowed = String(process.env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
function send(res, status, body) {
  if (res.writableEnded) return;
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}
function originAllowed(origin) {
  if (!origin) return true;
  try { const u = new URL(origin); return u.protocol === "https:" && allowed.includes(u.origin); }
  catch (_) { return false; }
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://" + (req.headers.host || "localhost"));
  if (url.pathname === "/healthz") return send(res, 200, { ok: true, service: "estrada-jb-api" });
  const origin = req.headers.origin;
  if (!originAllowed(origin)) return send(res, 403, { error: "Origem não autorizada." });
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type, Idempotency-Key, X-EducavelPay-Signature, X-Epay-Signature, X-Epay-Event, X-Payted-Signature");
  }
  if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
  const key = req.method + " " + url.pathname;
  const target = routes[key];
  if (!target) return send(res, 404, { error: "Rota não encontrada." });
  req.query = Object.fromEntries(url.searchParams.entries());
  const rawRoutes = new Set(["/api/payments/callback", "/api/payments/webhook", "/api/payments/payted-webhook", "/api/sync/state"]);
  if (!rawRoutes.has(url.pathname)) {
    try {
      const chunks = []; let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 32768) return send(res, 413, { error: "Pedido demasiado grande." });
        chunks.push(chunk);
      }
      const raw = Buffer.concat(chunks).toString("utf8");
      if (raw) {
        if (!String(req.headers["content-type"] || "").toLowerCase().includes("application/json"))
          return send(res, 415, { error: "Formato de pedido inválido." });
        req.body = JSON.parse(raw);
      } else req.body = {};
    } catch (_) { return send(res, 400, { error: "Pedido JSON inválido." }); }
  }
  const response = {
    status(code) { res.statusCode = code; return this; },
    setHeader(name, value) { res.setHeader(name, value); return this; },
    json(body) { if (!res.headersSent) res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(body)); return this; }
  };
  try { await require(target)(req, response); }
  catch (error) { console.error("API route failure:", url.pathname, error && error.message); send(res, 500, { error: "Erro interno do servidor." }); }
});
const port = Number(process.env.PORT || 10000);
server.listen(port, "0.0.0.0", () => console.log("ESTRADA-JB API listening on " + port));
