/**
 * Navigation, in one place. TASK-022 to TASK-025.
 *
 * The UI spec (UIUX 3.1 and 3.3) describes the full navigation: six primary
 * items, a seven-service mega menu and a four-column footer. Most of those
 * destinations are pages that EPIC 06 to EPIC 11 have not built yet.
 *
 * Every entry carries a `live` flag saying whether its page exists yet.
 *
 * While the site is being built, the navigation shows the whole specified
 * structure, so what you see is the finished shape rather than a stub that
 * grows silently. An entry whose page does not exist yet renders as plain
 * text with a "Soon" marker: visible, readable, and not a link. That keeps
 * CONVENTIONS rule 7, which forbids a control that looks interactive and is
 * not. Nothing here is ever a dead link.
 *
 * When a page lands: set `live: true`, and if the entry has a `plannedHref`,
 * move it into `href`. The marker disappears and the item becomes a real
 * link in the header, the services menu and the footer at once.
 *
 * At launch, if you would rather the unbuilt items disappear entirely
 * instead of showing as Soon, set SHOW_PLANNED to false. One line, and every
 * menu falls back to live entries only.
 *
 * Do not delete a planned entry to tidy the file: the planned set is the
 * record of what the navigation is supposed to become.
 */

/** Show not-yet-built destinations as non-clickable "Soon" items. */
export const SHOW_PLANNED = true;

export interface NavItem {
  label: string;
  /** Where it points today. */
  href: string;
  /** False until the destination exists. Filtered out of every rendered menu. */
  live: boolean;
  /**
   * Where it will point once its own page is built. Several items are live
   * today as anchors into homepage sections, which are real destinations, and
   * become standalone pages in EPIC 08 and EPIC 10. Recording the future href
   * here means the move is one edit in this file.
   */
  plannedHref?: string;
  /** True for an in-page anchor, so the header can mark it for ScrollEffects. */
  section?: boolean;
  /** One line for the services menu. */
  summary?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/** The seven offerings, grouped as UIUX 3.1 specifies. */
export const serviceGroups: NavGroup[] = [
  {
    title: "Strategy and Advisory",
    items: [
      {
        label: "Product & Technology Strategy",
        href: "/services/product-technology-strategy",
        live: true,
        summary: "Discovery, technical due diligence and roadmapping before a line of code is written.",
      },
      {
        // Tech Spec §2.1 is the route authority for this service.
        label: "Fractional CTO / Technical Advisory",
        href: "/services/fractional-cto",
        live: true,
        summary: "Senior technical judgment on tap, without a full-time CTO.",
      },
    ],
  },
  {
    title: "Engineering and Transformation",
    items: [
      {
        label: "Custom Software Engineering",
        href: "/services/custom-software-engineering",
        live: true,
        summary: "Web platforms, internal systems and customer-facing products built for scale.",
      },
      {
        label: "Platform Modernization",
        href: "/services/platform-modernization",
        live: true,
        summary: "Re-architecting ageing systems into something a team can build on.",
      },
      {
        label: "AI & Intelligent Automation",
        href: "/services/ai-automation",
        live: true,
        summary: "Automation and applied AI that removes real operational drag.",
      },
      {
        label: "Enterprise Integrations",
        href: "/services/enterprise-integrations",
        live: true,
        summary: "Payments, HR systems, CRMs and data pipelines wired together reliably.",
      },
    ],
  },
  {
    title: "Ongoing Engineering",
    items: [
      {
        label: "Dedicated Product Development Teams",
        href: "/dedicated-product-teams",
        live: true,
        summary: "An embedded senior team that works inside your roadmap.",
      },
    ],
  },
];

/** The link to the whole services page, shown at the foot of the menu. */
export const servicesOverview: NavItem = {
  label: "All services",
  href: "/services",
  live: true,
};

/**
 * Primary navigation routes to the approved industry and work destinations.
 */
export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services", live: true },
  { label: "Industries", href: "/industries", live: true },
  { label: "Work", href: "/work", live: true },
  { label: "How We Work", href: "/how-we-work", live: true },
  { label: "About", href: "/about", live: true },
  { label: "Insights", href: "/insights", live: true },
];

export const primaryCta: NavItem = {
  label: "Start an Engagement",
  href: "/start-an-engagement",
  live: true,
};

/** Footer column 3. UIUX 3.3. */
export const companyNav: NavItem[] = [
  { label: "About", href: "/about", live: true },
  { label: "Industries", href: "/industries", live: true },
  { label: "Our Work", href: "/work", live: true },
  { label: "How We Work", href: "/how-we-work", live: true },
  { label: "Insights", href: "/insights", live: true },
  // TASK-072 gave contact a page of its own, so it is a real destination now.
  { label: "Contact", href: "/contact", live: true },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy", live: true },
  { label: "Terms of Service", href: "/terms-of-service", live: true },
  { label: "Cookie Policy", href: "/cookie-policy", live: true },
];

/**
 * Verified social accounts only. UIUX 3.3: "Do not invent office addresses,
 * certifications, social accounts or contact details." Empty until the real
 * handles are confirmed, and the footer renders no social block while it is.
 */
export const socialLinks: { label: string; href: string }[] = [];

export const live = (items: NavItem[]) => items.filter((i) => i.live);

/**
 * What a menu should render: everything while SHOW_PLANNED is on, so the
 * structure is visible as it will be, and live entries only once it is off.
 */
export const visible = (items: NavItem[]) =>
  SHOW_PLANNED ? items : items.filter((i) => i.live);

/** Every live service across the groups, flattened. */
export const liveServices = (): NavItem[] =>
  serviceGroups.flatMap((g) => g.items).filter((i) => i.live);

/** Everything the services column and menu should show. */
export const visibleServices = (): NavItem[] =>
  visible(serviceGroups.flatMap((g) => g.items));

/**
 * The services menu is only worth opening when it has something in it. With
 * fewer than two children to show, `Services` stays a plain link to the
 * overview page rather than a dropdown containing one item.
 */
export const servicesMenuIsUseful = () => visibleServices().length >= 2;
