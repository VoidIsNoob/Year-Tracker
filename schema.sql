-- 2027 Daily + Year Tracker — Cloudflare D1 schema
-- Apply locally:  wrangler d1 execute year-tracker-2027 --file=./schema.sql
-- Apply remotely: wrangler d1 execute year-tracker-2027 --file=./schema.sql --remote

CREATE TABLE IF NOT EXISTS app_state (
  sync_code TEXT PRIMARY KEY NOT NULL,
  data TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_app_state_sync_code ON app_state(sync_code);
