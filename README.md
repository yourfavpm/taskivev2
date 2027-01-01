# Taskive Technologies — taskive.tech

Marketing and lead-generation site for Taskive Technologies. Next.js App Router,
TypeScript, Supabase for lead storage, Resend for transactional email.

## Where the plan lives

`docs/` holds the product requirements and how they map onto this codebase.

| File | What it is |
| --- | --- |
| [`docs/PRD.md`](docs/PRD.md) | The redesign PRD, v1.0. The source of truth for scope. |
| [`docs/IMPLEMENTATION-PLAN.md`](docs/IMPLEMENTATION-PLAN.md) | Gap analysis, conflicts between the PRD and what is live, decisions that block work, and the phased build order. **Read this before starting any PRD work.** |
| [`docs/BACKLOG.md`](docs/BACKLOG.md) | Master development backlog: 16 epics, 114 tasks. **Work is assigned from here, one task at a time.** |
| [`docs/PROGRESS.md`](docs/PROGRESS.md) | Live status of all 114 backlog tasks, plus the blockers. |
| [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) | Development conventions: folders, naming, components, TypeScript, styling, error handling. TASK-006. |
| [`docs/audit/`](docs/audit/) | Audit output: TASK-002 visual audit, TASK-004 technical baseline. |
| [`docs/CONTENT-BLUEPRINT.md`](docs/CONTENT-BLUEPRINT.md) | Page-by-page content and messaging specification, v1.0. |
| [`docs/UIUX-SPEC.md`](docs/UIUX-SPEC.md) | UI/UX, layout, components, interaction and responsive specification. |
| [`docs/TECH-SPEC.md`](docs/TECH-SPEC.md) | Technical implementation spec: routes, architecture, data models, form and API shape. |
| [`docs/SPEC-MAP.md`](docs/SPEC-MAP.md) | **Read first.** Which of the three specs governs what, the routes we settled on, and the two questions still open. |

Two things to know before you start:

1. Four specs split responsibilities. The tech spec wins on routes, data
   models and API shape. The UI/UX spec wins on design. The blueprint wins on
   copy. The PRD fills the gaps. `docs/SPEC-MAP.md` records which wins where
   and settles the routes. Read it before touching anything.
2. Several claims published on the site today are forbidden by every one of
   the specs. `docs/PROGRESS.md` lists them and the tasks they block. They are
   content work, not engineering, and they can be resolved in parallel.
3. Backlog §1.4 and §6 set the working rules: one task at a time, inspect
   before modifying, never mark a task Done without verifying its acceptance
   criteria.

## Running it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

The site runs at http://localhost:3000.

```bash
npm run build   # production build, also type-checks
npm run start   # serve the production build
npm run lint    # eslint
```

## Environment variables

All of these are server-side only. None is exposed to the browser, so none
takes the `NEXT_PUBLIC_` prefix. Both form endpoints return a 503 and log the
missing names if any required variable is absent, rather than silently
accepting a submission and dropping it.

| Variable | Required | What it is |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key. The sending domain must be verified in Resend or delivery fails. |
| `SUPABASE_URL` | yes | Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | Supabase service role key. Server-only, never ship it to the client. It bypasses row level security, which is how the form writes rows that nobody can read back through the API. |
| `LEAD_NOTIFICATION_EMAIL` | no | Inbox that receives new leads. Defaults to `info@taskivetech.tech`. |
| `LEAD_FROM_EMAIL` | no | From header on outgoing mail. Defaults to `Taskive Tech <info@taskivetech.tech>`. Must be a verified Resend sender. |

## Database

Migrations live in `supabase/migrations` and run in filename order.

```bash
supabase db push
```

Two tables: `engagements` (the Start an Engagement form) and `outsourced_teams`
(the Build an Outsourced Team form on the services page). Row level security is
on for both. Anonymous visitors may insert and nothing else. Reads go through
the service role or the Supabase dashboard.

## Structure

```
app/
  api/                      form endpoints, one per form
  case-studies/[slug]/      statically generated from lib/case-studies.ts
  components/               shared client components
  services/                 server page + OutsourcedTeamForm client child
  icon.png, favicon.ico     generated from the brand mark
  opengraph-image.png       social card
  sitemap.ts, robots.ts     generated at build time
lib/
  site.ts                   canonical URL, contact details, response promise
  case-studies.ts           case study content
  emails.ts                 branded email bodies, all input HTML-escaped
  forms.ts                  validation, length caps, honeypot
  rate-limit.ts             per-instance submission throttle
  env.ts                    required environment variables
public/
  style.css                 the design system, imported by the root layout
```

### Things worth knowing before you change something

- **`lib/site.ts` is the single source of truth** for the domain, the office
  details and the response-time promise. The promise appears on two pages, two
  success states and two auto-responder emails. Change it once, here.
- **Scroll-driven behaviour lives in React, not a script tag.**
  `RevealOnScroll` and `ScrollEffects` are keyed on the pathname so they
  re-run after a client-side navigation. An earlier version used a one-shot
  script, which left `.reveal` content invisible on any page reached by a
  client-side link.
- **Internal navigation uses `next/link`.** A plain `<a href="/...">` triggers a
  full page reload and eslint will flag it.
- **Analytics only loads after consent.** `ConsentBanner` gates it and stores
  the choice in local storage under `taskive-analytics-consent`. The cookie
  policy describes exactly this, so if you change the mechanism, change the
  policy with it.
- **Fonts are self-hosted** via `@fontsource`, not loaded from Google. That
  keeps the font request on our own domain, which the cookie policy relies on.
  Geist for headings, Inter for body, IBM Plex Mono for technical labels.
- **Security headers, including the CSP, are in `next.config.ts`.** Adding a
  third-party script means adding its origin there too.

## Deployment

Built for Vercel. Vercel Web Analytics only collects when the site is deployed
there; elsewhere the script is inert and you would swap in another provider.
