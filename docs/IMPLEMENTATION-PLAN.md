# Taskive website: context for the rebuild

Supporting document. The work itself is assigned from
[`BACKLOG.md`](./BACKLOG.md), and status lives in
[`PROGRESS.md`](./PROGRESS.md). Precedence between the five specs is in
[`SPEC-MAP.md`](./SPEC-MAP.md).

This file holds what the backlog assumes but does not state: what is wrong
with the site today, what the recent work already delivers, and the decisions
that block specific tasks.

> **Updated 2026-12-30.** The phase numbering this document used has been
> retired in favour of the backlog's TASK IDs. Two competing numbering systems
> on one project is the sort of thing that causes the problems this document
> exists to catch.

---

## 1. Read this before anything else

### 1.1 The PRD is roughly 4x the current site

| | Now | PRD requires |
| --- | ---: | ---: |
| Marketing pages | 5 | 23 plus two dynamic templates |
| Service pages | 1 combined | 1 overview plus 5 detail pages (§7.2 to §7.7) |
| Industry pages | 0 | 1 overview plus 5 detail pages (§7.8 to §7.13) |
| Enquiry forms | 2 single-step | 3 multi-step, one with 7 steps and one with 9 (§7.24 to §7.26) |
| Content source | TypeScript files | CMS-managed across 12 entities (§8, §9) |
| Integrations | Supabase, Resend | plus CRM, calendar booking, file storage, GA4 (§13) |
| Blog | none | Insights index plus article template (§7.20, §7.21) |

The MUST HAVE list alone (§20) is 23 items. This is a programme of work, not a
sprint. The phasing in section 5 below is built so that each phase ships
something usable rather than leaving a half-built site live.

### 1.2 Four things in the PRD contradict what is live right now

These are not nitpicks. Three of them are things the PRD itself explicitly
forbids, and they are on the site today.

---

**Conflict A. The homepage statistics almost certainly breach §3.5 and §7.1 Section 2.**

The homepage currently animates four counters:

- 30+ businesses served
- 400,000+ users served through platforms we've built
- 10+ years building software
- 85% client retention / repeat engagements

§3.5 says every quantitative claim must have supporting evidence, and lists
"years of experience", "number of businesses served", "number of users
supported" and "client retention percentages" by name as claims requiring
verification. §7.1 Section 2 adds that team experience must not be
misrepresented as company operating history, and §19.1 makes "no placeholder
statistics remain" a homepage acceptance condition.

**Action required:** for each of the four, either produce the evidence and
record where it came from, or change the claim, or remove the counter. This is
a business decision, not an engineering one, and it should be made before any
redesign work starts, because the homepage hero and trust strip are built
around these numbers. Note also that "10+ years building software" reads as
company operating history. If that figure is collective team experience, §7.1
Section 2 requires it to be labelled as such.

---

**Conflict B. The portfolio does not classify ownership, and §7.1 Section 5 requires it.**

§7.1 Section 5 says the system "must distinguish client engagements from
Taskive-owned ventures and ongoing development projects." §7.14 Section 5 and
§7.15 Section 2 repeat the requirement, and §19.4 makes it an acceptance
condition.

The five current entries (Skeduley, Opsly HR, EduPlan360, Kemuko, Kongila) are
presented uniformly as engagements. At least some of these appear to be
Taskive-owned or self-initiated products rather than external client work. The
PRD is unambiguous that these have to be labelled differently, and the risk
register (§22) names "unclear project ownership" as causing "misleading client
representation".

**Action required:** classify every portfolio item as one of: external client
engagement, Taskive-owned product, joint venture, or in development. Then add
`ownershipType` to the case study schema and surface it on the card and the
detail page. Until that is done, do not add new case studies.

---

**Conflict C. The testimonials do not meet §7.1 Section 9.**

The PRD requires testimonials to be "genuine and attributable", with name,
position, organisation and relevant project where permission exists.

Of the three on the homepage, one is attributed to a named person with a role
("Daniel, Co-founder, Skeduley") and two are attributed to organisations only
("Kemuko Team", "Opsly HR"). §15.1 requires testimonials to be verified with
management before publication.

**Action required:** get written permission and a named attributor for each, or
pull the ones you cannot attribute. An unattributed quote is worth less than no
quote on an enterprise-facing site.

