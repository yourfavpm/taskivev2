# Taskive brand assets

Production SVG, wired in from the Taskive brand book v1.0. The letterforms are
**outlines**, so nothing here depends on Geist being installed or loaded.

    logos/   15 files — wordmark, plain wordmark, icon, lockup, stacked lockup,
             each in chartreuse, ink and bone
    icons/   16 files — 24 grid, 1.5 stroke, square caps, 45 degrees only

Reference them from code through `lib/brand.ts` rather than by string:

    import brand from "@/lib/brand";
    brand.logo.wordmark();          // /brand/logos/taskive-wordmark-chartreuse.svg
    brand.logo.icon("ink");         // /brand/logos/taskive-icon-ink.svg
    brand.iconPath("arrow-right");  // /brand/icons/arrow-right.svg

## Inks

- `chartreuse` `#cbf03a` — dark surfaces only. It measures 1.19 on paper.
- `ink` `#101216` — light surfaces, print, documents, invoices.
- `bone` `#e8e9e6` — one-colour reversed work, and the wordmark inside a lockup.

## Minimum sizes

icon 16px · wordmark 88px wide · horizontal lockup 150px · stacked lockup 96px

## The one rule

The cut appears once in any piece. The wordmark alone is the primary logo. The icon
is only for square spaces where the name is already present. Where both appear
together, use a lockup, in which the wordmark runs plain.

## Icons in code

The files carry `stroke="#101216"`. Inline the SVG and set
`stroke="currentColor"` so each icon takes the text colour around it. There is
deliberately no second colour variant of every file.
