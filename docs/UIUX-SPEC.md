# TASKIVE TECHNOLOGIES
## Website UI/UX Design Specification

**Document type:** UI/UX Design and Interaction Specification  
**Product:** Taskive Technologies Corporate Website  
**Positioning:** The technical team behind your next platform.  
**Primary objective:** Enterprise client acquisition  
**Target markets:** Nigeria and international markets  
**Engagement models:** Project-based software delivery and long-term engineering partnerships

---

# 1. PRODUCT AND DESIGN DIRECTION

## 1.1 Understanding the business

Taskive Technologies is a software engineering and technology consulting company that helps businesses design, build, modernise and operate digital products and technology systems.

The website must communicate that Taskive is capable of taking responsibility for meaningful technical work: from understanding a business problem and defining a technical direction to engineering, integrating, modernising and supporting production systems.

The website must not position Taskive as:
- A recruitment agency.
- A staffing or talent placement company.
- A general outsourcing marketplace.
- A generic digital marketing or creative agency.
- A company that simply supplies developers on request.

Taskive's outsourced product development team offering is an engineering partnership. It should be presented as an extension of a client's product and engineering capability, not as a recruitment service.

## 1.2 Primary design objectives

1. Establish credibility with enterprise decision-makers.
2. Explain Taskive's technical capabilities in language business leaders can understand.
3. Demonstrate evidence of real software delivery through portfolio projects and case studies.
4. Make the difference between project-based delivery and long-term engineering partnerships easy to understand.
5. Help visitors identify the service that best matches their business challenge.
6. Convert qualified visitors into meaningful discovery conversations.
7. Communicate that Taskive can work with Nigerian and international organisations.
8. Make the website feel like an established, serious technology partner rather than a small generic software agency.

## 1.3 Primary audiences

### Audience A: Enterprise decision-makers
Examples:
- CEOs and founders.
- Chief Technology Officers.
- Chief Operating Officers.
- Heads of Product.
- Heads of Digital Transformation.
- IT and technology directors.

Their concerns:
- Can Taskive understand a complex business problem?
- Can the company deliver reliably?
- Can it work with existing systems and infrastructure?
- Will the engagement be managed professionally?
- Can it take ownership beyond initial development?

### Audience B: Growing businesses and scale-ups

Their concerns:
- Can Taskive help turn an idea into a production-ready product?
- Can it improve an existing platform?
- Can it provide technical leadership where an internal team is limited?
- Can it support growth without requiring a complete internal engineering department?

### Audience C: Businesses requiring ongoing engineering capacity

Their concerns:
- Can Taskive provide a consistent product engineering team?
- Can the team integrate into existing workflows?
- Can it work with the client's roadmap, tools and repositories?
- Will the engagement have continuity and senior technical oversight?

### Audience D: International businesses

Their concerns:
- Can Taskive communicate and collaborate across locations?
- Are delivery processes structured?
- Can the team work with international product and engineering standards?
- Is the company credible enough to own important technical work?

---

# 2. OVERALL VISUAL DESIGN DIRECTION

## 2.1 Design concept

The website should feel like a premium technology engineering and consulting firm.

The visual direction should combine:

- Enterprise consulting professionalism.
- Modern software engineering aesthetics.
- Editorial-style content presentation.
- Clear, confident typography.
- Technical diagrams and product visuals.
- Strong use of whitespace without leaving excessive empty areas.
- Subtle colour variation and controlled visual depth.

The website should feel deliberate, mature and technically confident.

Avoid the appearance of:
- A generic SaaS landing page.
- A template-based software development agency.
- A recruitment website.
- A website made entirely of identical cards.
- A design dominated by repeated blue gradients.
- A site where every section has the same heading, paragraph and three-card layout.

## 2.2 Colour system

The final palette should be derived from Taskive's existing brand identity and logo.

Use the following design principles:

**Primary brand colour**
- Retain the established Taskive brand colour as the principal accent.
- Use it for important actions, links, active states and selected visual details.
- Do not use the accent colour as a background for every major section.

**Dark neutral**
- Use a deep charcoal, ink or near-black tone for primary text and selected dark sections.
- Avoid making every section dark.

**Light neutral**
- Use warm white or a very light neutral as the primary page background.
- Use a slightly different neutral for alternating section backgrounds.

**Secondary accent**
- Introduce a restrained complementary accent for diagrams, small labels, technical illustrations and visual highlights.
- It should support the primary brand colour rather than compete with it.

Suggested neutral starting points, subject to the existing brand palette:

| Token | Suggested value | Application |
|---|---|---|
| Primary background | `#FAFAF8` | Main page background |
| White surface | `#FFFFFF` | Content surfaces |
| Soft neutral | `#F2F3F1` | Alternating sections |
| Primary text | `#171A1C` | Headlines and body text |
| Secondary text | `#626A70` | Supporting copy |
| Border | `#E5E7E5` | Dividers and outlines |
| Dark surface | `#171B1D` | Selected contrast sections |

These are starting tokens, not a replacement for the official brand colours.

## 2.3 Colour application rules

- Use light backgrounds for most content sections.
- Introduce dark sections selectively to create contrast and visual rhythm.
- Keep important CTAs visually prominent.
- Use colour to communicate hierarchy, not merely decoration.
- Do not use gradients as the default treatment for hero backgrounds, cards or buttons.
- Do not place long paragraphs on highly saturated backgrounds.
- Maintain accessible contrast for all text and interactive elements.

## 2.4 Typography

Use a modern, highly legible sans-serif typeface.

Recommended direction:
- Headings: Manrope, Inter, Geist or a similarly refined modern sans-serif.
- Body: Inter, Geist or a compatible neutral sans-serif.
- Technical labels: the same family, with slightly increased letter spacing or a restrained monospace treatment where appropriate.

Typography should establish a clear hierarchy.

Suggested desktop scale:

| Element | Suggested size |
|---|---:|
| Hero heading | 60–76px |
| Main section heading | 40–52px |
| Page heading | 48–64px |
| Subsection heading | 26–32px |
| Card heading | 20–24px |
| Body large | 18–20px |
| Body standard | 16–18px |
| Supporting text | 14–15px |
| Eyebrow label | 11–13px |

Mobile typography should scale fluidly:
- Hero heading: approximately 38–46px.
- Main section headings: approximately 30–36px.
- Body: 16px minimum for primary reading content.
- Avoid oversized headings that push useful content too far below the fold.

Use responsive typography with `clamp()` where appropriate.

## 2.5 Layout and spacing

Adopt a consistent layout system.

Desktop:
- Maximum content width: approximately 1200–1320px.
- Main content should align to a consistent grid.
- Use a 12-column layout where appropriate.
- Standard horizontal page padding: 48–72px depending on viewport.
- Section spacing: approximately 88–120px.

Tablet:
- Horizontal padding: approximately 32px.
- Section spacing: approximately 72–88px.

Mobile:
- Horizontal padding: 20–24px.
- Section spacing: approximately 56–72px.
- Avoid unnecessary full-screen sections.
- Reduce excessive vertical gaps between related content.
- Keep important information visible without requiring excessive scrolling.

The design should be spacious but not wasteful.

---

# 3. GLOBAL WEBSITE STRUCTURE

## 3.1 Primary navigation

The navigation should be simple and enterprise-oriented.

Recommended desktop navigation:

**Logo:** Taskive Technologies

**Navigation links:**
- Services
- Industries
- Work
- How We Work
- About
- Insights

**Primary CTA:** Start an Engagement

