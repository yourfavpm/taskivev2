# Development conventions

**TASK-006.** The rules new code on this project follows. Written against what
the repository already does, so that following them does not mean rewriting
working code.

Tech spec §3.1 is the governing constraint: *"Do not introduce a new framework
or rewrite the existing application solely for architectural preference."*
Tech spec §3.2 adds that its suggested folder tree is *"a logical reference
structure, not a requirement to duplicate folders that already exist."*

---

## 1. Folder organisation

The repository uses Next.js App Router convention at the root. **Keep it.** Do
not introduce a `src/` directory; the tech spec's tree is a reference, and
moving everything would churn every import for no benefit.

```
app/                  routes, route handlers, and route-local components
  <route>/
    page.tsx          server component by default
    <Name>Form.tsx    client child, colocated with its route
  api/<endpoint>/route.ts
  components/         components shared across routes
lib/                  non-React logic: data, validation, integrations, config
types/                shared TypeScript types
public/               static assets served as-is
docs/                 specifications and audit output
supabase/migrations/  database migrations, applied in filename order
```

**Colocate before sharing.** A component used by one route lives beside that
route. It moves to `app/components/` only when a second route needs it. The
`/services` page and its `OutsourcedTeamForm.tsx` are the pattern.

**`lib/` holds no JSX.** If it renders, it belongs in a component directory.
`lib/emails.ts` is the deliberate exception: it produces HTML strings for
email, not React.

---

## 2. Naming

| Thing | Convention | Example |
| --- | --- | --- |
| Component files | PascalCase, matching the default export | `SiteHeader.tsx` |
| Non-component modules | kebab-case | `lib/case-studies.ts`, `lib/rate-limit.ts` |
| Route folders | kebab-case, matching the public URL | `app/start-an-engagement/` |
| Dynamic segments | `[slug]`, not `[id]`, unless it genuinely is an id | `app/work/[slug]/` |
| Types | PascalCase, singular | `CaseStudy`, not `CaseStudies` |
| Constants | SCREAMING_SNAKE for true constants, camelCase for config objects | `LIMITS`, `site` |
| CSS classes | kebab-case, existing BEM-ish prefixes retained | `.cs-body`, `.outsourced-grid` |
| Migrations | `<timestamp>_<verb>_<subject>.sql` | `20261229120000_tighten_outsourced_teams_rls.sql` |

Route folder names must match their URL exactly. When a route moves, the folder
moves with it and a redirect goes in `next.config.ts`.

---

## 3. Components

**Server by default.** Add `'use client'` only when the component needs state,
effects, refs or browser APIs. If a page needs interactivity in one place, keep
the page a server component and extract that piece into a client child. This is
not style preference: a client page cannot export `metadata`, which is why
`/services` was converted on 2026-12-29.

**One component, one job.** The spec names roughly 45 components across
tech spec §4 and UIUX §5. Build them as named there rather than inventing a
parallel vocabulary.

**Variants over duplication, but variants with limits.** UIUX §2.1, §4 and
§5.2 each warn against one card component used everywhere. Build genuinely
distinct layouts (feature panel, horizontal row, editorial split, compact link)
rather than one component with a dozen boolean props. If a component takes more
than about five props, it is probably two components.

**Props.** Explicit interfaces, no `any`. Optional props get sensible defaults
in the signature, not scattered `??` checks in the body.

**Accessibility is part of the component, not a later pass.** Every
interactive component ships with its focus state, its label association and its
keyboard behaviour. UIUX §8: *"Accessibility should be part of component
design, not a final cosmetic check."* The existing `SiteHeader` mobile dialog
is the reference: `role="dialog"`, `aria-modal`, focus trap, Escape, `inert`
when closed.

---

## 4. TypeScript

Strict mode is on and stays on.

- **No `any`.** Use `unknown` at boundaries and narrow. Request bodies are
  `Record<string, unknown>` and go through validators.
- **Content types come from the spec.** Tech spec §5.2 defines `Service`,
  `Industry`, `CaseStudy`, `Insight`, `SiteConfig` and `SEOFields`. Use those
  shapes verbatim in `types/content.ts`. Two agreed amendments are recorded in
  `SPEC-MAP.md` §4.
