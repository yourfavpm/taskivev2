# Backlog status

Tracks the 114 tasks in [`BACKLOG.md`](./BACKLOG.md). That document's task IDs
are the only numbering used on this project; the earlier phase numbers have
been retired.

Status values are the backlog's own (Â§1.5): Not Started, Ready, In Progress,
In Review, Testing, Blocked, Done, Deferred.

Last updated: 2027-01-01 (EPIC 13 admin portal implemented: TASK-079 to TASK-084; D4 resolved by using existing Supabase. Migration and deployment setup remain pending.)

---

## Summary

| | Count |
| --- | ---: |
| Done | 36 |
| Partial, needs finishing | 11 |
| Blocked on a decision | 2 |
| In Review | 38 |
| Ready | 1 |
| Not started | 26 |

**EPIC 01, EPIC 02, EPIC 03 and EPIC 04 are complete.** EPIC 05 is in progress.

Also completed on 2026-12-30, outside the backlog: a full rebrand. The brand
book is at [`brand/taskive-brand-book.pdf`](./brand/taskive-brand-book.pdf)
and its HTML twin beside it. It is the source for every value in
`app/brand/tokens.css` and `lib/brand.ts`; if a token and the book disagree,
the book wins and the token is the bug.

### Decision recorded: the hero's secondary CTA

The backlog's TASK-027 body names "Explore Our Work". The blueprint names
"Build an Outsourced Team", both as the homepage's secondary CTA and in the
hero's own CTA list. SPEC-MAP sets the precedence: the blueprint wins on
copy. It is also the better of the two commercially, because it sends the
visitor down the second engagement route rather than off to browse, and
browsing is already served by "View the case studies" in the work section.
Shipped as "Build an Outsourced Team". If the backlog wording is preferred
it is one string in `app/page.tsx`.

### Three defects found and fixed while verifying this work

None was in the backlog, and all three were shipping.

1. `RevealOnScroll` called `querySelector('.icon')`, which returns the first
   match only. Icons live six to a `.reveal` block, so five of every six kept
   `stroke-dashoffset: 200` and never drew. Half the homepage icon set was
   invisible in production.
2. `.ui-card .top span` also matched `.tag`, forcing each product label to
   7px wide. The label text escaped the card and a stray 7px square rendered
   behind it.
3. `AnimatedStats` counted up from `useState(0)`, so the server-rendered
   HTML, the pre-hydration paint and every visitor without JavaScript showed
   `0+` where a verified metric belongs. CONTENT-BLUEPRINT Â§1.3 names that
   exact string as something never to publish. The real figure now renders,
   and the count-up runs only when the section starts below the fold, where
   nobody has read the value yet. Checked against the served HTML: zero
   occurrences of the placeholder.

The hero has since been revised to remove its eyebrow, reduce the headline
size, shorten the supporting copy and give the service illustration a less
rigid desktop layout plus a roomier mobile arrangement. These changes are in
review; the earlier viewport measurements no longer describe the current
hero.

Deliverables produced so far:

| Document | Task |
| --- | --- |
| `claude/taskivev2-codebase-assessment-2026-12-29.md` (project docs) | 001, 003 |
| [`audit/TASK-002-visual-audit.md`](./audit/TASK-002-visual-audit.md) | 002 |
| [`audit/TASK-004-baseline.md`](./audit/TASK-004-baseline.md) | 004 |
| [`IMPLEMENTATION-PLAN.md`](./IMPLEMENTATION-PLAN.md), [`SPEC-MAP.md`](./SPEC-MAP.md) | 005 |
| [`CONVENTIONS.md`](./CONVENTIONS.md) | 006 |
| `scripts/baseline.mjs` | re-runnable baseline |

---

## Blockers before building starts

### Decisions

