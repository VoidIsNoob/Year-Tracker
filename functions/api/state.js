// Cloudflare Pages Function: /api/state
// Stores the whole app state as one JSON row in D1 (binding: DB).
// Contract with app.js (both sides must stay in sync):
//   - The Sync Code is sent ONLY in request headers (never in the URL):
//       * X-Sync-Code (preferred) or X-Tracker-Sync-Code
//       * JSON body field "code" is accepted as a fallback on PUT/POST.
//   - Sync code format: 4 to 12 characters, A-Z and 0-9 only.
//   - D1 table: app_state, PRIMARY KEY (sync_code)
//   - GET returns { ok: true, data: null } when the code has no row yet.
//   - PUT/POST creates or replaces the row. DELETE permanently removes it.
//   - No global PIN. Each sync_code is its own private dataset.

const MAX_BODY_BYTES = 200 * 1024;
const MAX_SYNC_CODE_LENGTH = 12;
const MIN_SYNC_CODE_LENGTH = 4;
const SYNC_CODE_PATTERN = /^[A-Z0-9]{4,12}$/;
const SYNC_CODE_HEADERS = ['x-sync-code', 'x-tracker-sync-code'];

// Strict CORS allowlist: the production Pages origin and local dev only.
const PRODUCTION_ORIGIN = 'https://year-tracker-alf.pages.dev';
const ALLOWED_HEADERS = 'Content-Type, X-Sync-Code, X-Tracker-Sync-Code';
const ALLOWED_METHODS = 'GET, PUT, POST, DELETE, OPTIONS';

// Lightweight in-memory throttling per worker isolate.
const WRITE_LIMIT = 30;          // max writes per minute
const READ_LIMIT = 120;          // max reads per minute
const WINDOW_MS = 60 * 1000;
const buckets = new Map();

const BASE_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin'
};

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...BASE_HEADERS, ...extra }
  });
}

function normalizeCode(value) {
  return typeof value === 'string' ? value.trim().toUpperCase() : '';
}

function codeFromRequest(request, body) {
  let code = '';
  for (const name of SYNC_CODE_HEADERS) {
    code = request.headers.get(name);
    if (code) break;
  }
  if (!code && body && typeof body === 'object' && !Array.isArray(body)) {
    code = body.code;
  }
  return normalizeCode(code);
}

function validateSyncCode(code) {
  if (!code) return 'Missing sync code.';
  if (code.length < MIN_SYNC_CODE_LENGTH) return 'Sync code must be at least 4 characters.';
  if (code.length > MAX_SYNC_CODE_LENGTH) return 'Sync code must be 12 characters or fewer.';
  if (!SYNC_CODE_PATTERN.test(code)) return 'Sync code can use only letters A-Z and numbers 0-9.';
  return null;
}

function isAllowedOrigin(origin, url) {
  if (!origin) return false;
  if (origin === url.origin || origin === PRODUCTION_ORIGIN) return true;
  try {
    const parsed = new URL(origin);
    const localHost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    return localHost && (parsed.protocol === 'http:' || parsed.protocol === 'https:');
  } catch (err) {
    return false;
  }
}

// Returns { ok, origin } for the request Origin header.
function checkOrigin(request, url) {
  const origin = request.headers.get('origin');
  if (!origin) {
    // Non-browser clients send no Origin. Block cross-site browser hints.
    const site = request.headers.get('sec-fetch-site');
    if (site === 'cross-site') return { ok: false, origin: null };
    return { ok: true, origin: null };
  }
  if (isAllowedOrigin(origin, url)) return { ok: true, origin };
  return { ok: false, origin: null };
}

function corsHeaders(origin) {
  if (!origin) return { vary: 'Origin' };
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': ALLOWED_METHODS,
    'access-control-allow-headers': ALLOWED_HEADERS,
    'access-control-max-age': '600',
    vary: 'Origin'
  };
}

function clientIp(request) {
  const cf = request.headers.get('cf-connecting-ip');
  if (cf) return cf;
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',')[0].trim() : 'unknown';
}

function rateLimit(key, limit) {
  const now = Date.now();
  let hits = buckets.get(key);
  if (!hits) hits = [];
  // Drop timestamps outside the sliding window.
  let cut = 0;
  while (cut < hits.length && now - hits[cut] >= WINDOW_MS) cut += 1;
  if (cut) hits = hits.slice(cut);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    const retryAfter = Math.max(1, Math.ceil((WINDOW_MS - (now - hits[0])) / 1000));
    return { limited: true, retryAfter };
  }
  hits.push(now);
  buckets.set(key, hits);
  // Keep the map small in long-lived isolates.
  if (buckets.size > 2000) {
    for (const [k, v] of buckets) {
      if (!v.length || now - v[v.length - 1] >= WINDOW_MS) buckets.delete(k);
    }
  }
  return { limited: false, retryAfter: 0 };
}

async function readTextLimited(request, maxBytes) {
  const declared = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(declared) && declared > maxBytes) return { tooLarge: true };
  if (!request.body) return { text: '' };
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        try { await reader.cancel(); } catch (err) { /* stream already closed */ }
        return { tooLarge: true };
      }
      chunks.push(value);
    }
  } catch (err) {
    return { error: 'Could not read the request body.' };
  }
  const buffer = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { buffer.set(chunk, offset); offset += chunk.byteLength; }
  return { text: new TextDecoder().decode(buffer) };
}

