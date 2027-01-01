# TASK-002 — Visual implementation audit

**Epic:** 01 Project Audit and Technical Discovery
**Status:** Done
**Date:** 2026-12-30
**Compared against:** [`UIUX-SPEC.md`](../UIUX-SPEC.md)

Every existing page reviewed and measured in a browser at 1440x900 and
360x780, against the UI/UX specification's §2 design direction.

## Pages reviewed

All eight that exist: `/`, `/services`, `/case-studies`,
`/case-studies/[slug]` (sampled on skeduley), `/start-engagement`,
`/privacy-policy`, `/terms-of-service`, `/cookie-policy`. Plus the 404 state.

The spec defines 20 pages. Twelve do not exist yet, so this audit covers the
overlap only.

---

## 1. What already conforms

Measured values against UIUX §2.4 and §2.5. More passes than expected.

| Spec requirement | Target | Measured | Verdict |
| --- | --- | --- | --- |
| Max content width (§2.5) | 1200 to 1320px | 1220px | ✅ |
| Hero heading (§2.4) | 60 to 76px | 64px on `/` | ✅ |
| Page heading (§2.4) | 48 to 64px | 50 to 58px across interior pages | ✅ |
| Section heading (§2.4) | 40 to 52px | 40 to 52px | ✅ |
| Body standard (§2.4) | 16 to 18px | 18px main pages, 16px policy pages | ✅ |
| Eyebrow label (§2.4) | 11 to 13px | 12px | ✅ |
| Responsive typography with `clamp()` (§2.4) | required | already used throughout | ✅ |
| Primary background (§2.2) | warm white | `#FAFAF7` against a suggested `#FAFAF8` | ✅ |
| Primary text (§2.2) | deep charcoal or ink | `#101216` against a suggested `#171A1C` | ✅ |
| No gradient-dominated design (§2.1) | avoid | no gradient backgrounds in use | ✅ |
| Reduced motion (§6.2) | respect preference | `RevealOnScroll` honours it | ✅ |
| CLS from imagery (§11) | minimise | 0.000 to 0.028, all passing | ✅ |

The brand palette and type scale essentially already satisfy the spec. That
removes a chunk of expected TASK-008 and TASK-009 work.

---

## 2. Gaps against the spec

### 2.1 Horizontal page padding is under spec

UIUX §2.5 asks for 48 to 72px desktop horizontal padding. Measured: **32px** at
a 1440px viewport, on every page. The page reads tighter to the viewport edge
than the spec intends.

Tablet and mobile targets (32px and 20 to 24px) are met.

→ TASK-010

### 2.2 Section spacing is inconsistent and below spec

UIUX §2.5 asks for 88 to 120px desktop section spacing. Measured padding-top
values on a single page range across **0, 20, 24, 40, 48, 52, 56, 84 and 88px**.

Two problems. The values are not drawn from a scale, and the largest of them
(84 and 88) sits at or below the bottom of the spec's range rather than within
it. The spec's phrase is "spacious but not wasteful"; the current rhythm is
neither consistent nor spacious.

→ TASK-008 (define the scale), TASK-010 (apply it)

### 2.3 Supporting text is far below the minimum

UIUX §2.4 sets supporting text at 14 to 15px. The homepage stat labels render
at **10px**. That is 4px under the floor and is almost certainly contributing
to the `color-contrast` failure Lighthouse reports on that page, since small
text needs a higher contrast ratio to pass.

→ TASK-009

### 2.4 Repeated identical cards, which the spec warns about three times

