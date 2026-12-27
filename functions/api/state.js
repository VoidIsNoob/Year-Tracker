// Cloudflare Pages Function: /api/state
// Stores the whole app state as one JSON row in D1 (binding: DB).
// Contract with app.js (both sides must stay in sync):
//   - Header: SYNC_CODE_HEADER = 'x-tracker-sync-code'
//   - D1 table: app_state, PRIMARY KEY (sync_code)
//   - GET returns 404 when the sync_code row does not exist.
//   - PUT/POST creates the row if it does not exist.
//   - No global PIN — each sync_code is its own private dataset.

const MAX_BODY_BYTES = 1500000;
const MAX_FAILURES = 8;
const FAIL_WINDOW_MS = 10 * 60 * 1000;
const MAX_SYNC_CODE_LENGTH = 64;
const SYNC_CODE_HEADER = 'x-tracker-sync-code';

// Simple per-isolate guard: slow down abuse. D1 still holds the data.
const failures = new Map();

function clientKey(request) {
  return request.headers.get('cf-connecting-ip') || 'unknown';
}
function failureEntry(key) {
  const now = Date.now();
  if (failures.size > 500) {
    for (const [k, v] of failures) if (now - v.first > FAIL_WINDOW_MS) failures.delete(k);
  }
  const entry = failures.get(key);
  if (!entry || now - entry.first > FAIL_WINDOW_MS) {
    const fresh = { first: now, count: 0 };
    failures.set(key, fresh);
    return fresh;
  }
  return entry;
}

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extra
    }
  });
}

function syncCodeFromRequest(request) {
  return (request.headers.get(SYNC_CODE_HEADER) || '').trim().toUpperCase();
}

function validateSyncCode(code) {
  if (!code || typeof code !== 'string') return 'Missing sync code.';
  const trimmed = code.trim();
  if (trimmed.length < 4) return 'Sync code must be at least 4 characters.';
  if (trimmed.length > MAX_SYNC_CODE_LENGTH) return 'Sync code is too long.';
  return null;
}

async function readState(env, syncCode) {
  const row = await env.DB.prepare('SELECT data, updated_at FROM app_state WHERE sync_code = ?1').first();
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

export async function onRequest(context) {
  const { request, env } = context;
  const method = request.method.toUpperCase();

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { allow: 'GET, PUT, POST, OPTIONS', 'cache-control': 'no-store' } });
  }

  if (!env.DB) {
    return json({ ok: false, error: 'Database is not connected. Add a D1 binding named DB to this Pages project.' }, 500);
  }

  // Validate sync code before anything else (no global PIN).
  const syncCode = syncCodeFromRequest(request);
  const codeError = validateSyncCode(syncCode);
  if (codeError) {
    return json({ ok: false, error: codeError }, 400);
  }

  const key = clientKey(request);
  const attempts = failureEntry(key);
  if (attempts.count >= MAX_FAILURES) {
    const retry = Math.max(1, Math.ceil((FAIL_WINDOW_MS - (Date.now() - attempts.first)) / 1000));
    return json({ ok: false, error: 'Too many requests. Try again later.' }, 429, { 'retry-after': String(retry) });
  }

  // Each sync code is its own private dataset — check it exists for GET,
  // allow PUT/POST to create it on first use.
  try {
    if (method === 'GET') {
      const state = await readState(env, syncCode);
      if (!state.data) {
        return json({ ok: false, error: 'No data found for this Sync Code. Generate a code in the app first.' }, 404);
      }
      return json({ ok: true, data: state.data, updatedAt: state.updatedAt });
    }

    if (method === 'PUT' || method === 'POST') {
      const raw = await request.text();
      if (raw.length > MAX_BODY_BYTES) {
        return json({ ok: false, error: 'State payload is too large.' }, 413);
      }
      if (!raw) {
        return json({ ok: false, error: 'Body must be valid JSON.' }, 400);
      }
      let parsed;
      try { parsed = JSON.parse(raw); } catch (err) {
        return json({ ok: false, error: 'Body must be valid JSON.' }, 400);
      }
      const data = parsed && typeof parsed === 'object' && !Array.isArray(parsed) && 'data' in parsed ? parsed.data : parsed;
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return json({ ok: false, error: 'Body must contain a state object.' }, 400);
      }
      const updatedAt = await writeState(env, syncCode, data);
      return json({ ok: true, updatedAt });
    }

    return json({ ok: false, error: 'Method not allowed.' }, 405, { allow: 'GET, PUT, POST, OPTIONS' });
  } catch (err) {
    return json({ ok: false, error: 'Database request failed.' }, 500);
  }
}