| ID | Decision | Blocks | Status |
| --- | --- | --- | --- |
| D10 | Route move to `/work` and `/start-an-engagement`, with 301s from the live paths | TASK-052, TASK-070, TASK-087 | Confirmed by the business owner; TASK-052 moves portfolio pages to `/work` with permanent redirects |
| D14 | Industry detail pages, or expandable sections on one page | TASK-050, TASK-051 | Confirmed by the business owner: implement dedicated industry detail pages |
| D15 | Service slug: `/services/fractional-cto` or the longer form | TASK-043 | Resolved using Tech Spec Â§2.1 as route authority; legacy longer path permanently redirects |
| D4 | CMS platform | TASK-079 and all of EPIC 13 | **Resolved 2027-01-01: use the existing Supabase Postgres/Auth stack; no external CMS vendor.** See [`ADMIN-PORTAL.md`](./ADMIN-PORTAL.md) |
| D5 | CRM platform | TASK-078 | **Confirmed 2026-12-31: the CRM is being built in-house.** TASK-078 targets a signed webhook against that system; the contract is in [`CRM-INTEGRATION.md`](./CRM-INTEGRATION.md) |
| D8 | Budget ranges on the enquiry forms | TASK-070 | **Confirmed 2026-12-31: no budget field.** Scope and timeline are collected on the form; budget is established in the first conversation |
| D9 | Which engineering capabilities can genuinely be supplied | TASK-046 | Confirmed by the business owner: the capabilities listed in TASK-046 are available for engagement, with composition based on requirements |
| D11 | Security claims that can be substantiated | PRD Â§7.17 page | Open |
| D12 | Named content approver | All content tasks | Open |

### Content verification

**Closed 2026-12-30.** The business owner confirmed the published figures,
testimonials and the NDA statement as accurate and approved for use. They are
treated as verified content from here on, and the tasks they were blocking are
unblocked.

Portfolio ownership classification (`ownershipType`) is still an open modelling
decision rather than a verification one, and is handled in TASK-054.

---

## EPIC 01 â€” Project Audit and Technical Discovery

| ID | Task | Status | Evidence |
| --- | --- | --- | --- |
| 001 | Audit the existing repository | **Done** | `claude/taskivev2-codebase-assessment-2026-12-29.md`: structure, Next.js 16.1.1, dependencies, routes, components, styles, assets, env usage, integrations |
| 002 | Audit the current visual implementation | **Done** | [`audit/TASK-002-visual-audit.md`](./audit/TASK-002-visual-audit.md). All 8 routes plus the 404 measured at 1440 and 360, compared against UIUX Â§2. 12 conformances, 9 gaps, 8 reusable elements, redesign areas ordered |
| 003 | Audit existing functionality | **Done** | Same assessment: navigation, CTAs, forms, API routes, dynamic routes, SEO, broken links |
| 004 | Establish implementation baseline | **Done** | [`audit/TASK-004-baseline.md`](./audit/TASK-004-baseline.md). 10 Lighthouse runs, Core Web Vitals, console sweep, overflow checks. Script at `scripts/baseline.mjs`. One activity outstanding: deployment status needs hosting access |
| 005 | Create the implementation plan | **Done** | `IMPLEMENTATION-PLAN.md` and `SPEC-MAP.md` |

**EPIC 01 complete.** Gate 1's audit requirement is satisfied.

## EPIC 02 â€” Architecture and Development Foundation

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 006 | Development conventions | **Done** | [`CONVENTIONS.md`](./CONVENTIONS.md). Folders, naming, components, TypeScript, styling, error handling, utilities, working rules, per-task definition of done |
| 007 | Refactor application structure | Ready | Tech spec Â§3.2: do not duplicate folders that already exist. Keep root `app/` and `lib/`. Not a blocker for EPIC 05; the component folders built for EPIC 03 already follow CONVENTIONS Â§1 |
| 008 | Global design tokens | **Done** | `app/brand/tokens.css` (86 tokens) and `lib/brand.ts`. Colour, neutrals, type, weights, sizes, spacing, radius, borders, shadows, container widths, breakpoints, durations: the full TASK-008 list. Section padding now runs off the spacing scale instead of 9 unrelated values |
| 009 | Global typography | **Done** | Full scale in tokens, 11 named styles. The 10px supporting text is gone: measured in the live DOM across 6 routes, 23 text nodes sit under 14px and every one is a mono or uppercase label at 11px or more, which UIUX Â§2.4 allows. Heading level is now a prop on `SectionHeader` and the hero components, chosen by document position rather than size |
| 010 | Responsive layout utilities | **Done** | Container, responsive grid, spacing and measure utilities. All three overflow defects cleared: every route holds `scrollWidth` 360 at a 360px viewport. The policy tables sit in a `.table-scroll` region with `tabindex` and a label so a keyboard can reach the scroll, and grid children carry `min-width: 0` |
| 011 | Environment and deployment settings | **Done** | [`DEPLOYMENT.md`](./DEPLOYMENT.md): runtime, commands, hosting, headers, per-environment variables, migrations. Node pinned to >=20.9 in `engines` and `.nvmrc`, since Next 16 does not run on 18 and the failure does not name the cause |

