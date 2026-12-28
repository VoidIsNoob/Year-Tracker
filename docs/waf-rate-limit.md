# Rate limiting for `/api/state` with Cloudflare WAF

The app has two rate-limit layers. Keep both.

| Layer | Where it runs | Limits | Scope |
| --- | --- | --- | --- |
| Function limiter | `functions/api/state.js` | 30 writes/min per IP and per Sync Code, 120 reads/min per IP | One Worker isolate |
| WAF rate limiting rule | Cloudflare edge, on your zone | Set below | All Worker isolates, per IP |

The function limiter is fast and can count by Sync Code. The WAF rule holds across Worker isolates, so one abusive IP cannot get a fresh budget by reaching a new isolate. Cloudflare still counts each rule per data center (the `cf.colo.id` characteristic is always included), so the WAF counter is per IP and per data center. The function limiter stays as the second line of defence.

## Prerequisite: a custom domain on your own zone

WAF rules belong to a Cloudflare zone. The `year-tracker-alf.pages.dev` hostname is on a Cloudflare-managed zone, so you cannot add WAF rules to it. To use WAF rate limiting, do this first:

1. In the Cloudflare dashboard, add your own domain (for example `tracker.example.com`) as a zone, or use a zone already in your account.
2. Open **Workers & Pages** > your Pages project > **Custom domains** > **Set up a custom domain** and enter the domain.
3. Make sure the DNS record for the domain is **proxied** (orange cloud). WAF rules only run on proxied traffic to your zone.
4. Open the app from the custom domain. Same-origin API calls work without a CORS change. If you want the custom domain listed explicitly, add it to `PRODUCTION_ORIGIN` in `functions/api/state.js`.

You can also redirect `*.pages.dev` to the custom domain with Cloudflare Bulk Redirects. The redirect is optional.

## Option A: Free plan (1 rule, path only, 10-second window)

Free plan limits: 1 rate limiting rule, path matching only, a fixed 10-second counting period, and a 10-second block time. One rule covers all methods.

1. In the Cloudflare dashboard, select your account and domain, then go to **Security** > **Security rules** (`https://dash.cloudflare.com/?to=/:account/:zone/security/security-rules`).
2. Select **Create rule** > **Rate limiting rules**.
3. Set these values:
   - **Rule name:** `API state flood guard`
   - **When incoming requests match:** Field **URI Path**, Operator **equals**, Value `/api/state`
     (expression editor: `http.request.uri.path eq "/api/state"`)
   - **With the same characteristics:** **IP**
   - **When rate exceeds:** **20** requests per **10 seconds**
   - **Then take action:** **Block**
   - **Duration:** **10 seconds**
4. Select **Deploy**.

Why 20 requests per 10 seconds: the app polls `/api/state` every 12 seconds (about 5 reads per minute per device), so 20 requests per 10 seconds (about 120 per minute for all methods) leaves room for normal use and several devices behind one shared IP address. It stops request floods from one IP.

## Option B: Pro or higher (separate limits for reads and writes)

Pro and higher plans can match the request method. Use two rules so writes get a tighter limit than reads.

| | Rule 1: writes | Rule 2: reads |
| --- | --- | --- |
| Rule name | `API state write limit` | `API state read limit` |
| Expression | `(http.request.uri.path eq "/api/state" and http.request.method in {"PUT" "POST" "DELETE"})` | `(http.request.uri.path eq "/api/state" and http.request.method eq "GET")` |
| Characteristics | IP | IP |
| Rate | 30 requests per 1 minute | 120 requests per 1 minute |
| Action | Block | Block |
| Duration | 60 seconds | 60 seconds |

To add a rule, follow the same dashboard steps as Option A: **Security** > **Security rules** > **Create rule** > **Rate limiting rules**. On Pro and higher, the **When incoming requests match** editor accepts the expressions above, and the period can be set to 1 minute.

### Custom JSON response (Pro and higher only)

On Pro and higher, you can set a custom response for each rule under **Then take action**:

- **With response type:** Custom JSON
- **With response code:** `429`
- **Response body:** `{"ok":false,"error":"Too many requests. Try again shortly."}`

The app reads the `error` field from a JSON response and shows that text to the user. On the Free plan Cloudflare returns its default 429 block page. For a blocked sync save or read, the app shows the short message "Too many requests. Try again shortly." instead of the raw status code, so either response type is clear enough.

## Optional: set the rule through the Cloudflare API

Use a zone-scoped API token with the **Zone WAF Write** permission. This needs the zone ID and a zone on the plan you want.

1. Read the current `http_ratelimit` entry point ruleset (the response has its rule list, or a 404 if no rule exists yet):

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets/phases/http_ratelimit/entrypoint" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

2. Resolve that URL with `PUT` for the phase entry point ruleset. This sets the complete rule list, so include every rate limiting rule you want to keep. This example is the Free plan rule:

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets/phases/http_ratelimit/entrypoint" \
  --request PUT \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --json '{
    "rules": [
      {
        "description": "API state flood guard",
        "expression": "(http.request.uri.path eq \"/api/state\")",
        "action": "block",
        "ratelimit": {
          "characteristics": ["cf.colo.id", "ip.src"],
          "period": 10,
          "requests_per_period": 20,
          "mitigation_timeout": 10
        }
      }
    ]
  }'
```

For Pro or higher, use the two rules from Option B instead. Set `period` to `60` and `mitigation_timeout` to `60` in each rule. The API requires `cf.colo.id` in `characteristics`; the dashboard adds it for you.

## Check that the rule works

1. Wait up to a minute after you deploy the rule.
2. Send a burst from one machine to the custom domain and look at the status codes:

   ```bash
   for i in $(seq 1 25); do
     curl -s -o /dev/null -w "%{http_code}\n" \
       -H "X-Tracker-Sync-Code: TEST99" \
       "https://tracker.example.com/api/state"
   done
   ```

   With the Free plan rule, the first requests return `200` and later ones return `429`. Wait 10 seconds, then run one request again and check that it returns `200`.
3. For the two-rule setup, repeat with `-X PUT -H "Content-Type: application/json" -d "{\"data\":{}}"`. After 30 writes in a minute, the next write returns `429`.
4. In the dashboard, open **Security** > **Events** and filter by the rule name to confirm the blocks appear.
5. Open the app from the custom domain, make a few edits, and check that sync completes with no error toast.

Normal app use should never reach these limits. If you see real users hit the limit (for example, many devices behind one office IP address), raise `requests_per_period` in small steps. Do not remove the function limiter.