---

**Conflict D. The PRD wants GA4. The site just shipped Vercel Analytics.**

§12.1 requires Google Analytics 4, Search Console, and tag management where
required. §12.2 lists fourteen events to track.

On 2026-12-29 the site shipped Vercel Web Analytics behind a consent banner,
and the cookie policy was rewritten to describe exactly that. Vercel Web
Analytics is cookieless and aggregated. It cannot do custom event tracking of
the kind §12.2 describes, and it cannot do the attribution in §12.3.

**Recommendation:** go to GA4. The PRD's reporting requirements in §12.4
(enquiries by service, by country, by engagement model, conversion by
acquisition source) are not achievable without it. Keep the consent banner,
wire GA4 behind the same gate, and update the cookie policy table again. The
banner architecture already supports this: the gate is in
`app/components/ConsentBanner.tsx` and swapping the component inside it is a
small change.

**Also note:** the CSP in `next.config.ts` currently allows only Vercel
Analytics. Adding GA4 means adding `googletagmanager.com` and
`google-analytics.com` to `script-src` and `connect-src`.

---

### 1.3 Two smaller mismatches

**Routes.** The PRD specifies `/our-work` and `/start-an-engagement` (§11.2).
The live site uses `/case-studies` and `/start-engagement`. Both are in the
sitemap and will be indexed shortly.

Either keep the current routes and amend the PRD, or adopt the PRD routes and
add permanent redirects. §22 flags "poor SEO migration" as a risk with
"redirect and indexation plan" as the mitigation. If you move them, add 301s in
`next.config.ts` and keep them indefinitely.

Recommendation: keep `/case-studies`, which is the clearer term for buyers and
is already live. Move `/start-engagement` to `/start-an-engagement` only if you
are also rebuilding that page anyway, which Phase 4 does.

**Domain and email.** §6.5 says the footer "must not contain inconsistent
domain names". §11.3 requires one approved domain across canonical URLs,
internal links, email references and the sitemap.

The site is `taskive.tech`. The contact address is `info@taskivetech.tech`. That
is an inconsistency the PRD explicitly prohibits. It was left in place because
the Resend sending domain is verified against `taskivetech.tech` and changing it
breaks email delivery.

**Action required:** decide the canonical domain, move the mailbox to match,
reverify the sending domain in Resend, then update `lib/site.ts`.

---

## 2. What the recent fix pass already delivers

Roughly 20% of the PRD's non-functional requirements are already met. Do not
rebuild these.

| PRD requirement | Status | Where |
| --- | --- | --- |
| §10.5 server-side validation, input sanitisation | Done | `lib/forms.ts` |
| §10.5 rate limiting, spam protection | Partial. Honeypot plus per-instance throttle. §13.4 may want more | `lib/rate-limit.ts` |
| §10.5 appropriate security headers | Done | `next.config.ts` |
| §10.5 secrets not exposed in frontend | Done | `lib/env.ts`, all server-side |
| §10.6 no silent form failures | Done | Both API routes fail loudly |
| §10.6 reliable enquiry submission | Done | DB failure no longer blocks notification |
| §10.4 semantic HTML, focus states, keyboard nav, reduced motion | Partial | Skip link, single `main`, dialog semantics, focus trap, `RevealOnScroll` |
| §11.1 unique titles and meta descriptions | Done for current pages | Per-page `metadata` exports |
| §11.1 canonical URLs | Done | `alternates.canonical` on every page |
| §11.1 XML sitemap, robots.txt | Done | `app/sitemap.ts`, `app/robots.ts` |
| §11.1 Open Graph and social metadata | Done | `app/opengraph-image.png`, root layout |
| §11.1 structured data | Partial. Organization, WebSite, Service. Still needs BreadcrumbList and Article | `app/components/StructuredData.tsx` |
| §10.1 font optimisation | Done. Self-hosted, no third-party request | `@fontsource` in root layout |
| §10.1 avoid layout shift | Partial. `next/image` with dimensions everywhere | |
| §16 privacy, terms, cookie pages | Done, pending legal review | `app/privacy-policy`, etc. |
| §16 third-party processors disclosed | Done | Processor table in the privacy policy |
| §16 consent mechanism | Done | `app/components/ConsentBanner.tsx` |
| §10.7 clear project structure, env separation | Done | `lib/`, `.env.example`, README |