## EPIC 03 â€” Design System and Shared Components

| ID | Task | Status |
| --- | --- | --- |
| 012 | PageContainer | **Done**. `PageContainer.tsx`. Three widths, responsive padding from the scale |
| 013 | SectionHeader | **Done**. Eyebrow, heading, description, optional action, three alignments, explicit heading level |
| 014 | Button | **Done**. Three weights, three sizes, hover, focus, disabled, loading with `aria-busy`. Renders `button` or `Link` by whether it acts or navigates |
| 015 | Link | **Done** as `TextLink.tsx`. Named so it does not collide with `next/link`; the one deliberate departure from the spec's vocabulary. External links get `rel="noopener noreferrer"` and an announced new-tab note |
| 016 | Hero family, six variants | **Done**. Home, service, industry, case study, article, interior, in `components/heroes/`. Six distinct layouts, not one with flags. The home visual slot reserves its aspect ratio so the marquee cannot shift the copy |
| 017 | Card components, six variants | **Done**. Service, industry, case study, insight, capability, CTA, in `components/cards/`. Rows, panels and editorial splits rather than six squares |
| 018 | CTASection | **Done**. One or two actions, three background weights including the 45Â° cut |
| 019 | Breadcrumb | **Done**. `nav` landmark, ordered list, `aria-current` on the last crumb, which is never a link. Emits BreadcrumbList JSON-LD |
| 020 | Form controls | **Done**. Field, text, email, URL, select, textarea, checkbox, radio group, multi-select, form section, error, helper. Labels associated, hints and errors wired through `aria-describedby`, optional marked rather than required |
| 021 | Loading, error and success components | **Done**. Spinner, error, success, empty, plus a live-region announcer. Errors use `role="alert"`, success and empty use `role="status"` |

## EPIC 04 â€” Global Navigation and Website Layout

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 022 | Global site header | **Done** | Rebuilt on `lib/navigation.ts`. Branding, primary nav, CTA, active state, mobile trigger |
| 023 | Services dropdown or mega menu | **Done** | `ServicesMenu.tsx`. Opens on click, Escape closes and restores focus, outside click and focus-out close, all three UIUX Â§3.1 groups. Renders as a plain link to `/services` until at least two service pages exist, because a dropdown with one item is worse than none |
| 024 | Mobile navigation drawer | **Done** | `MobileNav.tsx`. Keeps the focus trap, scroll lock, Escape, `role="dialog"`, `inert`, and adds the nested Services accordion. Verified: inert when shut, focus enters on open and returns to the trigger on Escape |
| 025 | Global footer | **Done** | `SiteFooter.tsx`, out of `layout.tsx`. Brand, services, company, contact, legal bar. Addresses from `lib/site.ts`. The grid adapts to how many columns have content. No social block until `socialLinks` holds verified handles |
| 026 | Global page layouts | **Done** | `PageLayout.tsx`: hero, body, closing CTA, two variants. Header, footer and global effects stay mounted in the root layout so they do not remount between routes |

### How navigation handles pages that do not exist yet

UIUX Â§3.1 and Â§3.3 describe six primary items, seven services and four footer
columns. Most of those pages belong to EPIC 06 to EPIC 11 and are not built.

The navigation shows **all of it now**, so the finished shape is visible while
the rest is still being built and nothing gets forgotten. An entry whose page
does not exist renders as plain text with a `SOON` marker, in
`NavEntry.tsx`: a `span`, never an anchor, not focusable and not clickable.
That satisfies CONVENTIONS rule 7, which forbids a control that looks
interactive and is not. Measured across five routes: 120 pending markers, 0
of them clickable, focusable, or pointing at a route that does not exist.

So the header carries all six primary items, the services mega menu carries
all seven offerings in their three groups with their summaries, and the
footer carries the full Services column.

Live today: Services, Industries, Work, How We Work, About, Insights, and the
service detail pages. How We Work and About now use their standalone routes.

**When a page lands:** set `live: true` in `lib/navigation.ts`, and if the
entry has a `plannedHref`, move it into `href`. The marker disappears and the
item becomes a real link in the header, the mega menu and the footer at once.
No other file changes.