UIUX §2.1 ("a website made entirely of identical cards"), §4 Section 4 ("do not
force every service into the same card size") and §5.2 ("do not use the same
card component for every service appearance") all raise this independently.

Counted instances of a single repeated card class per page:

| Page | Repeated classes |
| --- | --- |
| `/` | `ui-card` ×12, `industry-card` ×6, `industry-item` ×4, `why-card` ×3 |
| `/services` | `service-detail-list-items` ×6, `checkbox-item` ×6 |
| `/start-engagement` | `faq-item` ×4, `side-card` ×3 |

Twelve instances of one card class on the homepage is the clearest example. The
spec's prescription is an editorial grid: "one large feature panel, two medium
panels, three smaller or horizontally arranged content blocks."

→ TASK-017 (card variants), TASK-029 through TASK-035 (homepage sections)

### 2.5 No dark sections at all

UIUX §2.2 and §2.3 ask for dark sections used *selectively*, to create contrast
and visual rhythm, while warning against making every section dark.

Measured: **zero** `<section>` elements on any page have a dark background. The
only dark areas on the whole site are the footer and one block inside
`/services`. The site is under-using contrast rather than over-using it, which
is the opposite of the failure mode the spec guards against.

→ TASK-008 (surface tokens), page tasks in EPIC 05 and 06

### 2.6 Hero layout does not match the specified composition

UIUX PAGE 1 Section 1 specifies a two-column desktop hero: copy left, a
technical visual right, with the visual occupying meaningful space. The current
homepage hero is single-column text with no visual.

The spec is specific about what the visual should be: a product architecture
visual, a system diagram, a layered representation of connected components, or
a composition of real product interfaces. Explicitly not stock photography.

This is blocked on assets. UIUX §9.1 lists product screenshots for Skeduley,
Opsly HR and EduPlan360 as required, and none exist in the repo.

→ TASK-027, blocked on §9.1 assets

### 2.7 Missing section-level structure on the homepage

The spec's homepage has ten sections. The current homepage has ten `<section>`
elements but the content does not map. Missing entirely: the engagement models
comparison (spec Section 5), which is one of the two commercial routes and has
no presence on the homepage at all.

→ TASK-031

### 2.8 Heading hierarchy is chosen by size, not structure

Measured heading sequences skip levels on every page: h2→h4 and h2→h5 on the
homepage, h1→h3 on `/services`, `/case-studies/skeduley` and all three policy
pages.

This is a visual problem as much as an accessibility one. It means heading
levels are being picked for how big they look rather than what they mean, which
is exactly what a design system is supposed to decouple.

→ TASK-009, TASK-098

### 2.9 Responsive defects

Three pages overflow horizontally at 360px: `/cookie-policy` to 562px,
`/privacy-policy` to 445px, `/services` to 379px. Cause and detail in
[`TASK-004-baseline.md`](./TASK-004-baseline.md).

UIUX §7 calls mobile "a first-class experience" and lists "no horizontal
overflow" as a requirement.

→ TASK-010, TASK-104

---

## 3. Reusable design elements worth keeping

Not everything needs rebuilding. These already work and map onto planned
components:

| Existing | Maps to | Note |
| --- | --- | --- |
| `.wrap` container | TASK-012 PageContainer | Width is right, padding needs raising |
| `.eyebrow` with dot | TASK-013 SectionHeader | Size conforms; a distinctive detail worth keeping |
| `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-lg`, `.btn-block` | TASK-014 Button | Variant structure exists; needs focus, disabled and loading states |
| `.cs-toc` sticky table of contents | TASK-019 Breadcrumb area, case study template | Works well on case studies |
| `.reveal` / `.in` scroll reveal | Motion §6.1 | Already pathname-aware and reduced-motion aware |
| Colour tokens in `:root` | TASK-008 | Keep; add state colours |
| `SiteHeader` mobile dialog | TASK-024 | Focus trap, scroll lock, Escape and `inert` already correct |
| `lib/site.ts` | TASK-083 | Interim SiteConfig, already centralised |

---

## 4. Required redesign areas, in priority order

1. **Homepage** — hero composition, engagement models section, card variety. The most spec divergence of any page.
2. **Spacing and typography scale** — affects every page, and blocks the component library.
3. **Card system** — four distinct layouts rather than one repeated component.
4. **Services page** — needs the in-page navigation and guided discovery from UIUX PAGE 2, neither of which exists.
5. **Policy pages** — table handling at mobile widths.
6. **Dark section treatment** — introduce selectively for rhythm.

---

## Acceptance criteria

| Criterion | Met | Evidence |
| --- | --- | --- |
| Every existing page has been reviewed | ✅ | All eight routes plus the 404 state, measured at two viewports |
| Visual gaps are documented | ✅ | Section 2, nine gaps, each measured and mapped to a task |
| Reusable design elements are identified | ✅ | Section 3, eight elements worth keeping |
| Required redesign areas are listed | ✅ | Section 4, ordered |
| Identify inconsistent spacing and typography | ✅ | §2.1, §2.2, §2.3 |
| Identify mobile responsiveness issues | ✅ | §2.9 |
| Identify redundant or repetitive layouts | ✅ | §2.4, with counts |
| Compare with the approved UI/UX document | ✅ | Throughout, by spec section reference |