The Services item should support a well-organised mega menu rather than a long dropdown.

### Services mega menu

Group the offerings into clear categories.

**Strategy and Advisory**
- Product & Technology Strategy
- Fractional CTO / Technical Advisory

**Engineering and Transformation**
- Custom Software Engineering
- Platform Modernization
- AI & Intelligent Automation
- Enterprise Integrations

**Ongoing Engineering**
- Dedicated Product Development Teams

The mega menu should include a short explanatory line for each service and a link to the full services overview.

Do not make the menu excessively large or turn it into a directory of long descriptions.

## 3.2 Navigation behaviour

Desktop:
- Fixed or sticky navigation after the page begins scrolling.
- Transparent or light treatment over the initial hero where appropriate.
- On scroll, transition to a solid background with a subtle border or shadow.
- Active navigation item should be clearly identifiable.
- Dropdowns should open on click and support keyboard navigation.
- Avoid hover-only interactions.

Mobile:
- Compact logo and menu trigger.
- Menu opens as a full-height or well-structured side panel.
- Services should expand into a nested accordion.
- Keep the primary CTA visible inside the mobile menu.
- Prevent background scrolling while the menu is open.
- Include a clear close control.
- Ensure the menu is usable with keyboard and screen readers.

## 3.3 Global footer

The footer should reinforce the company's identity and make important pages easy to access.

Recommended layout:

**Column 1: Brand**
- Taskive Technologies logo.
- Short positioning statement.
- Social links where applicable.

**Column 2: Services**
- Product & Technology Strategy.
- Custom Software Engineering.
- Platform Modernization.
- AI & Intelligent Automation.
- Enterprise Integrations.
- Fractional CTO / Technical Advisory.
- Dedicated Product Development Teams.

**Column 3: Company**
- About.
- Industries.
- Our Work.
- How We Work.
- Insights.

**Column 4: Contact**
- Start an Engagement.
- Contact email.
- Existing verified office/contact details.
- Relevant regional contact information.

Footer bottom:
- Copyright.
- Privacy Policy.
- Terms of Use.
- Cookie preferences, where applicable.

Do not invent office addresses, certifications, social accounts or contact details. Use verified company information.

---

# 4. PAGE-BY-PAGE UI/UX SPECIFICATION

# PAGE 1: HOMEPAGE

**Route:** `/`

**Primary purpose:** Establish Taskive's positioning, communicate its capabilities and convert qualified visitors into engagement enquiries.

The homepage should not attempt to explain every service in full. It should create a compelling overview and guide visitors to the relevant deeper pages.

## Section 1: Hero

**Purpose:** Immediately communicate what Taskive does, who it serves and why a visitor should continue.

### Layout

Desktop:
- Two-column composition.
- Left: headline, supporting copy and CTAs.
- Right: a carefully designed technical visual.
- The visual should occupy meaningful space without competing with the message.

Suggested content hierarchy:

Eyebrow:
`SOFTWARE ENGINEERING & TECHNOLOGY CONSULTING`

Headline:
`The technical team behind your next platform.`

Supporting copy:
Taskive helps businesses design, build, modernise and operate software systems through focused engineering engagements and dedicated product development partnerships.

Primary CTA:
`Start an Engagement`

Secondary CTA:
`Explore Our Work`

Optional small supporting line:
`From product strategy to production systems.`

### Hero visual direction

Avoid generic stock photographs of people in meetings or random laptop mockups.

Use a custom technical composition, such as:
- A product architecture visual.
- A structured system diagram.
- A layered representation of connected software components.
- A polished collage of actual product interfaces from verified Taskive portfolio projects.
- A combination of product screens and restrained architectural elements.

The visual should communicate engineering capability, not simply decoration.

Mobile:
- Headline and supporting text first.
- CTAs stacked or arranged compactly.
- Technical visual beneath the content.
- Avoid a hero image that pushes the primary CTA too far down.

## Section 2: Credibility strip

**Purpose:** Establish confidence early.

Use a slim horizontal section below the hero.

Possible content:
- Software engineering.
- Product strategy.
- Enterprise integrations.
- Platform modernization.
- AI and automation.

If verified client, partner or technology logos are available, they may be included.

Do not use unverified statistics, client logos, ratings or claims.

## Section 3: What Taskive does

**Purpose:** Explain the business in a way that makes the value proposition clear.

Suggested heading:
`Technology should move your business forward.`

Supporting copy:
Businesses need more than software development. They need the right technical decisions, dependable execution and systems that can support their next stage of growth.

Introduce the four broad areas of work:

1. **Build** — Design and engineer new digital products and business systems.
2. **Transform** — Improve, modernise and connect existing technology.
3. **Scale** — Extend engineering capacity and support evolving product roadmaps.
4. **Operate** — Provide continued technical ownership, advisory and engineering support.

### Layout

Use four connected editorial panels or a horizontal progression.

Avoid four identical square cards.

Each area should have:
- A clear title.
- A short description.
- A small supporting visual or icon.
- A link or anchor to relevant services.

## Section 4: Services overview

**Purpose:** Make the full capability offering discoverable.

Suggested heading:
`The capabilities to take your technology further.`

Present the six core service areas.

### Service 1: Product & Technology Strategy

Description:
Turn business objectives into a practical product and technical direction through discovery, architecture planning and technology roadmapping.

Visual:
A product roadmap, discovery framework or architecture planning illustration.

CTA:
`Explore Strategy & Advisory`

### Service 2: Custom Software Engineering

Description:
Design and build secure, scalable digital products, business applications and internal platforms around real operational needs.

Visual:
Product interface composition or application architecture.

CTA:
`Explore Software Engineering`

### Service 3: Platform Modernization

Description:
Improve ageing or constrained systems through thoughtful re-architecture, refactoring, migration and performance improvements.

Visual:
Before-and-after system architecture illustration.

CTA:
`Explore Platform Modernization`

### Service 4: AI & Intelligent Automation

Description:
Apply AI and automation to practical business workflows, decision-making and digital experiences.

Visual:
Workflow automation diagram or AI-enabled system illustration.

CTA:
`Explore AI & Automation`

### Service 5: Enterprise Integrations

Description:
Connect applications, platforms, payments, data and business systems into dependable workflows.

Visual:
Connected systems diagram.

CTA:
`Explore Integrations`

### Service 6: Fractional CTO / Technical Advisory

Description:
Access senior technical guidance for architecture decisions, product direction, engineering priorities and technology leadership.

Visual:
Technical decision framework or roadmap visual.

CTA:
`Explore Technical Advisory`

### Design treatment

Use a varied editorial grid:
- One large feature panel.
- Two medium panels.
- Three smaller or horizontally arranged content blocks.

Do not force every service into the same card size.

## Section 5: Engagement models

**Purpose:** Explain how clients can work with Taskive.

Suggested heading:
`The right way to build with Taskive.`

Present two distinct engagement models.

### Option A: Project-based delivery

Description:
For organisations with a defined product, platform or technical challenge that requires structured delivery.

Show:
- Discovery and scope definition.
- Architecture and planning.
- Engineering and implementation.
- Testing and deployment.
- Handover and agreed support.

CTA:
`Discuss a Project`

### Option B: Long-term engineering partnership

Description:
For organisations that need consistent product and engineering capacity across an ongoing roadmap.

Show:
- Dedicated product engineering capability.
- Ongoing product development.
- Consistent technical oversight.
- Integration into existing workflows.
- Continued delivery and improvement.

CTA:
`Build an Engineering Partnership`

### Layout

Use a two-column comparison with distinct visual identities.