**At launch**, if the unbuilt items should disappear rather than show as
SOON, set `SHOW_PLANNED = false` at the top of `lib/navigation.ts`. Every menu
falls back to live entries only.

Do not delete a planned entry to tidy the file: that list is the record of
what navigation is meant to become.

## EPIC 05 â€” Homepage

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 027 | Homepage hero | **In Review** | Compact headline and shorter supporting copy; removed the eyebrow at the user's direction. The staggered service map uses the Taskive icon and six core services, with a less compressed mobile layout |
| 028 | Homepage introduction | **Done** | `#introduction`, between the credibility metrics and the services list, which is the blueprint's own order. Editorial split with the claim left and the substance right, and three ruled rows answering who we work with, where, and how we engage. Positioning from Â§2.2, markets from Â§2.3 and Â§2.4. No staffing or recruitment language, which is the task's acceptance criterion |
| 029 | Build, Transform, Scale, Operate | **In Review** | Implemented as a connected four-stage editorial section with supplied supporting images and service links |
| 030 | Services overview | **In Review** | Six core services in a varied editorial grid with problem-fit copy, capabilities, supplied images and service anchors |
| 031 | Engagement models | **In Review** | Equal project-delivery and engineering-partnership panels, process details, supplied images and working CTAs |
| 032 | Featured work | **Done** | Editorial featured-work layout uses current public entries and existing routes. Confidential Kongila has been removed from the case study list and route. |
| 033 | Industries | **In Review** | Six sectors from the content blueprint, with practical context and working related-service or case-study links; copy avoids claiming verified delivery across each sector |
| 034 | Delivery process | **In Review** | Four expandable stages: Discovery, Architecture, Delivery and Ownership, with responsive vertical timeline and engagement-scope caveat |
| 035 | Differentiators | **In Review** | Four approved principles: senior-led thinking, business-first engineering, direct communication and continuity beyond launch where agreed. Editorial layout uses supplied supporting imagery |
| 036 | Final CTA | **In Review** | Strong closing prompt with a working Start an Engagement CTA and a direct Build an Outsourced Team path to `/services#outsourced-team` |

## EPIC 06 â€” Services and Service Detail Pages

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 037 | Services overview page | **In Review** | Problem-led navigation, six substantial service sections, engagement models, connected-service examples, relevant public work, dedicated team pathway, delivery process and scoped FAQs. Added responsive illustrations and metadata |
| 038 | Product & Technology Strategy | **In Review** | Discovery, due diligence, architecture assessment, roadmapping, build-versus-buy, process, scoped deliverables, audience and CTA |
| 039 | Custom Software Engineering | **In Review** | Software types, business problems, engineering capabilities, delivery approach, quality considerations, scoped expectations, related case studies and CTA |
| 040 | Platform Modernization | **In Review** | Platform symptoms, assessment and improvement capabilities, staged intervention options, migration and continuity considerations, scoped deliverables and CTA |
| 041 | AI & Intelligent Automation | **In Review** | Practical use cases, automation and AI capabilities, explicit AI-vs-conventional assessment, responsible controls, workflow diagram, scope-qualified deliverables, FAQs and CTA. Uses Tech Spec route with permanent blueprint-path redirect |
| 042 | Enterprise Integrations | **In Review** | API, payment, CRM, HR and data pipeline capabilities; use cases, system flow, reliability controls, scoped outputs and CTA |
| 043 | Fractional CTO & Technical Advisory | **In Review** | Technical leadership, architecture and product direction, due diligence, engagement structure, audience and CTA. D15 resolved by Tech Spec route precedence |
| 044 | Related services and related work | **In Review** | Central service relationship map drives service-to-service and verified service-to-case-study links; inverse relationships render on related case-study pages. No work links are shown where the map has no supported relation |

## EPIC 07 â€” Dedicated Product Development Teams

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 045 | Landing page | **In Review** | `/dedicated-product-teams`; roadmap-led partnership, business problems, collaboration model, lifecycle, project comparison and CTA |
| 046 | Team capability presentation | **In Review** | Confirmed capabilities presented: product management, product design, frontend, backend, full-stack, mobile, AI/ML, DevOps/cloud, QA/testing and technical leadership; engagement composition remains requirements-led |
| 047 | Team engagement process | **In Review** | Understand, define, establish, deliver and evolve lifecycle; scope and responsibilities agreed |
| 048 | Enquiry CTA and form entry | **In Review** | `/build-a-product-team`; dedicated form entry, optional capability selections and Taskive recommendation request; no recruitment language |