- **Derive, don't duplicate.** `caseStudySlugs` is derived from
  `caseStudies` so the sitemap and the pages cannot drift. Apply the same rule
  to any list that two places need.
- **`as const`** for config objects that should not be mutated, as in
  `lib/site.ts`.

---

## 5. Styling

The design system lives in `public/style.css`, imported once by the root
layout. It is a hand-written token-and-component stylesheet, not a utility
framework.

- **Tokens first.** Colour, spacing, radius and type values come from CSS
  custom properties in `:root`. No arbitrary hex values or pixel spacing in
  component files. Where a value is not yet a token, add the token.
- **Follow the measured scale.** Horizontal padding, section spacing and type
  sizes follow UIUX §2.4 and §2.5. The current gaps are recorded in
  `docs/audit/TASK-002-visual-audit.md`.
- **Inline styles are for one-offs only**, and ideally not at all. Several
  exist today and should migrate to classes as components are rebuilt.
- **Grid children need `min-width: 0`.** CSS Grid tracks have a `min-content`
  floor, which is what causes the three current mobile overflows. Any grid
  child that can contain a table or a long string needs it.
- **Tailwind is installed but never imported.** Either adopt it deliberately
  or remove it. Do not half-adopt it. TASK-097.

---

## 6. Error handling

The rule that matters most, from tech spec §15 rule 13 and backlog §1.4
rule 10: **an integration failure must never silently discard an enquiry.**

For API routes, the established pattern in `app/api/*/route.ts`:

1. Rate limit, then parse, then validate. Reject early and cheaply.
2. A missing environment variable is a **503 with a logged list**, never a
   success response. The pre-2026-12-29 behaviour of returning
   `{ success: true }` and dropping the lead is the thing this rule exists to
   prevent.
3. Validation failures return 400 with a per-field `errors` object so the form
   can show inline messages. Tech spec §6.6.
4. Internal errors log the detail server-side and return a **generic** message
   to the client. Never return `error.message`.
5. The notification email is the operation that must not fail. A database
   write failure is logged loudly and flagged in the email subject, but it does
   not block the send.
6. The auto-responder is best-effort. Its failure is logged and does not fail
   the request.

For components: typed error states, not thrown exceptions. Forms preserve
entered data on a recoverable error (UIUX PAGE 17 §3).

Log prefixes identify the source: `[start-engagement] supabase insert failed:`.

---

## 7. Reusable utility patterns

| Concern | Module | Rule |
| --- | --- | --- |
| Site-wide config | `lib/site.ts` | Domain, contact details, response promise. One place. If a value appears on two pages it belongs here |
| Content | `lib/case-studies.ts`, later the CMS layer | Pages read content, they do not contain it |
| Validation | `lib/forms.ts` | Every value that reaches a database row or an email body passes through it |
| Escaping | `escapeHtml` in `lib/forms.ts` | Applied at the point of interpolation, not at input |
| Rate limiting | `lib/rate-limit.ts` | Per-instance today. Swappable for Upstash without changing callers |
| Environment | `lib/env.ts` | Required variables are read in one place and fail loudly |

**Server-only secrets.** No `NEXT_PUBLIC_` prefix on anything that is not
genuinely public. The Supabase service role key is required rather than falling
back to the anon key.

---

## 8. Working rules

From backlog §1.4 and §6, repeated because they are easy to drop:

1. One backlog task at a time. Do not implement outside the assigned item.
2. Inspect existing code before modifying it.
3. Reuse working code. Do not replace functionality without understanding its
   dependencies.
4. Never mark a task Done without verifying its acceptance criteria.
5. Report blockers rather than working around them silently.
6. Do not invent content, business claims, testimonials or metrics.
7. No placeholder links in production. A control that looks interactive works.

**Verification before claiming.** Run the production build and the linter
before reporting a task complete. Where a claim is measurable, measure it:
`docs/audit/TASK-004-baseline.md` records a case where a reported defect turned
out to be a fault in the measuring setup rather than in the site.

---

## 9. Definition of done, per task

A backlog task is Done when:

- Its acceptance criteria are each individually verified, not assumed.
- `next build` succeeds.
- `eslint .` reports zero errors and zero warnings.
- Changes are documented in `docs/PROGRESS.md` with evidence.
- Anything discovered but out of scope is logged against the task that owns it.
