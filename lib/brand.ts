/**
 * Taskive brand tokens, typed.
 *
 * Generated from the brand book, v1.0 (2026-12-30). The CSS custom properties in
 * `app/brand/tokens.css` carry the same values; use those in stylesheets and these
 * in TypeScript (chart colours, canvas, email templates, OG image generation).
 *
 * Never hard-code a value that has a token here. If a value needs to change,
 * change the brand book first, then both files.
 */

export const color = {
  /** Default page surface. Dark is the brand's home. */
  surfaceVoid: "#0a0b0d",
  /** Cards, rows, anything lifted off the page. */
  surfacePanel: "#16181c",
  /** Menus, popovers, the layer above a panel. */
  surfaceRaised: "#1e2127",
  /** Separators and table rules. Decorative, exempt from the 3:1 rule. */
  hairline: "#262a30",
  /** Control edges. 3.35 on void, 3.02 on panel. Fails 3:1 on raised: fill there instead. */
  boundary: "#5e6570",

  textPrimary: "#e8e9e6",
  textSecondary: "#a9aeb5",
  textMuted: "#8a9099",
  /** Below AA by design. Disabled controls only, never the sole carrier of meaning. */
  textDisabled: "#5a6069",
  /** 15.06 against accent. The only colour permitted on an accent fill. */
  textOnAccent: "#0a0b0d",

  /** The brand and the primary action. Never a status. Never on a light surface. */
  accent: "#cbf03a",
  accentPressed: "#b8db34",
  focusRing: "#cbf03a",

  statePositive: "#3fd68b",
  /** Interface states only, never marketing. */
  stateCaution: "#ffc94d",
  stateNegative: "#ff6b6b",
} as const;

/** Print, documents, invoices. The accent measures 1.19 on paper and never appears. */
export const light = {
  paper: "#f4f4f1",
  panel: "#ffffff",
  raised: "#faf9f6",
  ink: "#101216",
  body: "#3a3f48",
  muted: "#6a6f78",
  rule: "#dededa",
  boundary: "#767b84",
  positive: "#0f7a4a",
  caution: "#8a5a00",
  negative: "#b32424",
} as const;

export const font = {
  /** Headings only, down to 21px. Never body copy. */
  display: 'Geist, "Geist Sans", system-ui, sans-serif',
  /** Everything read in sentences. */
  sans: "Inter, system-ui, sans-serif",
  /** Labels, figures, statuses. Never prose, never a heading. */
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
} as const;

export const type = {
  display: { size: 64, lineHeight: 1.02, tracking: -2.5, weight: 700, family: "display" },
  h1:      { size: 48, lineHeight: 1.05, tracking: -1.7, weight: 700, family: "display" },
  h2:      { size: 36, lineHeight: 1.10, tracking: -1.1, weight: 700, family: "display" },
  h3:      { size: 27, lineHeight: 1.20, tracking: -0.6, weight: 600, family: "display" },
  h4:      { size: 21, lineHeight: 1.30, tracking: -0.3, weight: 600, family: "display" },
  lead:    { size: 19, lineHeight: 1.60, tracking: 0,    weight: 400, family: "sans" },
  body:    { size: 16, lineHeight: 1.70, tracking: 0,    weight: 400, family: "sans" },
  small:   { size: 14, lineHeight: 1.60, tracking: 0,    weight: 400, family: "sans" },
  caption: { size: 13, lineHeight: 1.50, tracking: 0,    weight: 400, family: "sans" },
  label:   { size: 11, lineHeight: 1.40, tracking: 0.14, weight: 500, family: "mono" },
  data:    { size: 13, lineHeight: 1.40, tracking: 0,    weight: 400, family: "mono" },
} as const;

/** 4px base. Nothing sits at a value that is not on this scale. */
export const space = {
  1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32, 7: 48, 8: 64, 9: 96, 10: 128,
} as const;

export const radius = { none: 0, sm: 2, md: 4 } as const;

export const grid = { columns: 12, gutter: 24, max: 1280, margin: 80 } as const;

/** The 45 degree cut. Exactly 45 degrees, once per composition. */
export const cut = {
  /** Fixed depth on a full-width section, in px. */
  section: 48,
  /** Share of the short side on a plate. */
  platePercent: 38,
} as const;

export const shadow = {
  sm: "0 1px 2px rgba(0,0,0,.40)",
  md: "0 8px 24px rgba(0,0,0,.45)",
  lg: "0 20px 48px rgba(0,0,0,.55)",
  focus: "0 0 0 3px rgba(203,240,58,.28)",
} as const;

export const container = { max: 1280, text: 760, pad: 24 } as const;

/**
 * The four breakpoints the stylesheet uses. A media query cannot read a CSS
 * custom property, so these numbers exist twice by necessity: here and in the
 * @media rules of public/style.css. They must agree.
 */
export const breakpoint = { sm: 600, md: 860, lg: 1024, xl: 1280 } as const;

export type Breakpoint = keyof typeof breakpoint;

export const motion = {
  fast: 120, base: 200, slow: 320,
  easeOut: "cubic-bezier(0.2, 0, 0, 1)",
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

/** Logo files in /public/brand/logos. Letterforms are outlines: no font needed. */
export const logo = {
  wordmark:      (ink: Ink = "chartreuse") => `/brand/logos/taskive-wordmark-${ink}.svg`,
  wordmarkPlain: (ink: Ink = "bone")       => `/brand/logos/taskive-wordmark-plain-${ink}.svg`,
  icon:          (ink: Ink = "chartreuse") => `/brand/logos/taskive-icon-${ink}.svg`,
  lockup:        (ink: Ink = "chartreuse") => `/brand/logos/taskive-lockup-${ink}.svg`,
  lockupStacked: (ink: Ink = "chartreuse") => `/brand/logos/taskive-lockup-stacked-${ink}.svg`,
} as const;

export type Ink = "chartreuse" | "ink" | "bone";

/** Minimum rendered sizes. Below these the mark stops working. */
export const logoMinimum = {
  icon: 16, wordmark: 88, lockup: 150, lockupStacked: 96,
} as const;

/** Icons in /public/brand/icons. 24 grid, 1.5 stroke, square caps, 45 degrees only. */
export const icons = [
  "arrow-right", "arrow-up-right", "check", "close", "plus", "chevron-right",
  "chevron-down", "document", "layers", "grid", "mail", "download", "external",
  "menu", "alert", "code",
] as const;

export type IconName = (typeof icons)[number];

export const iconPath = (name: IconName) => `/brand/icons/${name}.svg`;

export const brand = {
  shadow,
  container,
  breakpoint,
  color, light, font, type, space, radius, grid, cut, motion,
  logo, logoMinimum, icons, iconPath,
} as const;

export default brand;
