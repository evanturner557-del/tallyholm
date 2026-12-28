# Tallyholm

Self-hosted cookieless and revenue web analytics for Cloudflare Workers + D1.
Deploy your own copy to your own free Cloudflare account: your visitor and revenue data stays in your own D1 database, with zero third-party SaaS fees.

Based on open-source `minilytics` (MIT (c) 2026 surendrapandar); see `LICENSE`, `THIRD_PARTY_NOTICES.txt`, and `CHANGES.txt`.

## Key features

- **Cookieless by default**: `public/js/script.js` stores nothing in the visitor's browser by default; the Worker derives a daily rotating salted hash per site and visitor.
- **Optional cookie attribution (opt-in)**: pass `data-cookies` on the script tag only after obtaining visitor consent under PECR / UK GDPR if you want cross-session revenue attribution cookies.
- **Revenue webhooks with your own keys**: connect your own Stripe, Polar, or Razorpay webhooks directly to your Worker so payment events stay inside your Cloudflare account.
- **Live visitor map**: uses MapLibre GL JS (BSD-3-Clause) with free public vector tiles from [OpenFreeMap](https://openfreemap.org/tos/) ((c) OpenStreetMap contributors, ODbL). Only loaded inside your private dashboard, never on tracked sites.
- **Bot & AI crawler analytics**: optional server-side middleware reporting for crawlers (GPTBot, ClaudeBot, PerplexityBot, Googlebot, Bingbot, etc.).
- **Historical import**: import CSV or ZIP exports from DataFast or Plausible.
- **MCP server**: optional Streamable HTTP MCP endpoint for read-only dashboard queries from AI tools.

## Cloudflare Free tier limits (verified 28 December 2026)

From [Cloudflare D1 Pricing](https://developers.cloudflare.com/d1/platform/pricing/) and Workers Free:
- **D1 Rows read**: 5,000,000 / day
- **D1 Rows written**: 100,000 / day
- **D1 Storage**: 5 GB total (up to 10 databases per account)
- **Workers Free**: 100,000 requests / day

Limits are set by Cloudflare and subject to their current terms.

## Deploy to your own Cloudflare account (~10 minutes)

Prerequisites: a free [Cloudflare account](https://dash.cloudflare.com/sign-up), Node.js 20+, and Git.

```bash
git clone https://github.com/evanturner557-del/tallyholm.git
cd tallyholm
npm ci
npx wrangler login
```

1. **Create your own D1 database**:
   ```bash
   npx wrangler d1 create tallyholm
   ```
   Copy the printed `database_id` into `wrangler.jsonc`, replacing `00000000-0000-0000-0000-000000000000`.

2. **Set your admin password and session secret**:
   ```bash
   npx wrangler secret put ADMIN_PASSWORD
   npx wrangler secret put SESSION_SECRET   # e.g. openssl rand -hex 32
   ```

3. **Build, migrate, and deploy**:
   ```bash
   npm run deploy
   ```

4. **Add the tracker snippet to your site** (cookieless by default):
   ```html
   <script defer data-cookieless data-website-id="YOUR_SITE_ID" src="https://tallyholm.YOUR-SUBDOMAIN.workers.dev/js/script.js"></script>
   ```

   If you choose to enable first-party cookies for cross-session revenue attribution (`data-cookies`), make sure you collect visitor consent in line with PECR and UK GDPR before loading the script in cookie mode.

## Local development & tests

```bash
npm run typecheck
npm test
npm run build
```

## Licence

MIT License — see `LICENSE` and `THIRD_PARTY_NOTICES.txt`.
