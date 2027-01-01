export type InsightBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; title: string; text: string };

export type InsightArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  featuredImage: string;
  imageAlt: string;
  service: { label: string; href: string };
  body: InsightBlock[];
  featured?: boolean;
};

/**
 * Editorial content is published under the Taskive company name. No individual
 * author profiles are asserted until approved profiles are supplied.
 */
export const insightCategories = [
  "Product Strategy",
  "Software Engineering",
  "AI & Automation",
  "Platform Modernization",
  "Enterprise Systems & Integrations",
  "Engineering Partnerships",
  "Digital Transformation",
] as const;

export const insightArticles: InsightArticle[] = [
  {
    slug: "turn-a-product-roadmap-into-deliverable-work",
    title: "Turning a product roadmap into deliverable engineering work",
    excerpt: "A useful roadmap connects outcomes, users and technical work. Here is a practical way to make that connection before implementation begins.",
    category: "Product Strategy",
    author: "Taskive",
    publishedAt: "2026-12-31",
    featuredImage: "/images/industries/saas.jpg",
    imageAlt: "A software analytics product displayed on a laptop",
    service: { label: "Product & Technology Strategy", href: "/services/product-technology-strategy" },
    featured: true,
    body: [
      { type: "paragraph", text: "A roadmap becomes useful when a team can connect each priority to a user need, a business outcome and a piece of work that can be understood. A list of features alone often leaves the hardest decisions unresolved: what problem comes first, what must already be true, and how will the team know the change helped?" },
      { type: "heading", text: "Start with the outcome and the user" },
      { type: "paragraph", text: "For each candidate initiative, describe who is affected, what they need to do, and what is difficult today. Then name the business outcome the work should support. This gives product and engineering a shared reason to compare priorities without assuming that the largest feature is automatically the most valuable." },
      { type: "list", items: ["Describe the user or operational workflow.", "State the current friction or opportunity in plain language.", "Define an observable outcome, without promising a result before it is measured.", "Record what is known, what is assumed and what still needs discovery."] },
      { type: "heading", text: "Make technical dependencies visible" },
      { type: "paragraph", text: "A product change may depend on existing data, permissions, integrations or platform behaviour. Surface those dependencies while comparing options. Some work may first need a technical investigation, a small experiment or a change to a shared foundation before a larger feature can be delivered safely." },
      { type: "table", headers: ["Roadmap question", "Useful evidence"], rows: [["Who needs this?", "User groups, workflow and stakeholder input"], ["What changes?", "Current and intended behaviour"], ["What could block it?", "Dependencies, constraints and technical unknowns"], ["How will we review it?", "Acceptance conditions and follow-up measures"]] },
      { type: "heading", text: "Turn priorities into reviewable increments" },
      { type: "paragraph", text: "Break the agreed direction into work that can be discussed, built and validated in stages. The right size depends on the product and its technical shape. Keep the relationship between each increment and the intended outcome visible, and revisit assumptions when new information arrives." },
      { type: "callout", title: "A roadmap is a decision tool", text: "It should help a team explain why work is prioritised, what needs to happen first and how the direction can change when the evidence changes." },
      { type: "paragraph", text: "Clear outcomes, dependencies and review points give product and engineering teams a stronger basis for delivery planning. Strategy and discovery can help establish that shared foundation before implementation work is committed." },
    ],
  },
  {
    slug: "when-to-modernize-a-software-platform",
    title: "When should a business modernize a software platform?",
    excerpt: "Modernization is a response to specific constraints. Start by understanding what the current system prevents, then compare targeted improvements with larger change.",
    category: "Platform Modernization",
    author: "Taskive",
    publishedAt: "2026-12-31",
    featuredImage: "/images/website-assets/daniil-komov-7lzjMwexxnU-unsplash.jpg",
    imageAlt: "A developer reviewing software code on a computer",
    service: { label: "Platform Modernization", href: "/services/platform-modernization" },
    body: [
      { type: "paragraph", text: "A platform can feel old without needing a full replacement. The useful question is whether its current structure, dependencies or operating practices are creating material limits for the business and the teams responsible for the system." },
      { type: "heading", text: "Look for recurring constraints" },
      { type: "paragraph", text: "Signals may include changes that are difficult to make safely, repeated operational work, fragile integrations, unclear ownership or dependencies that no longer fit the product. One signal by itself does not prescribe a rewrite. It is a reason to understand the system and the impact of the constraint." },
      { type: "list", items: ["Map important user and business workflows.", "Identify the components and integrations involved.", "Review operational incidents, maintenance effort and delivery friction where evidence is available.", "Separate confirmed constraints from assumptions that need investigation."] },
      { type: "heading", text: "Compare levels of intervention" },
      { type: "table", headers: ["Option", "May fit when"], rows: [["Targeted improvement", "A contained issue is understood and the surrounding system remains suitable."], ["Incremental modernization", "Several connected constraints can be addressed in stages while the product continues to operate."], ["Larger replacement", "The existing foundation cannot reasonably support agreed business and technical needs, and transition risks can be managed."]] },
      { type: "heading", text: "Plan for continuity" },
      { type: "paragraph", text: "Modernization changes can affect users, data, integrations and operational teams. A practical plan makes the transition visible: what will change, how the work will be validated, how data will be handled, and what support is agreed during and after release." },
      { type: "quote", text: "Choose the smallest intervention that addresses the verified constraint and leaves the product in a maintainable state." },
      { type: "paragraph", text: "A focused assessment can help a business compare options, dependencies and delivery stages before committing to a specific architecture or rebuild." },
    ],
  },
  {
    slug: "planning-an-enterprise-integration",
    title: "What to clarify before connecting business systems",
    excerpt: "An integration is a business workflow expressed through data and software. Clarifying ownership, events and failure handling makes the technical plan more useful.",
    category: "Enterprise Systems & Integrations",
    author: "Taskive",
    publishedAt: "2026-12-31",
    featuredImage: "/images/industries/fintech.svg",
    imageAlt: "Fintech systems illustration",
    service: { label: "Enterprise Integrations", href: "/services/enterprise-integrations" },
    body: [
      { type: "paragraph", text: "Connecting two systems is rarely only a matter of moving fields between APIs. The integration needs to reflect a real business process: what starts it, which system owns each record, what other work depends on it, and what people need to do when something fails." },
      { type: "heading", text: "Describe the workflow first" },
      { type: "paragraph", text: "Write down the event that begins the process and the expected result. Include the people and systems involved, the information each step needs, and any timing or approval requirements. This helps identify where the connection should happen and what must remain under human control." },
      { type: "list", items: ["Which system is authoritative for each piece of information?", "What event or action starts the exchange?", "How should duplicate or out-of-order events be handled?", "Who can see and change the data?", "What should an operator do when the exchange cannot complete?"] },
      { type: "heading", text: "Agree what happens when things go wrong" },
      { type: "paragraph", text: "Networks, provider APIs and data can be temporarily unavailable or inconsistent. Define validation, retry behaviour, error visibility and a recovery path that fits the business process. Logging should help an authorised operator understand the issue without exposing unnecessary sensitive information." },
      { type: "code", language: "text", code: "Business event → validate → map → deliver → confirm\n                         ↘ record exception and recovery status" },
      { type: "heading", text: "Keep the integration operable" },
      { type: "paragraph", text: "Document the data mapping, system ownership, access requirements and operational responsibilities. Plan how changes to either system will be noticed and reviewed. These details help teams support the integration after the first successful exchange." },
      { type: "callout", title: "Start with the contract between systems", text: "A clear description of the event, data, ownership and failure path gives architecture and implementation work a concrete target." },
    ],
  },
  {
    slug: "choosing-where-ai-automation-fits",
    title: "Choosing where AI and automation fit in a workflow",
    excerpt: "Begin with the repetitive or decision-heavy work, then compare conventional automation, AI assistance and human review against the actual requirements.",
    category: "AI & Automation",
    author: "Taskive",
    publishedAt: "2026-12-31",
    featuredImage: "/images/website-assets/vectorelements-IpkpFXQpqCI-unsplash.svg",
    imageAlt: "Abstract technology illustration",
    service: { label: "AI & Intelligent Automation", href: "/services/ai-automation" },
    body: [
      { type: "paragraph", text: "A workflow does not need AI simply because AI is available. The first step is to understand the work: what information arrives, what decisions people make, which steps repeat, and what a correct outcome means." },
      { type: "heading", text: "Classify the work before choosing a tool" },
      { type: "paragraph", text: "Rules-based automation is often a good fit when inputs and outcomes are predictable. AI may help when a task involves unstructured information, language or patterns that are difficult to capture with fixed rules. Some decisions should remain with a person, particularly when context, accountability or risk calls for review." },
      { type: "table", headers: ["Workflow characteristic", "Starting point to consider"], rows: [["Stable inputs and explicit rules", "Conventional automation"], ["Unstructured text or documents", "AI assistance with validation"], ["High consequence or ambiguous decisions", "Human-led decision with appropriate support"], ["Unclear process or inconsistent source data", "Improve the workflow and information first"]] },
      { type: "heading", text: "Define controls with the use case" },
      { type: "paragraph", text: "Before implementation, identify the data involved, who can access it, how outputs will be checked, and what happens when the system is uncertain or unavailable. The required controls depend on the workflow and the organisation’s responsibilities." },
      { type: "list", items: ["Limit the system to the task and information it needs.", "Validate outputs against the workflow’s acceptance conditions.", "Make review and escalation paths clear.", "Monitor behaviour and revisit the design as the process changes."] },
      { type: "paragraph", text: "A small, bounded use case can make assumptions easier to examine before a wider rollout. The goal is to reduce real operational friction while keeping outcomes understandable and accountable." },
    ],
  },
];

export function getInsight(slug: string) {
  return insightArticles.find((article) => article.slug === slug);
}

export function articleWordCount(article: InsightArticle) {
  return article.body.map((block) => {
    if (block.type === "list") return block.items.join(" ");
    if (block.type === "table") return [block.headers.join(" "), ...block.rows.map((row) => row.join(" "))].join(" ");
    if (block.type === "code") return block.code;
    if (block.type === "callout") return `${block.title} ${block.text}`;
    return block.text;
  }).join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export function articleReadingMinutes(article: InsightArticle) {
  return Math.max(1, Math.ceil(articleWordCount(article) / 220));
}
