# Which spec governs what

Five documents govern this rebuild. They agree on the business. They differ on
routes, and in a few places on data shape. Where they differ, this file is the
tiebreak.

| Document | Governs |
| --- | --- |
| [`PRD.md`](./PRD.md) | Scope, integrations, CMS, testing, acceptance |
| [`CONTENT-BLUEPRINT.md`](./CONTENT-BLUEPRINT.md) | Content, messaging, section copy, content governance |
| [`UIUX-SPEC.md`](./UIUX-SPEC.md) | Visual design, layout, components, interaction, responsive |
| [`TECH-SPEC.md`](./TECH-SPEC.md) | Routes, architecture, data models, form specs, API shape |
| [`BACKLOG.md`](./BACKLOG.md) | The work itself: 16 epics, 114 tasks, dependencies, acceptance criteria, working rules |

**Order of precedence:** the backlog says what to build and in what order. The
tech spec wins on anything technical (routes, data models, endpoints). The
UI/UX spec wins on anything visual. The blueprint wins on copy. The PRD fills
the gaps the others leave.

Backlog §1.4 and §6 also set the working rules for every task: inspect before
modifying, reuse what works, stay inside the task's scope, never mark a task
Done without verifying its acceptance criteria, and raise blockers rather than
working around them silently.

All five agree Taskive Technologies is a software engineering and technology
consulting company, and all five explicitly forbid recruitment or staffing
positioning.

---

## 1. Settled

| | Decision | Notes |
| --- | --- | --- |
| Positioning | Software engineering and technology consulting | All five documents |
| Canonical domain | `taskive.tech` | Confirmed 2026-12-30. In `lib/site.ts` |
| Heading typeface | **Geist** | Confirmed 2026-12-30. Swapped from Space Grotesk and shipped. Body stays Inter, technical labels stay IBM Plex Mono |
| Services | Six, plus dedicated product teams as a seventh offering | Tech spec §1.2 |
| Industries | SaaS & Technology, HR & People Operations, Education & EdTech, Fintech & Payments, Marketplaces & Commerce, Nonprofits & Impact | Tech spec §5.2, UIUX §10.2, blueprint §10.2 all agree |
| Delivery model | Discovery → Architecture → Delivery → Ownership | All five |

**Outstanding on the domain:** the mailbox is `info@taskivetech.tech` and the
Resend sending domain is verified against it. Moving it is an ops task.

---

## 2. Routes: four documents, and what we are using

This is the messiest area. Two routes are live and indexed; the newer specs
want to change both.

The backlog settles this. TASK-052 is "Implement Work overview page" and
TASK-070 names `/start-an-engagement` as the route. That is three documents to
one in favour of the move.

| Page | Live now | Blueprint | UIUX | Tech spec | **Using** |
| --- | --- | --- | --- | --- | --- |
| Portfolio | `/case-studies` | `/case-studies` | `/work` or `/case-studies` | `/work` | **`/work`** |
| Case detail | `/case-studies/[slug]` | `/case-studies/[slug]` | `/work/[slug]` | `/work/[slug]` | **`/work/[slug]`** |
| Project enquiry | `/start-engagement` | `/start-engagement` | `/start-an-engagement` | `/start-an-engagement` | **`/start-an-engagement`** |
| Dedicated teams | — | `/outsourced-product-teams` | `/services/dedicated-product-development-teams` | `/dedicated-product-teams` | **`/dedicated-product-teams`** |
| Team enquiry | — | `/build-an-outsourced-team` | `/build-a-product-team` | `/build-a-product-team` | **`/build-a-product-team`** |
| AI service | — | `/services/ai-intelligent-automation` | same | `/services/ai-automation` | **`/services/ai-automation`** |
| Advisory service | — | `/services/fractional-cto-technical-advisory` | same | `/services/fractional-cto` | **`/services/fractional-cto`** |
| Legal | `/privacy-policy`, `/terms-of-service`, `/cookie-policy` | `/privacy`, `/terms`, `/cookies` | — | `/privacy-policy`, `/terms-of-service`, no cookie route | **keep the live long forms** |