The distinction must be immediately understandable.

Do not imply that project-based work is inferior or that all clients must choose a long-term partnership.

## Section 6: Featured work / Portfolio

**Purpose:** Demonstrate real experience through products and systems.

Suggested heading:
`Systems built for real-world use.`

Display selected portfolio projects:
- Skeduley.
- Opsly HR.
- EduPlan360.
- Kemuko.
- Kongila.

Each portfolio item should show:
- Project name.
- Verified product category.
- Short explanation of the product.
- Relevant service or engineering capability.
- Product screenshot or visual.
- Link to the case study or project detail.

### Visual layout

Use an editorial portfolio grid:
- One featured large case study.
- Two supporting case studies.
- Additional projects in a horizontal or staggered layout.

Do not use five identical small cards.

Use actual product screens where available. If a product is confidential or still in development, use an approved abstract visual and clearly communicate its status.

## Section 7: Industries

**Purpose:** Help potential clients recognise the business environments Taskive understands.

Suggested heading:
`Technology for businesses solving different challenges.`

Industries:
- SaaS & Technology.
- HR & People Operations.
- Education & EdTech.
- Fintech & Payments.
- Marketplaces & Commerce.
- Nonprofits & Impact.

Each industry should have:
- A short description.
- Relevant technology challenges.
- A link to the industry page.

Use a visual grid or editorial list rather than six generic icon cards.

## Section 8: How we work

**Purpose:** Reduce uncertainty around delivery.

Suggested heading:
`A clear process. Thoughtful engineering. Accountable delivery.`

Present four stages:

1. **Discovery** — Understand the business problem, users, requirements and desired outcomes.
2. **Architecture** — Define the technical approach, system structure, priorities and delivery plan.
3. **Delivery** — Design, engineer, test and implement the agreed solution.
4. **Ownership** — Support the next stage through handover, improvement or ongoing technical engagement.

### Visual treatment

Use a horizontal process diagram on desktop.

On mobile, convert it into a vertical connected timeline.

Each step should be expandable or link to the How We Work page.

## Section 9: Why Taskive

**Purpose:** Explain the working qualities that distinguish the company.

Suggested heading:
`A technology partner that thinks beyond the code.`

Use three or four principles:

- **Senior-led thinking:** Important technical decisions are approached with experience and business context.
- **Business-first engineering:** Technology choices are connected to the outcomes the business needs.
- **Direct communication:** Clients have a clear view of decisions, progress and trade-offs.
- **Long-term ownership:** The focus extends beyond getting software launched.

Use short, meaningful descriptions. Avoid unsupported superlatives.

## Section 10: Final CTA

Suggested heading:
`Have a product or technology challenge to solve?`

Supporting copy:
Tell us what you are trying to build, improve or scale. We will help determine the right next step.

Primary CTA:
`Start an Engagement`

Secondary CTA:
`Explore Our Services`

Use a strong contrasting background, but keep the section visually refined.

---

# PAGE 2: SERVICES OVERVIEW

**Route:** `/services`

**Purpose:** Present Taskive's full service offering and help visitors identify the right capability for their needs.

## Section 1: Hero

Eyebrow:
`OUR SERVICES`

Headline:
`Engineering the systems your business depends on.`

Supporting copy:
From early product strategy to complex software engineering and platform transformation, Taskive helps businesses make better technology decisions and deliver dependable digital systems.

CTA:
`Discuss Your Requirements`

Visual:
A layered technical systems illustration or a composition of product interfaces and architecture diagrams.

## Section 2: Service navigation

Provide a compact in-page navigation:
- Strategy.
- Software Engineering.
- Modernization.
- AI & Automation.
- Integrations.
- Technical Advisory.
- Dedicated Product Teams.

On desktop, use a sticky side navigation or horizontal tab navigation.

On mobile, use a horizontally scrollable tab row or a compact dropdown.

## Section 3: Service detail blocks

Each service should receive a substantial section, not just a card.

Each block should include:

1. Service name.
2. Problem it addresses.
3. What Taskive does.
4. Typical deliverables.
5. Business value.
6. Related capabilities.
7. CTA to the detailed service page.

Alternate visual alignment:
- Text left, visual right.
- Visual left, text right.
- Full-width process diagram.
- Dark feature section for selected services.

## Section 4: Dedicated product development teams

This offering deserves a prominent feature section.

Headline:
`Extend your product and engineering capability.`

Explain that Taskive can provide a dedicated engineering partnership covering design, engineering and delivery, embedded within the client's product roadmap.

Show:
- Product design.
- Software engineering.
- Technical leadership.
- Delivery coordination.
- Ongoing product development.

Visual:
A team collaboration and product delivery diagram showing how the Taskive team works alongside the client's internal stakeholders.

Explain the engagement relationship:
- Agreed product priorities.
- Defined communication routines.
- Shared delivery visibility.
- Work within the client's tools, repositories and processes where agreed.
- Consistent technical ownership.

CTA:
`Build an Outsourced Product Team`

Do not describe this as recruitment, staff placement or talent sourcing.

## Section 5: Choosing the right service

Provide a guided service discovery section.

Example prompts:
- We have a new product idea.
- We need to improve an existing platform.
- Our systems need to communicate.
- We want to apply AI or automation.
- We need senior technical direction.
- We need ongoing engineering capacity.

Each selection should link to a relevant service or preselect a relevant category in the engagement form.

## Section 6: Delivery process

Show Discovery → Architecture → Delivery → Ownership.

CTA:
`See How We Work`

## Section 7: Final CTA

Headline:
`Not sure which service fits your challenge?`

Copy:
Share the problem you are trying to solve. We will help identify an appropriate technical approach.

CTA:
`Start a Conversation`

---

# PAGE 3: PRODUCT & TECHNOLOGY STRATEGY

**Route:** `/services/product-technology-strategy`

**Purpose:** Explain Taskive's strategic and discovery capability.

## Section 1: Hero

Headline:
`Make the right technology decisions before you build.`

Supporting copy:
Taskive helps organisations turn business objectives into practical product direction, technical architecture and prioritised roadmaps.

CTA:
`Discuss Your Product Strategy`

Visual:
A layered product strategy diagram showing business objectives, user needs, product priorities and technical architecture.

## Section 2: The challenge

Explain common situations:
- The business has an idea but no clear product direction.
- Product requirements are unclear or fragmented.
- Existing technology decisions are limiting growth.
- Teams are investing in development without a clear roadmap.
- Leadership needs an independent technical assessment.

Use a structured editorial layout with short challenge statements.

## Section 3: What Taskive provides

Present:
- Product discovery.
- Requirements analysis.
- Technical due diligence.
- Architecture assessment.
- Technology roadmapping.
- Product prioritisation.

Only display capabilities that Taskive is prepared to deliver.

## Section 4: Engagement process

1. Understand the business context.
2. Assess the current product or opportunity.
3. Identify technical and operational constraints.
4. Define the recommended direction.
5. Establish priorities and next steps.

## Section 5: Deliverables

Show possible deliverables such as:
- Discovery findings.
- Product requirements and priorities.
- Technical assessment.
- Architecture recommendations.
- Technology roadmap.
- Delivery recommendations.

Make clear that deliverables depend on the agreed scope.

## Section 6: Who this is for

- Businesses preparing to build a new platform.
- Organisations evaluating an existing product.
- Leadership teams planning digital transformation.
- Companies seeking independent technical guidance.

## Section 7: CTA

`Let's define the right direction for your next technology investment.`

CTA: `Start a Strategy Conversation`

