import type { ServiceSlug } from "./service-relationships";

export type IndustrySlug =
  | "saas-technology"
  | "hr-workforce-technology"
  | "education"
  | "financial-services-fintech"
  | "marketplaces-commerce"
  | "nonprofits-impact";

export type IndustryPageData = {
  slug: IndustrySlug;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  requirements: string[];
  services: ServiceSlug[];
  work: string[];
  faqs: { question: string; answer: string }[];
};

export const industries: IndustryPageData[] = [
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    shortName: "SaaS & Technology",
    eyebrow: "Software products and platforms",
    headline: "Build and evolve the software behind your product.",
    intro: "Software businesses balance product direction, customer workflows and platform foundations. Taskive helps shape and deliver software around those requirements.",
    image: "/images/industries/saas.jpg",
    imageAlt: "SaaS analytics dashboard on a laptop",
    challenges: [
      { title: "Product complexity grows", description: "New workflows, account types and business needs can stretch the original product structure." },
      { title: "Roadmaps compete with platform work", description: "Product improvements, reliability and technical foundations all need a place in planning." },
      { title: "Systems need to connect", description: "Subscriptions, payments, customer data and operational tools often depend on reliable integrations." },
    ],
    solutions: [
      { title: "Product engineering", description: "Design and build web products, SaaS platforms and internal product capabilities around defined requirements." },
      { title: "Platform architecture", description: "Review system boundaries, data and technical decisions as the product evolves." },
      { title: "Integrations and automation", description: "Connect relevant systems and automate workflows where the use case supports it." },
    ],
    requirements: ["Product discovery and roadmap clarity", "Account and organisation workflows", "Maintainable architecture", "API and payment integrations", "Ongoing product delivery"],
    services: ["product-technology-strategy", "custom-software-engineering", "platform-modernization", "enterprise-integrations", "ai-automation"],
    work: ["skeduley"],
    faqs: [
      { question: "Can you help with an existing SaaS product?", answer: "Yes. The engagement can begin with product and technical context, then focus on the agreed roadmap, architecture or delivery needs." },
      { question: "Can a team work alongside our existing engineers?", answer: "Collaboration, responsibilities, tools and access can be agreed around your existing team and working environment." },
    ],
  },
  {
    slug: "hr-workforce-technology",
    name: "HR & Workforce Technology",
    shortName: "HR & People Operations",
    eyebrow: "People systems and workforce workflows",
    headline: "Connect the people workflows behind workforce operations.",
    intro: "HR and workforce platforms support connected activities across organisations, professionals and operational teams. The software needs to make those processes clear and manageable.",
    image: "/images/industries/hr.jpg",
    imageAlt: "Human resources hiring and workforce dashboard",
    challenges: [
      { title: "Many users and responsibilities", description: "Companies, professionals and administrators can each need different views, permissions and workflows." },
      { title: "Operational hand-offs", description: "Talent, workforce and service processes can involve repeated coordination across people and systems." },
      { title: "Information needs a clear path", description: "Teams need consistent records and useful reporting across related workflows." },
    ],
    solutions: [
      { title: "Talent and workforce platforms", description: "Build product workflows for organisations, professionals and operational teams." },
      { title: "Portals and role-based experiences", description: "Shape interfaces and access around the responsibilities of each user group." },
      { title: "System integrations", description: "Connect relevant HR and business applications where the required interfaces and data permissions allow." },
    ],
    requirements: ["Organisation and professional profiles", "Talent and service workflows", "Role-based access", "Operational reporting", "Connections to business systems"],
    services: ["product-technology-strategy", "custom-software-engineering", "enterprise-integrations", "ai-automation"],
    work: ["opsly-hr"],
    faqs: [
      { question: "Can you build a custom HR or workforce platform?", answer: "Taskive can scope custom product capabilities around the workflows, users and systems involved in the agreed requirements." },
      { question: "Can the software support different user roles?", answer: "User experiences and access rules can be defined for the roles and responsibilities in scope." },
    ],
  },
  {
    slug: "education",
    name: "Education & EdTech",
    shortName: "Education & EdTech",
    eyebrow: "Student journeys and education operations",
    headline: "Make complex education journeys easier to manage.",
    intro: "Education services often coordinate student information, applications, institutions and support across several stages. Digital platforms can bring those journeys into a clearer experience.",
    image: "/images/industries/education.svg",
    imageAlt: "Education industry illustration",
    challenges: [
      { title: "Long student journeys", description: "Students may need to move through discovery, application and follow-up steps with information kept in context." },
      { title: "Multiple institutions and regions", description: "Programmes and partners can introduce different requirements, records and operating processes." },
      { title: "Administrative coordination", description: "Document handling, status updates and communications can rely on manual work between systems." },
    ],
    solutions: [
      { title: "Student-facing platforms", description: "Build portals that help students access relevant information and manage defined tasks." },
      { title: "Admissions and application workflows", description: "Structure submissions, document handling and progress tracking around the service process." },
      { title: "Institutional integrations", description: "Connect relevant systems and organise reporting around the agreed data flows." },
    ],
    requirements: ["Student portals", "Admissions and application management", "Document and information workflows", "Multi-region operations", "Institutional integrations and reporting"],
    services: ["product-technology-strategy", "custom-software-engineering", "platform-modernization", "enterprise-integrations"],
    work: ["eduplan360"],
    faqs: [
      { question: "Can an education platform support a multi-step student journey?", answer: "The product can be designed around the stages, information and tasks that make up the agreed student or institutional workflow." },
      { question: "Can education software connect with other systems?", answer: "Integration options depend on the systems involved, available interfaces and data responsibilities." },
    ],
  },
  {
    slug: "financial-services-fintech",
    name: "Financial Services & Fintech",
    shortName: "Fintech & Payments",
    eyebrow: "Payment and transaction workflows",
    headline: "Design dependable software around financial workflows.",
    intro: "Payment-related products depend on clear transaction flows, connected systems and careful operational handling. Taskive can build software and integrations around defined business requirements.",
    image: "/images/industries/fintech.svg",
    imageAlt: "Fintech industry illustration",
    challenges: [
      { title: "Transaction steps cross systems", description: "A payment event may need to update orders, bookings, subscriptions or operational records." },
      { title: "Reconciliation depends on data quality", description: "Inconsistent records and manual handling can make financial workflows harder to track." },
      { title: "Reliability needs deliberate design", description: "Validation, error handling and recovery behaviour matter when software coordinates transaction-related work." },
    ],
    solutions: [
      { title: "Payment-enabled applications", description: "Connect payment providers to the relevant product and business workflow." },
      { title: "Transaction integrations", description: "Define how events and records move between the systems involved." },
      { title: "Operational systems", description: "Build supporting portals and internal tools around transaction-related processes." },
    ],
    requirements: ["Payment provider integrations", "Order, booking and subscription workflows", "Transaction records and reporting", "Validation and exception handling", "Reliable system-to-system data flow"],
    services: ["product-technology-strategy", "custom-software-engineering", "platform-modernization", "enterprise-integrations"],
    work: ["skeduley"],
    faqs: [
      { question: "Does Taskive provide regulated financial services?", answer: "No. Taskive builds software and integrations; it is not presented as a regulated financial institution or as holding financial authorisations." },
      { question: "Can you integrate a payment provider?", answer: "Payment integrations can be scoped around the chosen provider, application workflow and operating requirements." },
    ],
  },
  {
    slug: "marketplaces-commerce",
    name: "Marketplaces & Commerce",
    shortName: "Marketplaces & Commerce",
    eyebrow: "Multi-sided products and transactions",
    headline: "Bring customers, providers and operations into one flow.",
    intro: "Marketplace and commerce products coordinate discovery, participation and transactions across different user groups. Their workflows need to stay understandable from first interaction through operations.",
    image: "/images/industries/ecommerce.jpg",
    imageAlt: "Shopping cart and parcels representing ecommerce",
    challenges: [
      { title: "Different users need different experiences", description: "Customers, providers and administrators each work with different tasks and information." },
      { title: "Transactions touch many workflows", description: "Bookings, orders, payments and fulfilment can depend on coordinated product behaviour." },
      { title: "Operations grow with participation", description: "As activity increases, teams need clear management, reporting and support tools." },
    ],
    solutions: [
      { title: "Marketplace product foundations", description: "Build user, listing, discovery and administration capabilities around the operating model." },
      { title: "Booking and transaction flows", description: "Connect availability, orders or bookings with payment and follow-up workflows." },
      { title: "Management and reporting tools", description: "Give operational teams useful ways to manage activity and information." },
    ],
    requirements: ["Multiple user groups", "Listings, discovery and service selection", "Booking or order management", "Payment and transaction workflows", "Administration and reporting"],
    services: ["product-technology-strategy", "custom-software-engineering", "enterprise-integrations", "ai-automation"],
    work: ["skeduley", "opsly-hr"],
    faqs: [
      { question: "Can you build a marketplace from the ground up?", answer: "Taskive can scope product discovery, architecture and software engineering around the marketplace model and workflows required." },
      { question: "Can the platform support different participant roles?", answer: "Role-specific experiences and permissions can be designed around the user groups and responsibilities in scope." },
    ],
  },
  {
    slug: "nonprofits-impact",
    name: "Nonprofits & Impact",
    shortName: "Nonprofits & Impact",
    eyebrow: "Digital services and programme operations",
    headline: "Build digital services around the work your mission requires.",
    intro: "Mission-driven organisations need technology that supports people, programmes and accountability. Start with the service and operating needs, then shape a practical product direction.",
    image: "/images/industries/nonprofit.svg",
    imageAlt: "Nonprofit and social impact industry illustration",
    challenges: [
      { title: "Programme information is spread out", description: "People, activities and outcomes may be tracked across disconnected tools and processes." },
      { title: "Service access needs care", description: "Digital experiences should make relevant information and tasks accessible to intended users." },
      { title: "Reporting takes coordination", description: "Operational teams need useful information without repeated manual consolidation." },
    ],
    solutions: [
      { title: "Programme and operations systems", description: "Design software around programme workflows, records and responsibilities." },
      { title: "Member and beneficiary portals", description: "Create digital access to the services and information included in the product scope." },
      { title: "Data and reporting workflows", description: "Connect relevant information and support agreed reporting needs." },
    ],
    requirements: ["Programme management", "Member or beneficiary portals", "Data collection and reporting", "Operational workflow support", "Accessible digital services"],
    services: ["product-technology-strategy", "custom-software-engineering", "enterprise-integrations", "ai-automation"],
    work: [],
    faqs: [
      { question: "Can Taskive help define the right digital approach?", answer: "A strategy or discovery engagement can clarify users, service goals, operating needs and practical technology options." },
      { question: "Can a platform connect to existing organisation tools?", answer: "Potential integrations depend on the existing systems, available interfaces and the information the workflow needs." },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