### Why this reverses the earlier call

On 2026-12-30 the recommendation was to keep `/case-studies` and
`/start-engagement` because they were live. The tech spec has shifted the
balance:

- It is the implementation document, so routes are squarely its remit.
- It agrees with the UI/UX spec on both, and the backlog then agreed with both
  again, making it three newer documents to one.
- Phase 3 rebuilds every page anyway, so the change costs one redirect block
  in `next.config.ts` rather than any extra page work.
- The site was only submitted to Search Console this week. There is very little
  accumulated ranking to protect, and a 301 preserves what there is.

**Required: permanent redirects** in `next.config.ts`, kept indefinitely.

```
/case-studies        → /work
/case-studies/:slug  → /work/:slug
/start-engagement    → /start-an-engagement
```

The sitemap, `robots.ts` and every internal link change with them.

### On the dedicated teams page

Three documents, three answers. Using the tech spec's `/dedicated-product-teams`
because it is top-level, which is what the blueprint wanted too, and it is
shorter than the UI/UX spec's version. Two of three favour top-level.

### On the shorter service slugs

`/services/fractional-cto` drops "technical advisory", which is a search term
the blueprint's §8.1 table targets. The tech spec is the routing authority so
we follow it, but if organic search for "technical advisory" matters, say so
and we use the longer slug. This one is reversible at no cost until Phase 3.

### Cookie policy

The tech spec's route table omits it, but §7.4 requires consent management and
the policy page already exists and is linked from the consent banner. Keeping
`/cookie-policy`.

---

## 3. API endpoints change too

| | Current | Tech spec §6.6 |
| --- | --- | --- |
| Project enquiry | `/api/start-engagement` | `/api/enquiries` |
| Team enquiry | `/api/outsourced-team` | `/api/enquiries/product-team` |
| Contact | — | `/api/contact` |

Align these in Phase 4 when the forms are rebuilt, not before. The current
routes work and nothing public links to them directly.

The tech spec also adds requirements the current endpoints do not meet:

- **Enquiry reference numbers**, `ENQ-XXXXXXXX`, generated server-side (§6.6).
  PRD §7.28 wants the same.
- **Structured error responses** with a per-field `errors` object, so the form
  can show field-level messages (§6.6).
- **Duplicate submission protection** (§6.1).
- **Source attribution and submission timestamp** on every enquiry (§6.1).

Already satisfied by the 2026-12-29 hardening: server-side validation, input
sanitisation, rate limiting, spam protection via honeypot, no secrets in the
frontend, no silent discarding of enquiries when an integration fails
(§15 rule 13).

---

## 4. Data models

Tech spec §5.2 gives concrete TypeScript types for Service, Industry,
CaseStudy, Insight and SiteConfig, plus a shared `SEOFields`. **Use these
verbatim** as the basis for `types/content.ts`. They are the most precise
content contract in any of the four documents.

Two reconciliations needed:

**Case study visibility.** The tech spec has `clientVisibility` with three
values (public, anonymized, confidential). The blueprint §9.3 wants five,
adding "public with restrictions" and "in development". The tech spec also has
a separate `projectStage` field, which covers in-development. So: keep
`clientVisibility` at three values and use `projectStage` for the rest. That
satisfies both.

**Ownership.** None of the four models carry an ownership flag, but PRD §7.1
and §19.4 require distinguishing client engagements from Taskive-owned
products. Add `ownershipType` to the CaseStudy model.

---

## 5. Decisions still open

**Industry detail pages.** The tech spec's route table has `/industries` but no
`/industries/[slug]`. UIUX §10.3 says "industry detail pages **or** expandable
sections". The blueprint wants detail pages.

Recommendation: build the six detail pages. The commercial point of industry
content is ranking for industry-plus-service searches, and expandable sections
on one page cannot do that. But it is six more pages of content to write, so
it is a real trade-off.

**Service slug length**, as above in §2.

---

## 6. Architecture notes