## EPIC 08 â€” Industries

| ID | Task | Status |
| --- | --- | --- |
| 049 | Industries overview page | **In Review** | Overview links to six dedicated industry pages and explains shared capabilities across different operating contexts |
| 050 | Industry detail template | **In Review** | Reusable static route template supports context, challenges, solutions, related services, verified work, FAQs and CTA |
| 051 | Approved content, six industries | **In Review** | SaaS, HR/workforce, education, fintech, marketplaces/commerce and nonprofits/impact; case links only where documented product fit exists |

## EPIC 09 â€” Work and Case Studies

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 052 | Work overview page | **In Review** | Editorial portfolio at `/work`, project categories, product screenshots and case links; permanent redirects from `/case-studies` and `/case-studies/:slug` |
| 053 | Case study card and listing components | Not Started | Needs the TASK-054 schema first |
| 054 | Case study detail template | Not Started | Add `ownershipType`; keep `clientVisibility` at three values and use `projectStage` for development state |
| 055 | Skeduley case study | Not Started | Content confirmed |
| 056 | Opsly HR case study | Not Started | Content confirmed. Must not reposition Taskive as HR or staffing |
| 057 | EduPlan360 case study | Not Started | Figures confirmed by the business owner |
| 058 | Kemuko entry | Not Started | Must still reflect its actual stage, per tech spec Â§5.2 |
| 059 | Kongila entry | **Removed from public case studies** | Confidential CMS record is excluded from public listing, detail routes and sitemap. |
| 060 | Related projects and portfolio navigation | Not Started | |

## EPIC 10 â€” How We Work and About

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 061 | How We Work page | **In Review** | `/how-we-work`; four stages, collaboration, project vs partnership model, quality and CTA |
| 062 | Delivery process visualisation | **In Review** | Responsive four-stage process; CSS layout, no motion requirement |
| 063 | About page | **In Review** | `/about`; positioning, philosophy, capability model, selected work and services; no invented history or people |
| 064 | Contact information section | **In Review** | Lagos and Winnipeg address/phone and `lib/site.ts` email are linked from About; values match the current public Taskive contact page |

## EPIC 11 â€” Insights and Editorial Content

| ID | Task | Status |
| --- | --- | --- |
| 065 | Insights listing page | **In Review** | `/insights`; featured article and editorial library, responsive topic filters and empty states; no newsletter form without an approved subscription process |
| 066 | Article detail template | **In Review** | `/insights/[slug]`; rich body blocks, related articles, related service and share control |
| 067 | Categories and filtering | **In Review** | Categories managed in `lib/insights.ts`; client-side filters and mobile horizontal scrolling |
| 068 | Article metadata and reading information | **In Review** | Reading time derived from body word count; publication/update dates and SEO/Open Graph/Twitter metadata supported |

## EPIC 12 â€” Forms and Lead Generation Infrastructure

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 069 | Form validation architecture | **Done** | `lib/validation.ts`. One schema layer run unchanged on the client and the server, so a field cannot pass in the browser and fail on the server for a different reason. Errors always arrive as `FieldErrors` keyed by field, including `roles.0.capability` for a row inside a repeatable group |
| 070 | General engagement form | **Done** | `/start-an-engagement`, the path D10 confirmed. `/start-engagement` permanently redirects, and all 20 internal links were repointed so none travels through the redirect. No budget field, per D8 |
| 071 | Product team enquiry form | **Done** | `/build-a-product-team`. Repeatable role rows (capability, seniority, count) that add and remove, or one checkbox asking Taskive to recommend the structure. A cross-field rule requires one or the other |
| 072 | Contact form | **Done** | `/contact`, a new page, in the footer and the sitemap |
| 073 | Enquiry API endpoints | **Done** | `/api/enquiries`, `/api/enquiries/product-team`, `/api/contact`, all through one pipeline in `lib/enquiry-handler.ts`. The two old endpoints forward to it rather than duplicating, and log a deprecation line |
| 074 | Enquiry storage | **Done** | One `enquiries` table replacing two. Every row gets a quotable reference (`ENQ-20261231-K4M2PQ`), a type, a timestamp and the full payload. The migration copies the existing `engagements` and `outsourced_teams` rows across, so no history is split. RLS on with no anon policy. Administrator retrieval is `GET /api/enquiries` behind a Supabase session with the `super_admin` or `sales_admin` role |
| 075 | Email notifications | **Done** | Generic branded templates replace the per-form copies, so a new enquiry type costs no new template. The reference leads both emails |
| 076 | Spam and abuse protection | **Done** | Honeypot, submission timing, a 64 KiB body cap, duplicate detection on a hash of type, email and content within ten minutes, and two rate windows |
| 077 | Form success and failure states | **Done** | Answers are never cleared until the server confirms. Inline per-field errors, one announcement per outcome, the button disabled while in flight, and a 25-second client timeout so a hanging request cannot leave a permanent spinner |
| 078 | Prepare CRM integration | **Done** | Outbox columns on the table, a signed webhook in `lib/crm.ts`, and the contract documented. With `CRM_WEBHOOK_URL` unset nothing is attempted and rows are marked `skipped` |

