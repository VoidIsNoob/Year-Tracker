# Project Rules
- Build a mobile-first responsive web app (PWA with manifest.json) hosted on Cloudflare Pages with Cloudflare Pages Functions (/functions/api/) and Cloudflare D1 SQLite database for cross-device sync.
- ZERO emojis anywhere in code or UI. Use crisp inline SVGs for all icons, badges, charts, and garden plants.
- No fake placeholder data or mock stats; start with clean empty states and intuitive "+ Add" forms.
- Protect API routes with a Sync Code header (X-Tracker-Sync-Code) validated against D1 rows keyed by sync_code. No global PIN. Include Export/Import JSON backup support.