**Do not restructure the repo.** Tech spec §3.2 shows a `src/` layout and then
says plainly it is "a logical reference structure, not a requirement to
duplicate folders that already exist." The current root-level `app/` and `lib/`
follow Next.js convention. Leave them.

**Do not change framework.** §3.1: "Do not introduce a new framework or rewrite
the existing application solely for architectural preference. If the current
implementation uses Next.js, retain its routing and rendering conventions."

**Rendering strategy** (§3.3): static or server-rendered for marketing pages,
static generation with revalidation for case studies and insights, server
shell plus interactive components for forms. The current site is already
almost entirely static. The one page that was wholly client-rendered,
`/services`, was converted to a server component on 2026-12-29.

**Component inventory** (§4): the spec names roughly 45 components across
layout, hero, service, portfolio and form groups. Hero variants in particular
are specified separately per page type rather than one generic hero. This is
the Phase 2 build list, alongside the UI/UX spec's §5.

---

## 7. The ten AI prompts in §17

Tech spec §17 lays out ten sequential implementation prompts. Mapping them to
the plan:

| Prompt | Status |
| --- | --- |
| 1. Repository audit and planning | **Done.** `claude/taskivev2-codebase-assessment-2026-12-29.md`, plus the fixes applied the same day |
| 2. Routing and architecture | Phase 3 |
| 3. Reusable component architecture | Phase 2 |
| 4. CMS and content data models | Phase 2 |
| 5. Engagement form | Phase 4 |
| 6. Product team form | Phase 4 |
| 7. Email and CRM integrations | Phase 4 |
| 8. SEO implementation | Partly done 2026-12-29; rest in Phase 5 |
| 9. Performance and accessibility | Phase 5 |
| 10. QA and acceptance | Phase 5 |

Prompt 1 says "wait for approval before implementing major architectural
changes." That is what the open decisions above are.

---

## 8. What the backlog adds

The backlog is the only document that sets out *how* to work, not just what to
build. Three rules from it are worth repeating because they are easy to drop
under time pressure:

- **§1.4 rule 8 and §6 rule 12:** never mark a task Done without verifying its
  acceptance criteria, and report incomplete functionality honestly.
- **§1.4 rule 10:** identify blockers rather than silently working around them.
  That is why `PROGRESS.md` carries a blockers section rather than quietly
  deferring the tasks it affects.
- **§5.4:** do not mark an epic complete because its main page exists. Every
  task in it has to be done or explicitly deferred.

It also leaves one thing out: **there is no task for verifying the published
claims.** The backlog assumes content is approved. It is not, and that blocks
eight tasks across EPIC 05, 09 and 10. `PROGRESS.md` lists which.

---

## 9. What no single document covers

Only in the PRD: the Security & Reliability page (§7.17), discovery booking
(§7.27), admin roles (§8.4), file uploads on forms (§13.5), browser support
(§10.3).

Analytics: three documents, three event lists. PRD §12.2 has fourteen, UIUX §12
has twelve, tech spec §7.3 has ten with concrete event names. **Use the tech
spec's names**, extended with anything the other two add that is missing.

Structured data: tech spec §8.2 adds BlogPosting to the UIUX list. Organization,
WebSite and Service are already implemented. BreadcrumbList and Article remain.

---

## 10. Claims flagged across the specs, still live today

Reinforced by backlog §1.4 rule 6 and tech spec §15 rule 4 ("do not fabricate client names, testimonials
or performance metrics") and §5.2's note on the case study model.

- Four homepage counters: 30+ businesses, 400,000+ users, 10+ years, 85% retention
- EduPlan360: 1,200+ students, 95% visa success rate
- Kemuko early-access growth claims. Tech spec §5.2: "must not be presented as
  a completed or launched product if it remains in pre-launch or early-access"
- The NDA statement, in three places
- Two of three testimonials with no named attributor
- Kongila must stay confidential (§5.2, and §17 prompt 4: confidential projects
  "must never become publicly accessible through accidental slug access or API
  exposure")

| | |
| --- | --- |
| Updated | 2026-12-30 |
| Open | Route confirmation (§2), now backed by the backlog. Industry detail pages (§5). Service slug length (§5) |