### Why the rate limiter has two windows

It was five requests per ten minutes per address, counted on every request.
A person filling in a long form and mistyping twice would be locked out for
ten minutes. There are now two: forty attempts, which covers anyone
correcting mistakes, and five actual submissions, spent only once a request
has passed validation and is about to be stored and emailed.

### What the enquiry pipeline guarantees

The order in `lib/enquiry-handler.ts` is deliberate and should not be
rearranged. The row is written first, then the internal notification, then
the visitor's confirmation, then the CRM, each step ordered by what the
business cannot afford to lose. A failed notification reports the reference
instead of claiming success. A failed auto-responder is logged and hidden,
because the lead is already captured. A failed CRM push only marks the
outbox.

Verified against a running server: ten failed validations do not consume the
submission budget, the sixth real submission is refused, an oversized body
is rejected with 413, a filled honeypot and a 300ms completion both return a
success shape without doing any work, a tampered select value is rejected,
and a missing configuration returns 503 rather than thanking the visitor.

### Two mobile defects fixed on 2027-01-01 while verifying EPIC 12

Both were in closing-CTA styling and affected every page that has one, which
is most of the site.

1. The wordmark watermark behind each closing CTA is `width: 100vw`, and
   `125vw` under 760px, centred with `translate(-50%, -50%)` on a section set
   to `overflow: visible`. It therefore hung 12.5vw past each edge and
   widened the document: a 360px viewport laid out at 405, at every size.
   `.cta-section, .closing` now use `overflow-x: clip`, which clips without
   creating a scroll container or affecting anything sticky.
2. `.btn` is `white-space: nowrap`, and at `btn-lg` a label like "Build an
   Outsourced Team" is around 250px. Inside a CTA panel at 360px there are
   248px for it. Under 600px the CTA buttons now stack full width and their
   labels wrap.

Measured after both: all fourteen public routes hold `scrollWidth` 360 at a
360px viewport. The horizontal scroll that remains on `/services`,
`/insights` and the two policy pages is inside deliberate `overflow-x: auto`
regions, which is the intended behaviour.

### Outstanding before these forms can take a real enquiry

`supabase db push` has not been run. Until
`20261231090000_create_enquiries_table.sql` is applied the forms answer 503,
which is the intended behaviour for a form that cannot store a lead.

## EPIC 13 â€” CMS and Content Management

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| 079 | Assess and select CMS | **Done** | D4 resolved: existing Supabase Postgres/Auth, with no vendor dependency; see [`ADMIN-PORTAL.md`](./ADMIN-PORTAL.md) |
| 080 | Content schemas | **In Review** | Typed CMS collections and Supabase migration, revision, SEO and import schema; remote migration pending |
| 081 | Content retrieval layer | **In Review** | Published/draft preview retrieval with static fallback, wired into services, industries, work, insights and global content |
| 082 | Publishing workflow | **In Review** | Drafts, revisions, preview tokens, publish, unpublish and scheduling |
| 083 | Global site content management | **In Review** | Navigation, services menu, CTA, footer, contact/social links and default SEO managed through CMS |
| 084 | CMS access control | **In Review** | Supabase session auth, bootstrap admin, RBAC, user invites and audit events; Auth/migration setup pending |

## EPIC 14 â€” SEO and Discoverability