Still outstanding from the non-functional set: §11.1 breadcrumbs (partial, only
on some pages), §10.1 Core Web Vitals measurement, §10.3 browser testing,
§10.4 full WCAG 2.2 AA audit, §10.6 monitoring and rollback, §10.5 secure file
uploads (nothing uploads yet).

---

## 3. Decisions to make before Phase 2

§23 lists eighteen decisions. These are the ones that actually block code, with
a recommendation for each. Everything else in §23 is content approval and can
run in parallel.

| # | Decision | Blocks | Recommendation |
| --- | --- | --- | --- |
| D1 | Canonical domain, and move the mailbox to match | Everything. §11.3 | `taskive.tech`, move the mailbox, reverify Resend |
| D2 | Verify or remove the four homepage statistics | Homepage, §19.1 | Decide per statistic. Remove rather than soften |
| D3 | Ownership classification per portfolio item | Case study schema, §19.4 | Four values: client, owned, joint, in development |
| D4 | CMS platform | Phases 3 onward, §8 | Sanity or Payload. See 3.1 below |
| D5 | CRM | Phase 4, §13.1 | See 3.2 below |
| D6 | GA4 versus keeping Vercel Analytics | Phase 5, §12 | GA4, behind the existing consent gate |
| D7 | Calendar booking tool | Phase 4, §13.3, §7.27 | Cal.com or Calendly. SHOULD HAVE, can slip |
| D8 | Budget ranges on the enquiry forms | Phase 4, §7.24 Step 6 | Management sign-off needed. Current ranges are USD 15k to 400k+ |
| D9 | Which engineering roles can genuinely be supplied | §7.6 Section 3 | §22 flags this: do not publish roles you cannot staff |
| D10 | Route changes, `/our-work` and `/start-an-engagement` | Phase 3, §11.2 | Keep `/case-studies`. Move the engagement route only during its rebuild |
| D11 | Security claims that can be substantiated | Phase 4, §7.17 | §7.17 forbids unsupported ISO, SOC or PCI DSS claims |
| D12 | Who approves content before publication | All content, §15.1 | Name one person. §22 flags unclear ownership as a delay risk |

### 3.1 On the CMS decision (D4)

§8 and §17.4 require that routine content updates do not need a developer. That
rules out the current approach of TypeScript data files, which is how
`lib/case-studies.ts` works today.

Three realistic options:

- **Sanity.** Hosted, strong editing experience, good Next.js support, free tier
  covers this volume. Fastest to a working editor. Content lives off your
  infrastructure.
- **Payload.** Self-hosted, runs alongside Next.js, uses your existing Postgres
  through Supabase. More setup, no extra vendor, content stays with you.
- **Keep files, add a thin admin.** Cheapest now, but it fails §17.4 and §8.4
  (four admin roles) and you will rebuild it later.

Decision (2027-01-01): use the existing Supabase Postgres and Auth stack for a
Taskive-owned CMS and admin portal. This adds no CMS vendor, separate hosting
bill or new external service. Admin records are persisted in typed collections
with draft/published snapshots, revisions, role checks and preview/publishing
actions; marketing pages keep safe static fallbacks if the database is
unavailable. This is not a filesystem-only editor. Supabase plan cost and
capacity remain those of the existing project and should be checked against
its current plan before deployment.

### 3.2 On the CRM decision (D5)

§9.3 lists eleven enquiry statuses and §12.4 wants reporting by service,
country and engagement model. §13.1 requires field mapping, source attribution,
duplicate handling and graceful failure.

Note the useful escape hatch in §9.2: "The website itself does not need to
provide a complete sales CRM in the first release. It must, however, store and
transmit enquiry information reliably."

So the Supabase tables already in place satisfy the storage half. Phase 4 adds
the transmit half. Pick the CRM on how the sales side actually works, not on
what integrates most easily. HubSpot's free tier covers this volume and has a
usable API.

---

## 4. Architectural notes that apply across phases

**Keep `lib/site.ts` as the single source of truth.** Domain, offices, contact
details and the response promise all live there. The PRD's domain consistency
requirement (§11.3) is enforceable precisely because there is one file to
change.