---

# PAGE 4: CUSTOM SOFTWARE ENGINEERING

**Route:** `/services/custom-software-engineering`

**Purpose:** Demonstrate Taskive's ability to design and engineer software products and business systems.

## Section 1: Hero

Headline:
`Software engineered around the way your business works.`

Supporting copy:
Taskive designs and builds digital products, customer-facing platforms and internal business systems that solve practical problems and support business growth.

CTA:
`Discuss a Software Project`

Visual:
Actual product interface screenshots arranged in a refined product composition.

## Section 2: What we build

Present relevant categories:
- Web applications.
- Customer-facing digital platforms.
- Internal business systems.
- SaaS products.
- Business workflow applications.
- Operational platforms.

Avoid claiming mobile application, embedded, hardware or other capabilities unless verified and included in the service scope.

## Section 3: Engineering capabilities

Explain the relevant work:
- Product requirements and technical planning.
- Frontend engineering.
- Backend engineering.
- Database and API development.
- Application architecture.
- Third-party integrations.
- Quality assurance and testing.
- Deployment and production readiness.

## Section 4: Our approach

Show the journey from requirements to a working production system.

Use a process illustration:
Business problem → Product definition → Architecture → Engineering → Testing → Deployment.

## Section 5: Engineering quality

Highlight:
- Maintainability.
- Scalability appropriate to the use case.
- Security-conscious engineering.
- Performance.
- Clear documentation.
- Testing and quality assurance.

Avoid blanket guarantees such as “100% secure” or “zero downtime.”

## Section 6: Relevant work

Feature relevant case studies, with approved screenshots and accurate project descriptions.

## Section 7: CTA

`Have a product or business system to build?`

CTA: `Start a Software Project`

---

# PAGE 5: PLATFORM MODERNIZATION

**Route:** `/services/platform-modernization`

**Purpose:** Position Taskive as a partner for improving existing software systems.

## Section 1: Hero

Headline:
`Modernise the systems holding your business back.`

Supporting copy:
Improve the performance, maintainability and adaptability of existing platforms through structured technical assessment and thoughtful engineering.

CTA:
`Discuss Your Platform`

Visual:
A system transformation illustration showing an existing architecture evolving into a more modular, connected and maintainable system.

## Section 2: Common platform challenges

- Legacy architecture.
- Poor application performance.
- Increasing maintenance complexity.
- Difficult integrations.
- Limited scalability.
- Fragile workflows.
- Technology that no longer supports business requirements.

## Section 3: What Taskive can do

- Technical assessment.
- Architecture review.
- Codebase evaluation.
- Refactoring.
- Re-architecture.
- System migration planning.
- Performance improvement.
- Integration improvements.

## Section 4: Modernization approach

1. Assess the current system.
2. Identify risks and constraints.
3. Prioritise improvements.
4. Define the modernization strategy.
5. Implement in controlled stages.
6. Validate and monitor the improved system.

## Section 5: Risk-conscious transformation

Explain how the approach considers:
- Business continuity.
- Existing data.
- Dependencies.
- Integration requirements.
- Release planning.
- Testing and rollback considerations.

Visual:
A phased modernization roadmap.

## Section 6: CTA

`Your existing platform may need a better foundation, not a complete restart.`

CTA: `Request a Platform Assessment`

---

# PAGE 6: AI & INTELLIGENT AUTOMATION

**Route:** `/services/ai-intelligent-automation`

**Purpose:** Explain practical AI and automation engineering.

## Section 1: Hero

Headline:
`Put AI and automation to work on real business problems.`

Supporting copy:
Taskive helps organisations identify practical opportunities for intelligent automation and build solutions that improve workflows, information handling and digital experiences.

CTA:
`Explore an AI Solution`

Visual:
A workflow diagram showing data, AI processing, business rules and human review.

## Section 2: Business opportunities

Examples:
- Repetitive workflow automation.
- Document and information processing.
- Intelligent search and knowledge access.
- AI-assisted business operations.
- Decision-support workflows.
- Integration of AI into existing applications.

These should be presented as examples of potential applications, not claims that every use case is already a deployed Taskive product.

## Section 3: What Taskive delivers

- Opportunity assessment.
- Workflow analysis.
- Solution design.
- AI integration.
- Automation engineering.
- System integration.
- Testing and evaluation.
- Deployment and improvement.

## Section 4: Responsible implementation

Explain that solutions should consider:
- Data privacy.
- Accuracy and evaluation.
- Human oversight.
- Security.
- Operational reliability.
- Cost and performance trade-offs.

## Section 5: Implementation process

Opportunity → Feasibility → Design → Build → Evaluate → Deploy.

Use a horizontal or vertical process visual.

## Section 6: CTA

`Let's identify where intelligent automation can create measurable value.`

CTA: `Discuss an AI Project`

---

# PAGE 7: ENTERPRISE INTEGRATIONS

**Route:** `/services/enterprise-integrations`

**Purpose:** Demonstrate the ability to connect business applications, systems and data flows.

## Section 1: Hero

Headline:
`Connect your systems. Simplify how your business operates.`

Supporting copy:
Taskive helps organisations integrate applications, platforms, payments, business tools and data systems into dependable workflows.

CTA:
`Discuss an Integration Project`

Visual:
A connected systems diagram with a central integration layer.

## Section 2: The integration problem

Explain:
- Disconnected business applications.
- Duplicate data entry.
- Manual reconciliation.
- Inconsistent information.
- Fragile API connections.
- Poor visibility across systems.

## Section 3: Integration capabilities

- API integrations.
- Payment integrations.
- CRM integrations.
- HR system integrations.
- Data pipelines.
- Third-party platform integrations.
- Internal application integrations.

## Section 4: How integrations work

Show a visual system flow:

Source systems → Integration layer → Data processing and business logic → Destination systems.

Include examples where relevant, but only name technologies or vendors that Taskive actually supports.

## Section 5: Integration principles

- Reliability.
- Data consistency.
- Error handling.
- Access control.
- Monitoring.
- Documentation.
- Maintainability.

## Section 6: CTA

`Need your business systems to work together?`

CTA: `Plan an Integration`

---

# PAGE 8: FRACTIONAL CTO / TECHNICAL ADVISORY

**Route:** `/services/fractional-cto-technical-advisory`

**Purpose:** Present senior-level technology guidance without requiring a full-time CTO engagement.

## Section 1: Hero

Headline:
`Senior technical direction for your next stage of growth.`

Supporting copy:
Taskive provides technology leadership and technical advisory to help organisations make informed decisions about architecture, product direction, engineering priorities and technology investments.

CTA:
`Discuss Technical Advisory`

Visual:
A strategic technology roadmap, architecture decision diagram or executive-level product planning composition.

## Section 2: When organisations need this

- No internal CTO or senior technical leader.
- Existing technology decisions require review.
- Product development lacks technical direction.
- Leadership needs help prioritising engineering investment.
- A growing engineering function needs stronger oversight.

## Section 3: Advisory areas

- Technology strategy.
- Architecture decisions.
- Product and engineering roadmaps.
- Technical due diligence.
- Engineering process review.
- Technology investment guidance.
- Technical risk assessment.

## Section 4: How the engagement works

Explain that the scope and involvement level are agreed based on the client's needs.

Possible structure:
- Initial assessment.
- Prioritised recommendations.
- Scheduled advisory sessions.
- Technical oversight.
- Ongoing strategic guidance.

Do not promise a specific number of hours, response time or availability unless defined commercially.

## Section 5: CTA

