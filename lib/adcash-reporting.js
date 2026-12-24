"use strict";

const BASE_URL = "https://adcash.myadcash.com/api/v2";
const GROUPS = new Set(["zone","site","country","date","month","week","device_type","sub1","sub2"]);
const METRICS = ["earnings","clicks","impressions","unique_users"];

function fail(message, status) {
  const error = new Error(message);
  error.status = status || 400;
  throw error;
}
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0,10) === value;
}
function validateReportParams(input, nowValue) {
  const params = input || {};
  const startDate = String(params.startDate || "");
  const endDate = String(params.endDate || "");
  if (!validDate(startDate) || !validDate(endDate)) fail("Indica datas AdCash válidas no formato AAAA-MM-DD.", 400);
  if (startDate > endDate) fail("A data inicial não pode ser posterior à data final.", 400);
  const now = nowValue instanceof Date ? nowValue : new Date(nowValue == null ? Date.now() : nowValue);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const oldest = today - 120 * 86400000;
  if (Date.parse(startDate + "T00:00:00.000Z") < oldest)
    fail("A AdCash só permite consultar períodos que começam até 120 dias antes da data actual.", 400);
  const groupBy = String(params.groupBy || "date,zone").split(",").map(x => x.trim()).filter(Boolean);
  if (!groupBy.length || groupBy.length > 2 || groupBy.some(x => !GROUPS.has(x)))
    fail("Escolhe uma ou duas dimensões de relatório AdCash válidas.", 400);
  const limit = params.limit == null ? 100 : Number(params.limit);
  const offset = params.offset == null ? 0 : Number(params.offset);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100 || !Number.isInteger(offset) || offset < 0)
    fail("Paginação AdCash inválida.", 400);
  const filters = {};
  const sourceFilters = params.filters || {};
  for (const key of ["zone","site","country","device_type"]) {
    const value = sourceFilters[key];
    if (value != null && String(value).trim()) filters[key] = String(value).trim().slice(0,300);
  }
  return { startDate, endDate, groupBy, limit, offset, filters };
}
function sumMetric(rows, key) {
  const values = (rows || []).map(row => row && row[key]).filter(value =>
    value !== undefined && value !== null && value !== "" && Number.isFinite(Number(value)));
  if (!values.length) return null;
  if (key === "earnings") return values.reduce((sum,value) => sum + Number(value), 0).toFixed(2);
  return values.reduce((sum,value) => sum + Number(value), 0);
}
function normalizeReport(payload) {
  const root = payload && payload.data && typeof payload.data === "object" ? payload.data : (payload || {});
  const rows = Array.isArray(root.rows) ? root.rows : [];
  const meta = payload && payload.meta && typeof payload.meta === "object" ? payload.meta : (root.meta || {});
  const pagination = meta.pagination && typeof meta.pagination === "object" ? meta.pagination : {};
  const totals = {}, coverage = {};
  for (const key of METRICS) {
    totals[key] = sumMetric(rows, key);
    coverage[key] = rows.filter(row => row && row[key] !== undefined && row[key] !== null &&
      row[key] !== "" && Number.isFinite(Number(row[key]))).length;
  }
  return {
    rows,
    totals,
    coverage,
    currency: meta.currency || null,
    timezone: meta.timezone || null,
    pagination: {
      limit: pagination.limit == null ? null : (Number.isInteger(Number(pagination.limit)) ? Number(pagination.limit) : null),
      offset: pagination.offset == null ? 0 : (Number.isInteger(Number(pagination.offset)) ? Number(pagination.offset) : 0),
      total: pagination.total == null ? null : (Number.isInteger(Number(pagination.total)) ? Number(pagination.total) : null)
    },
    query: meta.query || null
  };
}
async function backoff(response, attempt) {
  const header = response && response.headers && typeof response.headers.get === "function"
    ? Number(response.headers.get("Retry-After")) : NaN;
  const delayMs = Number.isFinite(header) && header > 0
    ? Math.min(5000, header * 1000)
    : Math.min(2000, 500 * (attempt + 1));
  await new Promise(resolve => setTimeout(resolve, delayMs));
}
function normalizeBalance(payload) {
  const root = payload && payload.data && typeof payload.data === "object" ? payload.data : (payload || {});
  const amount = root.balance !== undefined ? root.balance : null;
  return {
    amount: amount !== null && Number.isFinite(Number(amount)) ? String(amount) : null,
    currency: typeof root.currency === "string" ? root.currency : null
  };
}
function createClient(options) {
  const opts = options || {};
  const apiToken = String(opts.apiToken || "");
  const fetchImpl = opts.fetchImpl || globalThis.fetch;
  const now = typeof opts.now === "function" ? opts.now : Date.now;
  if (typeof fetchImpl !== "function") fail("O cliente HTTP não está disponível.", 503);
  let accessToken = null, expiresAt = 0, tokenPromise = null;

  async function getAccessToken() {
    if (accessToken && now() < expiresAt - 30000) return accessToken;
    if (tokenPromise) return tokenPromise;
    tokenPromise = (async function() {
      if (!apiToken) fail("A variável privada ADCASH_REPORTING_API_TOKEN não está configurada.", 503);
      let response;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        response = await fetchImpl(BASE_URL + "/auth/token", {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ api_token: apiToken })
        });
        if (response.status !== 429 || attempt === 1) break;
        await backoff(response, attempt);
      }
      let body;
      try { body = await response.json(); } catch (_) { body = null; }
      if (!response.ok) fail(response.status === 429 ? "Limite de pedidos AdCash atingido após nova tentativa. Aguarda antes de sincronizar novamente." : "Não foi possível autenticar na Reporting API da AdCash.", response.status);
      const data = body && body.data ? body.data : body;
      if (!data || typeof data.access_token !== "string" || !data.access_token)
        fail("A AdCash não devolveu um access token válido.", 502);
      const lifetime = Number(data.expires_in) || 900;
      accessToken = data.access_token;
      expiresAt = now() + Math.max(60, lifetime - 60) * 1000;
      return accessToken;
    })();
    try { return await tokenPromise; }
    finally { tokenPromise = null; }
  }

  async function request(path) {
    let token = await getAccessToken();
    let response = await fetchImpl(BASE_URL + path, {
      method: "GET",
      headers: { Accept: "application/json", Authorization: "Bearer " + token }
    });
    if (response.status === 401) {
      accessToken = null; expiresAt = 0;
      token = await getAccessToken();
      response = await fetchImpl(BASE_URL + path, {
        method: "GET",
        headers: { Accept: "application/json", Authorization: "Bearer " + token }
      });
    }
    if (response.status === 429) {
      await backoff(response, 0);
      response = await fetchImpl(BASE_URL + path, {
        method: "GET",
        headers: { Accept: "application/json", Authorization: "Bearer " + token }
      });
    }
    let body;
    try { body = await response.json(); } catch (_) { body = null; }
    if (!response.ok) fail(response.status === 429 ? "Limite de pedidos AdCash atingido após nova tentativa. Aguarda antes de sincronizar novamente." : "A AdCash não conseguiu devolver os dados do relatório.", response.status);
    return body;
  }

  return {
    async getReport(input) {
      const params = validateReportParams(input, now());
      const query = new URLSearchParams();
      query.set("start_date", params.startDate);
      query.set("end_date", params.endDate);
      query.set("group_by", params.groupBy.join(","));
      query.set("sort_by", "-earnings");
      query.set("limit", String(params.limit));
      query.set("offset", String(params.offset));
      for (const [key,value] of Object.entries(params.filters)) query.set("filters[" + key + "]", value);
      return normalizeReport(await request("/publishers/reports?" + query.toString()));
    },
    async getBalance() {
      return normalizeBalance(await request("/publishers/balance"));
    }
  };
}
let sharedClient = null, sharedApiToken = null;
function getSharedClient(apiToken) {
  const token = String(apiToken || "");
  if (!sharedClient || sharedApiToken !== token) {
    sharedApiToken = token;
    sharedClient = createClient({ apiToken: token });
  }
  return sharedClient;
}
module.exports = { BASE_URL, validateReportParams, normalizeReport, normalizeBalance, createClient, getSharedClient };