**Content types before pages.** The PRD defines twelve entities (§9.1). Model
all of them in the CMS before building the pages that render them, or you will
rebuild templates. The case study schema in §7.15 is the most detailed spec in
the document and should be implemented exactly as written.

**One reusable page template per PRD page type.** §7.9 to §7.13 are five
industry pages with an identical ten-section structure. §7.3 to §7.7 are five
service pages with near-identical structure. Build each as one template driven
by CMS content, not five hand-built pages. §14.5 and §10.7 both require this.

**Forms are the conversion path. Build them last and test them hardest.**
§18.2 lists ten form test cases including CRM failure and email delivery
failure. §10.6 requires no silent form failures. The current two routes already
handle most of this, so extend that pattern rather than starting fresh.

**Do not let the section count drive the design.** §14.6 explicitly warns
against "repeated identical card layouts throughout the site" and "repetitive
section structures". A service page with nine stacked card grids satisfies the
PRD's content list and fails its design principles. Vary the layouts.

---

## 5. How this maps to the backlog

The backlog's dependency map (§4) is the build order:

```
EPIC 01 Audit → 02 Foundation → 03 Design system → 04 Layout
                                    ↓
                        05 Homepage  +  13 CMS
                                    ↓
                              06 Services
                                    ↓
                   07 Teams | 08 Industries | 09 Work
                                    ↓
              10 About → 11 Insights → 12 Forms → 14 SEO
                                    ↓
                    15 Security/Perf → 16 QA and launch
```

Backlog §4 adds a sensible caveat: this is a logical dependency map, not a rule
that every page waits for the whole CMS. Page templates and content schemas can
proceed in parallel once the interfaces are agreed.

Two notes where the backlog's order and commercial value diverge:

- **EPIC 14 sits late**, but analytics (TASK-101) is worth pulling forward.
  Until events are firing you cannot tell which page produces an enquiry, which
  means every later prioritisation call is guesswork.
- **Content verification is not in the backlog at all.** It assumes approved
  content. The claims listed in `PROGRESS.md` block eight tasks across EPIC 05,
  09 and 10, and none of them are engineering work. Start them now so they are
  not the thing holding up launch.

## 6. Open questions for the spec authors

Worth resolving before Phase 2, because each one changes what gets built.

1. §7.1 Section 2 asks for client logos. Do you have written permission from
   each client whose logo would appear? §15.1 requires it.
2. §7.6 Section 3 lists nine engineering roles. §22 says to verify role
   availability before publication. Which of the nine can be staffed today?
3. §12.4 wants reporting on proposal progression and won/lost opportunities.
   That is CRM reporting, not website reporting. Is the website expected to
   surface it, or just feed it?
4. §7.27 says discovery booking must "show genuine available times". Whose
   calendar, and who takes the call?
5. §10.1 targets should be measured with real-user data. That needs a RUM
   provider, which is not in the §13 integrations list. Add one, or measure
   with lab data and say so.
6. §20 puts CMS functionality in MUST HAVE for Release 1. With the full page
   count also in MUST HAVE, that is a large first release. Is there appetite to
   split the launch?

---

## 7. Change log

| Date | Change |
| --- | --- |
| 2026-12-29 | Plan created against PRD v1.0 and the codebase as of the same date |
| 2026-12-30 | Master backlog received, 16 epics and 114 tasks. Phase numbering retired in its favour; `PROGRESS.md` rebuilt as a backlog tracker. EPIC 01 largely satisfied by the 2026-12-29 audit |
| 2026-12-30 | Technical implementation spec received. Routes re-settled in its favour, with redirects from the two live paths. Data models adopted from its §5.2. Heading typeface set to Geist and shipped |
| 2026-12-30 | UI/UX spec received and adopted as the basis for the rebuild. Phases reordered to its §15 priorities. Routes settled in `SPEC-MAP.md`. Domain confirmed as `taskive.tech`; D1 closed |
| 2026-12-30 | Wrong blueprint received and withdrawn. Correct content blueprint v1.0 received. Service taxonomy moved to six, industries to the blueprint's six, routes confirmed against what is live. D0 and D10 closed. Canonical domain reopened |
