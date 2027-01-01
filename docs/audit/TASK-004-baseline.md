# TASK-004 — Implementation baseline

**Epic:** 01 Project Audit and Technical Discovery
**Status:** Done
**Date:** 2026-12-30

Baseline of the site as it stands before any backlog work begins. Every number
here was measured, not estimated.

## Method

Production build (`next build`), served with `next start`, measured with
Lighthouse 13 against Chrome 161 headless. Mobile runs use Lighthouse's default
mobile emulation and throttling; desktop runs use 1350x940 with light
throttling. Console and network capture via Puppeteer at 1440x900, overflow
checks at 360x780.

Scripts kept at `scripts/baseline.mjs` in the repo for re-running.

**Caveat on fidelity.** This is a local production build on a fast machine, not
the deployed site. Lab figures, not real-user data. PRD §10.1 asks for
real-user measurement, which needs a RUM provider and a live deployment. Treat
these as a floor for comparison, not as the published Core Web Vitals.

## Build status

| | |
| --- | --- |
| Framework | Next.js 16.1.1, React 19.2.3, TypeScript strict |
| Production build | Succeeds, no errors or warnings |
| Routes generated | 24 |
| Lint | `eslint .` clean, zero errors, zero warnings |
| Tests | None exist. Nothing to run |
| Deployment status | Not captured. No deployment access from here |

## Lighthouse scores

| Page | Form | Perf | A11y | Best practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| `/` | mobile | 83 | 94 | 100 | 100 |
| `/` | desktop | 100 | 86 | 100 | 100 |
| `/services` | mobile | 85 | 94 | 100 | 100 |
| `/services` | desktop | 99 | 94 | 100 | 100 |
| `/case-studies` | mobile | 87 | 98 | 100 | 100 |
| `/case-studies` | desktop | 99 | 98 | 100 | 100 |
| `/case-studies/skeduley` | mobile | 84 | 95 | 100 | 100 |
| `/case-studies/skeduley` | desktop | 100 | 95 | 100 | 100 |
| `/start-engagement` | mobile | 85 | 98 | 100 | 100 |
| `/start-engagement` | desktop | 99 | 98 | 100 | 100 |

SEO is 100 across the board, which reflects the metadata, canonical, sitemap
and robots work completed on 2026-12-29. Best practices is 100 everywhere.

## Core Web Vitals against the PRD §10.1 targets

| Page | Form | LCP (≤2500ms) | CLS (≤0.1) | TBT |
| --- | --- | ---: | ---: | ---: |
| `/` | mobile | **942** ✅ | 0.028 ✅ | 708ms |
| `/` | desktop | 299 ✅ | 0.004 ✅ | 18ms |
| `/services` | mobile | **3994** ❌ | 0.000 ✅ | 161ms |
| `/services` | desktop | 894 ✅ | 0.004 ✅ | 0ms |
| `/case-studies` | mobile | **3810** ❌ | 0.025 ✅ | 164ms |
| `/case-studies` | desktop | 844 ✅ | 0.000 ✅ | 10ms |
| `/case-studies/skeduley` | mobile | **3573** ❌ | 0.000 ✅ | 306ms |
| `/case-studies/skeduley` | desktop | 801 ✅ | 0.000 ✅ | 3ms |
| `/start-engagement` | mobile | **4091** ❌ | 0.013 ✅ | 138ms |
| `/start-engagement` | desktop | 870 ✅ | 0.000 ✅ | 0ms |

**CLS passes everywhere**, comfortably. The `next/image` conversion with
explicit dimensions, done 2026-12-29, is why.

**Mobile LCP fails on four of five pages**, at roughly 3.5 to 4.1 seconds
against a 2.5 second target. The homepage is the exception at 942ms. Desktop
passes everywhere. This is the single biggest technical gap in the baseline and
it belongs to TASK-100.

The homepage's mobile TBT of 708ms is the worst interactivity figure on the
site and is the likely INP risk. Its page weight, 661 KB, is also the heaviest.

## Console and network

Clean. Zero console errors, warnings, page errors or failed requests across all
eight real routes. The only entry anywhere is `/no-such-page` logging its own
404, which is correct behaviour.