`Make your next technology decision with greater clarity.`

CTA: `Speak With Taskive`

---

# PAGE 9: DEDICATED PRODUCT DEVELOPMENT TEAMS

**Route:** `/services/dedicated-product-development-teams`

**Purpose:** Explain Taskive's long-term outsourced product engineering partnership.

This is an important commercial offering and should have a dedicated landing page rather than being buried inside the general services page.

## Section 1: Hero

Headline:
`An engineering team aligned with your product roadmap.`

Supporting copy:
Extend your product and engineering capacity with a dedicated team that works alongside your organisation to design, build and continuously improve your digital products.

Primary CTA:
`Build Your Product Team`

Secondary CTA:
`How the Partnership Works`

Visual:
A structured product team collaboration diagram showing product design, engineering, technical leadership and delivery working together.

## Section 2: The problem

Explain why businesses consider an ongoing engineering partnership:
- Internal engineering capacity is limited.
- Product development needs consistent execution.
- Existing teams need additional technical support.
- The business needs a dependable delivery partner.
- Product priorities continue to evolve beyond a single project.

## Section 3: What the partnership includes

Possible capabilities:
- Product design.
- Frontend engineering.
- Backend engineering.
- Technical architecture.
- Quality assurance.
- Delivery coordination.
- Ongoing product improvement.

The exact composition should be defined based on the engagement.

## Section 4: How Taskive integrates with the client

Use a visual collaboration model.

Show:
- Client leadership and product stakeholders.
- Shared product roadmap.
- Taskive engineering and design capability.
- Agreed tools and repositories.
- Delivery reviews and communication routines.

Explain that the team can work within the client's existing tools, repositories and processes where agreed.

## Section 5: Engagement lifecycle

1. Understand the product and roadmap.
2. Define the team structure and responsibilities.
3. Agree on delivery processes and communication.
4. Begin product development.
5. Review progress and priorities continuously.

## Section 6: Project delivery vs ongoing partnership

Use a clear comparison table.

| Project-based delivery | Ongoing engineering partnership |
|---|---|
| Defined scope or outcome | Evolving product roadmap |
| Agreed delivery milestones | Continuous delivery priorities |
| Project-specific team arrangement | Consistent engineering capability |
| Defined completion or handover | Ongoing collaboration |
| Scope-led planning | Roadmap-led planning |

Do not imply that the partnership is a recruitment or staff placement arrangement.

## Section 7: Is this right for your organisation?

Explain the kinds of organisations that may benefit:
- Growing SaaS companies.
- Businesses with an existing product roadmap.
- Enterprises requiring additional product engineering capacity.
- Organisations building and improving internal platforms.

## Section 8: CTA

Headline:
`Build with a team that understands where your product is going.`

CTA:
`Discuss an Engineering Partnership`

---

# PAGE 10: INDUSTRIES

**Route:** `/industries`

**Purpose:** Demonstrate how Taskive's engineering capabilities apply across different business environments.

## Section 1: Hero

Headline:
`Engineering solutions for different business realities.`

Supporting copy:
Different industries face different operational, customer and technology challenges. Taskive applies product thinking and software engineering to build systems around those needs.

## Section 2: Industry overview

Present six industry areas:

### SaaS & Technology
Focus:
- SaaS platforms.
- Product development.
- Platform architecture.
- Product scaling.

### HR & People Operations
Focus:
- HR platforms.
- Operational workflows.
- Talent and people systems.
- Business process automation.

### Education & EdTech
Focus:
- Learning and education platforms.
- Student-facing systems.
- Education operations.
- Multi-region digital experiences.

### Fintech & Payments
Focus:
- Payment integrations.
- Financial workflows.
- Transaction-related systems.
- Business and customer-facing platforms.

### Marketplaces & Commerce
Focus:
- Marketplace platforms.
- Booking and transaction workflows.
- Customer and vendor experiences.
- Operational management systems.

### Nonprofits & Impact
Focus:
- Digital service delivery.
- Programme and operations systems.
- Data and reporting workflows.
- Accessible digital platforms.

## Section 3: Industry detail pages or expandable sections

Each industry should have:
- Industry context.
- Common technology challenges.
- Relevant Taskive capabilities.
- Relevant portfolio examples where verified.
- CTA.

Do not suggest that Taskive has delivered a project in an industry unless there is evidence supporting that claim.

## Section 4: Cross-industry capability

Show that the same engineering disciplines can solve different business problems.

Visual:
A central Taskive engineering capability connected to the six industry areas.

## Section 5: CTA

`Let's discuss the technology challenges in your industry.`

CTA: `Start an Engagement`

---

# PAGE 11: OUR WORK / CASE STUDIES

**Route:** `/work` or `/case-studies`

**Purpose:** Demonstrate Taskive's experience through real products and engagements.

This page is essential to enterprise credibility.

## Section 1: Hero

Headline:
`Software built to solve real business problems.`

Supporting copy:
Explore products and platforms across different industries, from SaaS and operations to education and digital commerce.

## Section 2: Featured work

Display the portfolio:
- Skeduley.
- Opsly HR.
- EduPlan360.
- Kemuko.
- Kongila.

Use project screenshots and product imagery wherever approved.

## Section 3: Portfolio filters

Potential filters:
- SaaS & Technology.
- HR & People Operations.
- Education.
- Fintech & Payments.
- Marketplaces & Commerce.
- In Development.
- Confidential Engagements.

Only show filters that correspond to actual portfolio content.

## Section 4: Case study cards

Each card should contain:
- Product name.
- Industry/category.
- Short product description.
- Relevant service or engineering focus.
- Project status, where relevant.
- Case study link.

Use a varied editorial grid, not a uniform collection of small cards.

## Section 5: Final CTA

`Have a challenge that needs the right engineering partner?`

CTA: `Start an Engagement`

---

# PAGE 12: INDIVIDUAL CASE STUDY TEMPLATE

**Route:** `/work/[project-slug]`

Every project detail page should use a consistent information architecture while allowing different visual compositions based on the product.

## Required sections

### 1. Project hero
- Project name.
- Product category.
- One-sentence description.
- Approved product screenshot or visual.
- Relevant project status.

### 2. Project overview
Explain what the product is and the problem it addresses.

### 3. The challenge
Describe the business or operational problem.

### 4. The solution
Explain what was designed, built, integrated or improved.

### 5. Taskive's contribution
List only the work Taskive actually performed.

### 6. Product or technical highlights
Where approved, show:
- Key product features.
- System workflows.
- Architecture diagrams.
- Product interfaces.
- Integrations.

### 7. Outcomes
Use verified outcomes only.

If measurable business results are unavailable, focus on delivered capabilities rather than inventing metrics.

### 8. Related capabilities
Link to the relevant Taskive services.

### 9. Next project CTA
`Have a similar challenge? Let's discuss it.`

CTA: `Start an Engagement`

## Portfolio-specific presentation

### Skeduley
Present as a vertical SaaS product involving scheduling, bookings and payments.

Use approved product interface screenshots to show the actual product experience.

### Opsly HR
Present as an HR technology and enterprise talent/outsourcing platform.

Its appearance in Taskive's portfolio must not change Taskive's corporate positioning into recruitment or staffing.

### EduPlan360
Present as an education and study-abroad platform.

Use approved platform screenshots and explain the relevant product experience accurately.

### Kemuko
Present according to its verified consumer product positioning and current development status.

Do not imply that it is fully launched if it remains pre-launch or in early access.

### Kongila
Handle as a confidential engagement or in-development project where appropriate.

