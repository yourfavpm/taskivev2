/**
 * Single source of truth for anything that appears in more than one place:
 * the canonical origin, contact details, and the promises we make in copy.
 */
export const site = {
  name: "Taskive Technologies",
  shortName: "Taskive",
  url: "https://taskive.tech",
  description:
    "Software consulting and product engineering for business-critical systems. Taskive designs, builds and owns software for growing and enterprise companies.",
  tagline: "The technical team behind your next platform.",
  email: "info@taskivetech.tech",
  /**
   * One response promise, used in page copy, success states and both
   * auto-responder emails. Change it here and it changes everywhere.
   */
  responsePromise: "within one business day",
  offices: [
    {
      city: "Lagos",
      country: "Nigeria",
      street: "44, Commercial Avenue, Sabo, Yaba",
      region: "Lagos",
      countryCode: "NG",
      phone: "+2348165097555",
      phoneDisplay: "+234 816 509 7555",
    },
    {
      city: "Winnipeg",
      country: "Canada",
      street: "167, Lombard Ave",
      region: "MB",
      countryCode: "CA",
      phone: "+13682107661",
      phoneDisplay: "+1 368 210 7661",
    },
  ],
} as const;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