| ID | Task | Status | Evidence |
| --- | --- | --- | --- |
| 085 | Page metadata system | **Done** | CMS fields map to title, description, canonical, OG/Twitter fields and no-index; root defaults include branded images. |
| 086 | Dynamic metadata | **Done** | Services, industries, case studies and insights resolve current CMS content and SEO fields. |
| 087 | Sitemap | **Done** | Public static routes plus published CMS industries, case studies and insights; excludes no-index, unpublished, confidential and removed Kongila content. |
| 088 | robots.txt | **Done** | API and admin paths disallowed; sitemap and canonical host included. |
| 089 | Structured data | **Done** | Organization, WebSite and Service graph, per-service Service markup, BreadcrumbList, and visible article BlogPosting markup. |
| 090 | Social sharing metadata | **Done** | Branded 1200x630 defaults with per-page CMS OG/Twitter fields and page-specific images where available. |
| 091 | Audit internal links and indexing | **Partial** | Removed confidential Kongila from public case study data/list/routes and sitemap. A complete automated broken-link crawl remains a QA gate. |

## EPIC 15 â€” Security, Performance and Accessibility

| ID | Task | Status | Evidence |
| --- | --- | --- | --- |
| 092 | Security headers | **Done** | CSP, HSTS, frame/content/referrer/permissions headers remain; Supabase Auth and Vercel analytics connection origins are allowed explicitly. |
| 093 | Secure environment variables | **Partial** | `.env.example` now contains no real credentials; ignored `.env.local` retains local setup. Rotate prior Resend/Supabase values if the old example was shared or pushed. |
| 094 | API security | **Done** | Shared validation, rate limiting and safe errors; the 64 KiB limit now reads the request stream and measures actual bytes before parsing. |
| 095 | Optimise image delivery | **Done** | Next Image dimensions/sizes and AVIF/WebP negotiation; priority hero assets and default below-fold lazy loading. |
| 096 | Optimise font delivery | **Done** | Self-hosted font files and only used weights, preserving the existing stable font setup. |
| 097 | Optimise JavaScript and rendering | **Partial** | Existing server rendering and scroll optimisations retained; bundle analysis and dependency removal remain pending production measurement. |
| 098 | Conduct accessibility audit | **Partial** | Reduced-motion, keyboard focus, form semantics and labels are in place. Previously measured heading order, contrast and target-size failures still need a route-by-route WCAG 2.2 AA audit. |
| 099 | Reduced-motion support | **Done** | Existing reveal/stat behavior and global motion tokens honor `prefers-reduced-motion`. |
| 100 | Core Web Vitals optimisation | **Partial** | Existing image/font optimisations retained. The prior LCP baseline remains; no new Lighthouse/Web Vitals measurement is recorded here. |
| 101 | Analytics | **Done** | Consent-gated Vercel page views and CTA, service, case study, form start, submission and validation-error events; no form values are sent. |
| 102 | Consent management | **Done** | Consent choices continue to gate analytics and can be reopened from the existing preference link. |

## EPIC 16 â€” QA, Deployment and Post-Launch

| ID | Task | Status |
| --- | --- | --- |
| 103 | Route-by-route QA | Not Started |
| 104 | Responsive QA | Not Started, 3 known defects from TASK-004 |
| 105 | Functional QA | Not Started |
| 106 | Cross-browser testing | Not Started |
| 107 | Security QA | Not Started |
| 108 | Final SEO QA | Not Started |
| 109 | Production build verification | Not Started |
| 110 | Prepare production deployment | Not Started |
| 111 | Deploy website | Not Started |
| 112 | Post-launch smoke testing | Not Started |
| 113 | Post-launch monitoring | Not Started |
| 114 | Technical handover | Not Started |

---

## Completion gates (backlog Â§7)

| Gate | Status |
| --- | --- |
| 1. Technical foundation ready | Audit done. Architecture, conventions, tokens and shared layout outstanding |
| 2. Core website ready | Not started |
| 3. Content and conversion ready | Email notifications done. Everything else outstanding |
| 4. Technical readiness | Security and most SEO done. Accessibility, performance and responsive verification outstanding |
| 5. Production readiness | Not started |

## Sign-off (PRD Â§19.8)

| Role | Approved | Date |
| --- | --- | --- |
| Product / Business Owner | [ ] | |
| Project Manager | [ ] | |
| UI/UX Lead | [ ] | |
| Engineering Lead | [ ] | |
| QA Lead | [ ] | |
| Content / Marketing Owner | [ ] | |
| Business Management | [ ] | |