Do not disclose confidential client information, product details or screenshots without approval.

---

# PAGE 13: HOW WE WORK

**Route:** `/how-we-work`

**Purpose:** Make Taskive's delivery process understandable and reduce perceived engagement risk.

## Section 1: Hero

Headline:
`From business challenge to dependable technology.`

Supporting copy:
A structured approach to understanding problems, making technical decisions, delivering software and supporting what comes next.

## Section 2: Four-stage delivery model

### Discovery
- Understand business objectives.
- Identify users and requirements.
- Assess the existing environment.
- Establish scope and priorities.

### Architecture
- Define the technical approach.
- Identify dependencies and constraints.
- Plan system structure.
- Agree on delivery milestones.

### Delivery
- Design and engineer the solution.
- Test and validate functionality.
- Review progress.
- Prepare for deployment.

### Ownership
- Handover and documentation.
- Agreed post-launch support.
- Continued improvement.
- Ongoing engineering partnership where applicable.

## Section 3: How we collaborate

Explain:
- Communication routines.
- Project visibility.
- Reviews and approvals.
- Documentation.
- Technical decision-making.
- Escalation and issue handling.

Do not invent a fixed meeting schedule or service-level commitment.

## Section 4: Engagement flexibility

Explain how the process applies to both:
- Defined project engagements.
- Ongoing engineering partnerships.

Use a side-by-side comparison to show where the engagement lifecycle differs.

## Section 5: CTA

`Let's discuss how to approach your next project.`

CTA: `Start an Engagement`

---

# PAGE 14: ABOUT TASKIVE

**Route:** `/about`

**Purpose:** Explain the company's identity, philosophy and approach.

## Section 1: Hero

Headline:
`We build technology with business purpose.`

Supporting copy:
Taskive Technologies is a software engineering and technology consulting company focused on helping organisations design, build, modernise and operate digital systems.

Visual:
A refined company image, approved team photography or a technical product collage.

## Section 2: Company story

Explain:
- Why Taskive exists.
- The problems the company aims to solve.
- Its approach to software engineering.
- Its focus on meaningful business outcomes.

Use approved company history and facts only.

## Section 3: What we believe

Possible principles:
- Good technology starts with understanding the problem.
- Engineering decisions should support business outcomes.
- Software should be maintainable and useful beyond launch.
- Communication is part of good delivery.
- Technical ownership matters.

## Section 4: How we think about engineering

Present the Build → Transform → Scale → Operate model.

## Section 5: Leadership and team

Include:
- Approved leadership profiles.
- Verified professional biographies.
- Approved team photography.

Do not invent staff profiles, qualifications or company size.

## Section 6: Locations and collaboration

Present verified business contact locations and explain how Taskive works with Nigerian and international clients.

## Section 7: CTA

`Looking for a technology partner?`

CTA: `Start an Engagement`

---

# PAGE 15: INSIGHTS

**Route:** `/insights`

**Purpose:** Establish thought leadership and create useful entry points for organic search.

## Section 1: Hero

Headline:
`Perspectives on building better technology.`

Supporting copy:
Practical thinking on software engineering, product strategy, architecture, AI, integrations and digital transformation.

## Section 2: Featured article

Use a large editorial feature:
- Article image or illustration.
- Category.
- Title.
- Short excerpt.
- Publication date.
- Reading time.
- Read article CTA.

## Section 3: Article listing

Use a responsive editorial grid.

Possible categories:
- Product Strategy.
- Software Engineering.
- AI & Automation.
- Platform Modernization.
- Enterprise Technology.
- Digital Transformation.

Include search or category filtering when the content volume supports it.

## Section 4: Newsletter or updates

Only include this if Taskive intends to operate and maintain a mailing list.

Provide:
- Email field.
- Consent language.
- Clear submission feedback.
- Privacy link.

Do not add a non-functional subscription form.

---

# PAGE 16: INSIGHT ARTICLE

**Route:** `/insights/[article-slug]`

## Layout

### 1. Article header
- Category.
- Title.
- Excerpt.
- Author, where verified.
- Publication date.
- Reading time.

### 2. Featured image
Use relevant custom imagery, diagrams or approved illustrations.

### 3. Article body
- Clear heading hierarchy.
- Readable line length.
- Appropriate paragraph spacing.
- Lists and callouts.
- Code blocks or diagrams where relevant.

### 4. Related articles
Show relevant content.

### 5. Related Taskive service
Connect the article to a relevant service page where appropriate.

### 6. CTA
`Need help applying this to your business?`

CTA: `Start an Engagement`

---

# PAGE 17: START AN ENGAGEMENT

**Route:** `/start-an-engagement`

**Purpose:** Convert qualified visitors into project enquiries.

This is a high-priority conversion page.

## Section 1: Introductory content

Headline:
`Tell us what problem you need solved.`

Supporting copy:
Share a little about your organisation, the challenge you are facing and what you want to achieve. Our team will review your enquiry and determine the most useful next step.

Include a short reassurance statement:
- Enquiries are reviewed by the team.
- The next step may be an introductory conversation.
- Scope and delivery approach are discussed before a proposal is prepared.
- Confidentiality requirements can be discussed.

Only publish a specific response-time commitment if the company can consistently meet it.

## Section 2: Form layout

Desktop:
- Two-column layout.
- Left: explanation of the engagement process and contact reassurance.
- Right: the form.

Mobile:
- Single-column form.
- Introductory content first.
- Avoid a narrow or multi-column form.

### Form fields

**Step 1: Your details**
1. Full name — required.
2. Work email — required.
3. Company name — required.
4. Job title — optional.
5. Phone number — optional.
6. Country — required or clearly prompted where relevant.

**Step 2: Your organisation**
7. Company size — selection.
8. Industry — selection with an Other option.
9. Company website — optional.

**Step 3: Engagement details**
10. What do you need help with? — required selection.

Options:
- Product & Technology Strategy.
- Custom Software Engineering.
- Platform Modernization.
- AI & Intelligent Automation.
- Enterprise Integrations.
- Fractional CTO / Technical Advisory.
- Dedicated Product Development Team.
- Not sure yet.

11. What are you looking to achieve? — required long-text field.

12. Is this a new product or an existing system? — selection.
- New product or platform.
- Existing product or platform.
- Existing systems requiring improvement.
- A combination.
- Not sure.

13. Expected timeline — selection.
- Immediately.
- Within 1–3 months.
- Within 3–6 months.
- More than 6 months.
- Still exploring.

14. Estimated budget — optional selection or text field.
- Use ranges that reflect Taskive's actual commercial model.
- Do not force a budget answer if the client does not know yet.

15. Additional information — optional.

**Consent**
- Privacy notice acknowledgement.
- Permission to be contacted about the enquiry.

## Section 3: Form behaviour

- Clearly indicate required fields.
- Validate email format.
- Preserve entered data if validation fails.
- Display field-level error messages.
- Prevent accidental duplicate submissions.
- Show a loading state during submission.
- Provide clear success and error feedback.
- Make the form keyboard accessible.
- Do not clear form data when a recoverable submission error occurs.

## Section 4: Success state

Headline:
`Thank you for reaching out.`

Message:
Your enquiry has been submitted. The Taskive team will review the information and follow up using the contact details provided.

Show an appropriate next-step explanation.

Do not promise a response time unless it is operationally guaranteed.

---

# PAGE 18: BUILD AN OUTSOURCED PRODUCT TEAM

**Route:** `/build-a-product-team`

**Purpose:** Convert visitors specifically interested in a dedicated product engineering partnership.

