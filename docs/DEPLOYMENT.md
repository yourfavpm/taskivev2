# Deployment

**TASK-011.** How this application is configured and shipped.

## Runtime

| | |
| --- | --- |
| Framework | Next.js 16.1.1, App Router |
| React | 19.2.3 |
| Node | 20.9 or newer, pinned in `package.json` `engines` and `.nvmrc` |
| Package manager | npm, `package-lock.json` is committed and authoritative |

Next 16 does not run on Node 18. The pin exists because a host that defaults
to an older Node fails at build with an error that does not name the cause.

## Commands

| Purpose | Command |
| --- | --- |
| Local development | `npm run dev` |
| Production build | `npm run build` |
| Serve the build | `npm run start` |
| Lint | `npm run lint` |
| Baseline measurements | `node scripts/baseline.mjs` |
| Strip transfer metadata from brand assets | `node scripts/clean-brand-assets.mjs` |

A deploy runs `npm ci` then `npm run build`. There is no separate export step;
the app has server routes (`/api/start-engagement`, `/api/outsourced-team`) and
cannot be deployed as a static export.

## Hosting

The site runs on Vercel, which is stated publicly in the cookie policy. No
`vercel.json` is committed and none is needed: Next.js is detected, the build
command and output directory are inferred, and everything this project
customises lives in `next.config.ts`. Adding a `vercel.json` that repeats the
defaults would be a second place for the same settings to drift.

What `next.config.ts` sets, and therefore what the host must not override:

- A Content Security Policy that allows Vercel Analytics and nothing else
  third-party. Adding a script means editing the policy in the same commit.
- `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, HSTS with preload, and DNS prefetch control.
- `Cache-Control: no-store` and `X-Robots-Tag: noindex` on `/api/*`, so the
  form endpoints are never cached or indexed.
- `poweredByHeader: false`.

## Environment variables

All three required variables are server-side. None carries the
`NEXT_PUBLIC_` prefix and none may be given one: the Supabase service role key
bypasses row level security, so in the browser it would expose every table.

| Variable | Required | Used for |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Enquiry notifications and auto-responders |
| `SUPABASE_URL` | yes | Lead storage |
| `SUPABASE_ANON_KEY` | admin portal | Supabase Auth session on server routes |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | Lead storage, server only |
| `LEAD_NOTIFICATION_EMAIL` | no | Overrides the notification recipient |
| `LEAD_FROM_EMAIL` | no | Overrides the sending identity |
| `ADMIN_INITIAL_ADMIN_EMAIL` | first admin setup | One-time super-admin membership bootstrap for an invited Supabase Auth user; remove after sign-in |
| `CRM_WEBHOOK_URL` | no | Where enquiries are forwarded. Unset, they are marked `skipped` |
| `CRM_WEBHOOK_SECRET` | with the URL | HMAC key. If the URL is set and this is not, nothing is sent |
| `CRM_TIMEOUT_MS` | no | Defaults to 4000 |

The CRM contract is in [`CRM-INTEGRATION.md`](./CRM-INTEGRATION.md).

`lib/env.ts` reads all of them in one place and throws `ConfigError` when a
required one is missing. The API routes turn that into a 503 with the missing
names logged. They do not answer the visitor with a success message, which is
what the application used to do and the reason this rule exists.

Set the three required variables for both the Preview and Production
environments. A preview deployment missing them returns 503 from the forms,
which looks like a code fault and is not one.

### Separating development from production

Local development reads `.env.local`, which is gitignored. Copy `.env.example`
and fill it in. Point local work at a separate Supabase project or a separate
table from production, and at a Resend sending domain that is not the live
one, so a test submission cannot reach a real inbox or a real lead table.

## Database

Migrations live in `supabase/migrations/` and apply in filename order through
`supabase db push`. The Supabase CLI is not a project dependency; install it
separately. Two migrations are outstanding at the time of writing:

- `20261229120000_tighten_outsourced_teams_rls.sql` tightens row level
  security on `outsourced_teams`. Until it is applied the table's policies are
  looser than intended.
- `20261231090000_create_enquiries_table.sql` creates the single `enquiries`
  table that TASK-074 writes to, and copies the existing rows from
  `engagements` and `outsourced_teams` across so no history is split. **The
  forms return 503 until this is applied**, which is deliberate: a form that
  cannot store a lead should fail loudly rather than thank the visitor.

## Email and admin environment configuration

Set ADMIN_SITE_URL to https://taskive.tech in production and allow
https://taskive.tech/admin/auth/callback in Supabase Auth redirect URLs.

All public forms share the same enquiry pipeline. Set LEAD_NOTIFICATION_EMAIL
to info@taskive.tech. Set RESEND_API_KEY and LEAD_FROM_EMAIL to a
Resend-verified sender; the sender identity must remain on a domain verified in
Resend for SPF/DKIM delivery. The branded templates use the Taskive wordmark
asset and send an internal notification plus a confirmation to the submitter.
Transient Resend 429 and 5xx responses are retried. The enquiry is saved before
mail is attempted, so a mail outage cannot erase it or produce a false save
failure. Check provider credentials, verified sender status and provider logs
if delivery is rejected; application code cannot override those provider rules.

Apply `20270101130000_contract_invoices.sql` and
`20270101150000_billing_accounts.sql` before using invoice generation or the
admin billing settings page. Finance admins must save the USD and NGN account
name, bank and account number before emailing invoices in those currencies;
each invoice uses the details matching its contract currency.