> **Correction worth recording.** An earlier run of this baseline reported HTTP
> 400 from the `next/image` optimizer on every logo, on every page. That was an
> artifact of the measuring setup: the container copy was missing
> `public/img/*.png`, and a stale `next start` process was still bound to the
> test port, so later runs kept hitting the old build. With the real images
> present and a verified-clean server, the optimizer returns 200. There is no
> image optimizer defect. Noted here because it nearly went into the audit as a
> real finding.

## Responsive defects found

Measured at a 360px viewport. Three pages overflow horizontally.

| Page | Document width | Over by | Cause |
| --- | ---: | ---: | --- |
| `/cookie-policy` | 562px | 202px | `.cookie-table` has four columns and a min-content width far beyond the viewport. It sits directly in `.cs-body`, a grid child with no `min-width: 0`, so the track is forced open |
| `/privacy-policy` | 445px | 85px | Same cause, the processor table added 2026-12-30 |
| `/services` | 379px | 19px | `.outsourced-copy` inside `.outsourced-grid`, same missing `min-width: 0` on a grid child |

All three are the same underlying issue: CSS Grid tracks default to a
`min-content` floor, so any wide child blows the track open regardless of the
single-column media query. The fix is `min-width: 0` on grid children plus a
scroll container for the tables.

**Not fixed here.** TASK-004 is an audit task and backlog §1.4 rule 1 says not
to implement outside the assigned item. These belong to TASK-010 (responsive
layout utilities) and TASK-104 (responsive QA), and are logged against both.

## Accessibility failures

| Audit | Pages affected |
| --- | --- |
| `heading-order` | `/`, `/services`, `/case-studies`, `/case-studies/skeduley`, `/start-engagement` |
| `color-contrast` | `/`, `/case-studies/skeduley` |
| `link-name` | `/` (desktop) |
| `select-name` | `/services` |
| `target-size` | `/` (desktop) |

`heading-order` is the widespread one. Measured heading sequences skip levels on
every page: h2 to h4 and h2 to h5 on the homepage, h1 to h3 on `/services`,
`/case-studies/skeduley`, and all three policy pages. Headings are being chosen
for size rather than structure.

`select-name` on `/services` points at the outsourced team form's select
elements. These belong to TASK-098, with the form ones also relevant to
TASK-020.

## Page weight

| Page | Total |
| --- | ---: |
| `/` | 661 KB |
| `/services` | 470 KB |
| `/start-engagement` | 492 KB |
| `/case-studies` | 446 KB |
| `/case-studies/skeduley` | 438 KB |

Separately, `public/img/` still carries roughly 15.5 MB of images that nothing
references. They do not affect these page weights but they do deploy. TASK-095.

## Known issues carried into the backlog

| Issue | Task |
| --- | --- |
| Mobile LCP 3.5 to 4.1s on four pages | TASK-100 |
| Homepage mobile TBT 708ms | TASK-100 |
| Horizontal overflow on three pages at 360px | TASK-010, TASK-104 |
| Heading order skips on every page | TASK-098 |
| Colour contrast failures | TASK-098 |
| `select-name`, `link-name`, `target-size` | TASK-098 |
| 15.5 MB of unreferenced images | TASK-095 |
| Tailwind installed but never imported | TASK-097 |
| No tests, no CI, no error monitoring | TASK-113 |
| No RUM, so §10.1 cannot be satisfied with lab data alone | TASK-100 |

## Acceptance criteria

| Criterion | Met | Evidence |
| --- | --- | --- |
| Baseline technical report exists | ✅ | This document |
| Existing issues are documented | ✅ | Known issues table, mapped to backlog tasks |
| Development team understands the current state before rebuilding | ✅ | Scores, vitals, defects and build status all recorded with method stated |
| Record current build status | ✅ | Build succeeds, 24 routes, lint clean |
| Record existing deployment status | ⚠️ | Not captured. No deployment access from this environment |
| Run available tests | ✅ | None exist; recorded as a gap |
| Run baseline Lighthouse checks | ✅ | 10 runs, 5 pages, both form factors |
| Record major console errors | ✅ | None found |
| Record current performance issues | ✅ | Mobile LCP and TBT |

One criterion is partially met: deployment status needs someone with access to
the hosting account.