This page must be distinct from the project enquiry page because the commercial intent is different.

## Section 1: Hero

Headline:
`Build a dedicated product engineering partnership.`

Supporting copy:
Tell us about your product, roadmap and current engineering needs. We will help explore an engagement structure that supports your next stage of development.

CTA:
`Tell Us About Your Team Needs`

## Section 2: Partnership explanation

Explain:
- How the partnership works.
- What capabilities may be included.
- How Taskive integrates into product delivery.
- How responsibilities and communication are agreed.
- How the engagement evolves with the roadmap.

## Section 3: Team-needs form

### Form fields

**Organisation details**
- Full name.
- Work email.
- Company name.
- Company website.
- Country.
- Company size.

**Product context**
- What product or platform are you building?
- Is the product already live?
- What stage is the product currently in?
- What are your most important roadmap priorities?

**Engineering requirements**
- What capabilities do you need?

Allow multiple selections:
- Product design.
- Frontend engineering.
- Backend engineering.
- Full-stack engineering.
- Technical architecture.
- Quality assurance.
- Delivery coordination.
- Technical leadership.
- Not sure / need guidance.

**Roles or capabilities required**

Allow the client to add roles or capability requirements as optional repeatable entries.

For each entry:
- Role or capability name.
- Number of people or level of capacity, if known.
- Seniority or experience expectation, if relevant.
- Additional context.

The form must not force clients to define every role before submitting.

Provide an alternative option:
`I'd like Taskive to recommend the team structure.`

**Engagement expectations**
- Expected start timeline.
- Expected partnership duration.
- Current team structure.
- Existing tools and workflows.
- Additional notes.

**Consent**
- Privacy notice acknowledgement.
- Contact permission.

## Section 4: Form behaviour

- Allow partial but meaningful submissions.
- Make role entries optional.
- Allow adding and removing role rows.
- Do not require a client to know the technical structure before speaking with Taskive.
- Preserve all entered data during validation.
- Display clear confirmation after submission.

## Section 5: Success state

Headline:
`Your product team enquiry has been received.`

Message:
Thank you for sharing your requirements. We will review your product context and engineering needs to determine the appropriate next conversation.

---

# PAGE 19: CONTACT

**Route:** `/contact`

**Purpose:** Provide a general contact route for visitors who are not ready to submit a detailed engagement enquiry.

## Section 1: Hero

Headline:
`Let's talk about what you're building.`

Supporting copy:
Whether you have a defined project, a platform challenge or a broader technology question, we'd be glad to hear from you.

## Section 2: Contact options

Show verified:
- General enquiry email.
- Business contact number, where available.
- Office or business locations.
- Relevant regional contact information.

## Section 3: General enquiry form

Fields:
- Full name.
- Email.
- Company.
- Subject.
- Message.
- Consent.

## Section 4: Direct routes

Provide clear links:
- Start an Engagement.
- Build an Outsourced Product Team.
- Explore Services.

Do not make the contact page compete with the main engagement conversion routes.

---

# PAGE 20: LEGAL AND SUPPORTING PAGES

Required pages:
- Privacy Policy.
- Terms of Use.
- Cookie Policy or Cookie Preferences, where applicable.
- Accessibility statement, if adopted.
- 404 page.

## 404 page

Headline:
`This page isn't where it should be.`

Supporting text:
The page may have moved or the link may be incorrect.

Actions:
- Return Home.
- Explore Services.
- Contact Taskive.

The 404 page should retain the website navigation and footer.

---

# 5. REUSABLE DESIGN COMPONENTS

The website should use a coherent component system without making every page look identical.

## 5.1 Buttons

Primary:
- Filled brand colour.
- High contrast.
- Clear hover and focus states.

Secondary:
- Neutral outline or subtle background.
- Used for supporting actions.

Text link:
- Used for less prominent navigation and supporting links.

Button sizes:
- Large: hero and major conversion actions.
- Medium: standard section actions.
- Small: compact card or navigation actions.

All buttons should have:
- Default state.
- Hover state.
- Focus state.
- Active state.
- Disabled state.
- Loading state where applicable.

## 5.2 Service components

Use several layouts:
- Feature service panel.
- Horizontal service row.
- Editorial service split.
- Compact related-service link.

Do not use the same card component for every service appearance.

## 5.3 Case study components

Create:
- Featured case study.
- Standard case study preview.
- Compact related project.
- Case study hero.
- Product screenshot gallery.
- Project metadata section.

## 5.4 Process components

Create:
- Horizontal process timeline.
- Vertical mobile timeline.
- Expandable process step.
- Process comparison.

## 5.5 CTA components

Create:
- Full-width CTA section.
- Compact inline CTA.
- Service-specific CTA.
- Form-side CTA panel.

## 5.6 Form components

Create consistent:
- Text input.
- Email input.
- Phone input.
- Select field.
- Multi-select field.
- Textarea.
- Checkbox.
- Radio group.
- Repeatable role/capability entry.
- Error message.
- Success message.
- Loading state.

---

# 6. INTERACTION AND MOTION DESIGN

Motion should improve comprehension and make the website feel polished. It must not become a distraction.

## 6.1 Recommended interactions

- Subtle fade and upward movement as sections enter the viewport.
- Small movement or colour transitions on interactive cards.
- Smooth navigation dropdowns.
- Accordion expansion for service explanations.
- Interactive process diagrams where they add genuine value.
- Subtle image transitions in portfolio sections.
- Clear form validation and submission feedback.

## 6.2 Motion restrictions

Avoid:
- Excessive parallax.
- Large animated backgrounds.
- Constant floating elements.
- Aggressive scroll-triggered animation.
- Long loading animations.
- Animations that delay access to content.
- Interactions that only work on hover.

Respect `prefers-reduced-motion`.

All important content must remain available when motion is disabled.

---

# 7. RESPONSIVE DESIGN REQUIREMENTS

The website must be designed intentionally for desktop, tablet and mobile, not simply scaled down.

## Desktop

- Full navigation.
- Multi-column layouts.
- Large typography.
- Editorial case study compositions.
- Detailed technical diagrams.
- Wider content sections.

## Tablet

- Simplified grids.
- Reduced section spacing.
- Adapted navigation.
- Two-column layouts only where they remain comfortable.
- Diagrams should scale without becoming unreadable.

## Mobile

Mobile is a first-class experience.

Requirements:
- Compact navigation.
- Clear single-column content flow.
- Large touch targets.
- No horizontal overflow.
- Shorter but complete section introductions.
- Simplified diagrams.
- Optimised product screenshots.
- Stacked comparison layouts.
- Readable forms.
- Sticky or easily accessible CTAs where appropriate.
- Avoid excessive card stacking.

### Specific mobile design guidance

**Hero**
- Headline first.
- Supporting text.
- Primary CTA.
- Secondary CTA.
- Visual beneath.

**Services**
- Use compact editorial rows or collapsible descriptions.
- Avoid large square cards that consume excessive vertical space.

**Portfolio**
- Use larger individual previews with readable project descriptions.
- Do not compress screenshots into tiny thumbnails.

**Comparison tables**
- Convert to stacked comparison panels or labelled rows.
- Preserve all comparison information.

**Forms**
- One field per row.
- Clear labels above fields.
- Comfortable spacing.
- Avoid placing multiple small inputs side by side.

---

# 8. ACCESSIBILITY REQUIREMENTS

Target WCAG 2.2 AA.