// All D1 access uses prepared statements with .bind() parameters only.
async function readState(env, syncCode) {
  const row = await env.DB.prepare('SELECT data, updated_at FROM app_state WHERE sync_code = ?1').bind(syncCode).first();
  if (!row) return { data: null, updatedAt: 0 };
  let data = null;
  try { data = JSON.parse(row.data); } catch (err) { data = null; }
  return { data, updatedAt: Number(row.updated_at) || 0 };
}

async function writeState(env, syncCode, data) {
  const updatedAt = Date.now();
  const text = JSON.stringify(data);
  await env.DB.prepare(
    'INSERT INTO app_state (sync_code, data, updated_at) VALUES (?1, ?2, ?3) ' +
    'ON CONFLICT(sync_code) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at'
  ).bind(syncCode, text, updatedAt).run();
  return updatedAt;
}

async function deleteState(env, syncCode) {
  const result = await env.DB.prepare('DELETE FROM app_state WHERE sync_code = ?1').bind(syncCode).run();
  const changes = result && result.meta && Number(result.meta.changes);
  return Number.isFinite(changes) ? changes : 0;
}

export async function onRequest(context) {
  const { request, env } = context;
  const method = request.method.toUpperCase();
  const url = new URL(request.url);

  const origin = checkOrigin(request, url);
  if (!origin.ok) {
    return json({ ok: false, error: 'Origin not allowed.' }, 403, { vary: 'Origin' });
  }
  const cors = corsHeaders(origin.origin);

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...cors, 'cache-control': 'no-store' } });
  }

  if (!env.DB) {
    return json({ ok: false, error: 'Database is not connected. Add a D1 binding named DB to this Pages project.' }, 500, cors);
  }

  const allowedMethods = ['GET', 'PUT', 'POST', 'DELETE'];
  if (!allowedMethods.includes(method)) {
    return json({ ok: false, error: 'Method not allowed.' }, 405, { ...cors, allow: ALLOWED_METHODS });
  }

  const isWrite = method === 'PUT' || method === 'POST' || method === 'DELETE';
  const ip = clientIp(request);

  try {
    if (method === 'GET') {
      const ipLimit = rateLimit(`read:ip:${ip}`, READ_LIMIT);
      if (ipLimit.limited) {
        return json({ ok: false, error: 'Too many requests. Try again shortly.' }, 429, { ...cors, 'retry-after': String(ipLimit.retryAfter) });
      }
      // Sync codes are never accepted from the URL, so they cannot leak through logs or referrers.
      const syncCode = codeFromRequest(request, null);
      const codeError = validateSyncCode(syncCode);
      if (codeError) return json({ ok: false, error: codeError }, 400, cors);

      const state = await readState(env, syncCode);
      // A brand-new code has no row yet: return ok with null data.
      if (!state.data) return json({ ok: true, data: null, updatedAt: 0 }, 200, cors);
      return json({ ok: true, ...state }, 200, cors);
    }

    // Shared write throttle per IP before we read or parse anything.
    const ipWrite = rateLimit(`write:ip:${ip}`, WRITE_LIMIT);
    if (ipWrite.limited) {
      return json({ ok: false, error: 'Too many writes. Try again shortly.' }, 429, { ...cors, 'retry-after': String(ipWrite.retryAfter) });
    }

    if (method === 'DELETE') {
      const syncCode = codeFromRequest(request, null);
      const codeError = validateSyncCode(syncCode);
      if (codeError) return json({ ok: false, error: codeError }, 400, cors);

      const deleted = await deleteState(env, syncCode);
      return json({ ok: true, deleted: deleted > 0 ? 1 : 0 }, 200, cors);
    }

    // PUT / POST
    const contentType = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      return json({ ok: false, error: 'Content-Type must be application/json.' }, 415, cors);
    }
    const read = await readTextLimited(request, MAX_BODY_BYTES);
    if (read.tooLarge) return json({ ok: false, error: 'State payload is too large.' }, 413, cors);
    if (read.error) return json({ ok: false, error: read.error }, 400, cors);
    const raw = read.text || '';
    if (!raw) {
      return json({ ok: false, error: 'Body must be valid JSON.' }, 400, cors);
    }
    let parsed;
    try { parsed = JSON.parse(raw); } catch (err) {
      return json({ ok: false, error: 'Body must be valid JSON.' }, 400, cors);
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return json({ ok: false, error: 'Body must contain a state object.' }, 400, cors);
    }

    const syncCode = codeFromRequest(request, parsed);
    const codeError = validateSyncCode(syncCode);
    if (codeError) return json({ ok: false, error: codeError }, 400, cors);

    // Per-code write throttle stops one Sync Code from being hammered.
    const codeWrite = rateLimit(`write:code:${syncCode}`, WRITE_LIMIT);
    if (codeWrite.limited) {
      return json({ ok: false, error: 'Too many writes for this Sync Code. Try again shortly.' }, 429, { ...cors, 'retry-after': String(codeWrite.retryAfter) });
    }

    const data = 'data' in parsed ? parsed.data : parsed;
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return json({ ok: false, error: 'Body must contain a state object.' }, 400, cors);
    }
    const updatedAt = await writeState(env, syncCode, data);
    return json({ ok: true, updatedAt }, 200, cors);
  } catch (err) {
    return json({ ok: false, error: 'Database request failed.' }, 500, cors);
  }
}