Requirements:
- Sufficient colour contrast.
- Keyboard-accessible navigation.
- Visible focus states.
- Semantic heading hierarchy.
- Descriptive link text.
- Form labels and error associations.
- Accessible dropdowns and accordions.
- Alt text for meaningful images.
- Decorative images hidden from assistive technology where appropriate.
- No interaction dependent exclusively on colour.
- No hover-only functionality.
- Reduced-motion support.
- Accessible modal and mobile menu behaviour.

Accessibility should be part of component design, not a final cosmetic check.

---

# 9. CONTENT AND VISUAL ASSET REQUIREMENTS

The visual quality of the website depends heavily on the quality of its actual product and engineering assets.

## 9.1 Required assets

- Official Taskive logo and variants.
- Brand colour specifications.
- Approved team or leadership photography.
- Product screenshots for Skeduley.
- Product screenshots for Opsly HR.
- Product screenshots for EduPlan360.
- Approved Kemuko product visuals.
- Approved Kongila visuals, if disclosure is permitted.
- Technical diagrams.
- Architecture illustrations.
- Approved client or partner logos, where applicable.
- Verified company contact information.

## 9.2 Image direction

Prioritise:
1. Real product interfaces.
2. Custom technical illustrations.
3. System architecture diagrams.
4. Approved company and team photography.
5. Carefully selected supporting imagery.

Avoid generic stock photographs as the main visual language.

## 9.3 Technical diagrams

Diagrams should be designed as proper visual communication assets.

Examples:
- Product discovery and architecture.
- System integration.
- Modernization journey.
- AI workflow.
- Engineering partnership structure.
- Delivery lifecycle.

They should be clean, labelled and understandable to non-technical decision-makers.

---

# 10. SEO AND CONTENT PRESENTATION

Each page must have:
- Unique page title.
- Unique meta description.
- One primary H1.
- Structured H2 and H3 headings.
- Descriptive image alt text.
- Internal links to related services and case studies.
- Relevant canonical URL.
- Appropriate social sharing metadata.

Implement structured data where appropriate:
- Organization.
- WebSite.
- BreadcrumbList.
- Article.
- Service, where supported by the content and applicable schema.

Do not add unsupported claims or keyword-stuffed copy.

The content should naturally target relevant search intent around:
- Software engineering company.
- Custom software development.
- Technology consulting.
- Enterprise software development.
- Platform modernization.
- AI automation solutions.
- API and enterprise integrations.
- Dedicated product engineering teams.

The SEO strategy should support both Nigerian and international search audiences without creating duplicate or artificial location pages.

---

# 11. PERFORMANCE AND TECHNICAL UX

The website should feel fast and reliable.

Requirements:
- Optimised image formats and responsive image sizes.
- Lazy-load below-the-fold images.
- Avoid unnecessary third-party scripts.
- Minimise layout shifts.
- Avoid oversized hero media.
- Use efficient font loading.
- Provide meaningful loading and error states.
- Keep animations lightweight.
- Ensure forms remain usable on slower connections.

Target Core Web Vitals:
- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

These are performance targets, not claims about current website performance.

---

# 12. ANALYTICS AND CONVERSION TRACKING

The redesign should support measurement of meaningful business outcomes.

Track:
- Homepage primary CTA clicks.
- Homepage secondary CTA clicks.
- Service page visits.
- Service-specific CTA clicks.
- Case study views.
- Engagement form starts.
- Engagement form submissions.
- Outsourced team form starts.
- Outsourced team form submissions.
- Contact form submissions.
- Form validation failures.
- Navigation interactions.

Where practical, capture:
- Referral source.
- Landing page.
- Selected service.
- Engagement type.
- Country or region at an appropriate aggregate level.

Respect privacy and applicable consent requirements.

Do not collect unnecessary personal data through analytics.

---

# 13. CONTENT MANAGEMENT AND PAGE MAINTENANCE

The site should be structured so the team can maintain content without redesigning pages.

Where a CMS is used, support:

**Services**
- Name.
- Slug.
- Summary.
- Description.
- Hero content.
- Capabilities.
- Deliverables.
- Related projects.
- CTA.

**Case studies**
- Project name.
- Slug.
- Category.
- Summary.
- Challenge.
- Solution.
- Taskive contribution.
- Outcomes.
- Images.
- Related services.
- Visibility/confidentiality status.

**Insights**
- Title.
- Slug.
- Category.
- Excerpt.
- Body.
- Featured image.
- Author.
- Publication date.
- SEO metadata.

The design must support content that is not yet available without displaying empty sections or fabricated information.

---

# 14. QUALITY ASSURANCE AND ACCEPTANCE CRITERIA

The redesign should not be considered complete merely because the pages have been implemented.

## Design acceptance

- The website clearly positions Taskive as a software engineering and technology consulting company.
- Recruitment and staffing language is absent from Taskive's corporate positioning.
- The enterprise audience is addressed clearly.
- Both project-based and ongoing engineering engagements are easy to understand.
- The primary and secondary conversion routes are obvious.
- Services are explained consistently.
- Portfolio content is accurate and approved.
- Confidential work is handled appropriately.
- Visual hierarchy is consistent.
- The design avoids repetitive card layouts and excessive empty space.
- The brand colour is used with restraint.
- Mobile layouts are intentionally designed.

## Functional acceptance

- Navigation works across desktop, tablet and mobile.
- All service links lead to the correct pages.
- Portfolio filters work where implemented.
- Case study links work.
- Forms validate correctly.
- Forms preserve user input after recoverable errors.
- Submission success and error states are implemented.
- Repeatable team capability fields work correctly.
- CTAs lead to the correct destinations.
- No placeholder links remain.
- No dead buttons or decorative controls are presented as functional.
- Analytics events fire for agreed conversion actions.

## Accessibility acceptance

- Keyboard navigation works.
- Focus states are visible.
- Form errors are accessible.
- Colour contrast meets WCAG 2.2 AA.
- Mobile menu is accessible.
- Motion preferences are respected.

## Performance acceptance

- Images are optimised.
- Layout shifts are controlled.
- Core Web Vitals targets are tested.
- Pages remain usable on mobile networks.
- No unnecessary scripts or oversized animations compromise performance.

---

# 15. DESIGN AND IMPLEMENTATION PRIORITIES

The website should be delivered in a deliberate order.

## Priority 1: Core acquisition experience

- Homepage.
- Services overview.
- Individual service pages.
- Dedicated Product Development Teams page.
- Start an Engagement form.
- Build an Outsourced Product Team form.
- Contact.
- Global navigation and footer.

These pages directly support the primary commercial objective.

## Priority 2: Credibility and decision support

- Industries.
- Our Work / Case Studies.
- Individual case studies.
- How We Work.
- About.

These pages help prospective clients evaluate Taskive before making contact.

## Priority 3: Authority and supporting experience

- Insights listing.
- Insight article template.
- Legal pages.
- 404 page.
- Additional content and conversion refinements.

---

# 16. FINAL DESIGN STANDARD

The final website should communicate five things within a short visit:

1. **What Taskive is:** A software engineering and technology consulting company.
2. **What Taskive does:** Strategy, software engineering, modernization, AI, integrations and technical advisory.
3. **How Taskive works:** Through defined projects and ongoing product engineering partnerships.
4. **Why a business should trust Taskive:** Clear processes, technical thinking, relevant work and accountable delivery.
5. **What to do next:** Start an engagement or discuss a dedicated engineering partnership.

The finished experience should feel like a credible technology partner capable of working on important business systems—not a generic agency selling development hours.

The guiding design principle is:

**Make the expertise visible. Make the work credible. Make the next step obvious.**