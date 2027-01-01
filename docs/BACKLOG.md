# TASKIVE TECHNOLOGIES
# MASTER WEBSITE DEVELOPMENT BACKLOG

**Project:** Taskive Technologies Corporate Website Rebuild  
**Document:** Master Development Backlog  
**Version:** 1.0  
**Status:** Ready for Development Planning  
**Project Type:** Corporate Website Redesign and Technical Rebuild  
**Primary Objective:** Build a premium, enterprise-oriented software engineering and technology consulting website that drives qualified business enquiries.

---

# 1. PROJECT DEFINITION

## 1.1 Project Vision

Rebuild the Taskive Technologies website into a modern, scalable and commercially effective corporate platform.

The website must establish Taskive as:

**The technical team behind your next platform.**

Taskive designs, builds, modernises and owns software for growing and enterprise companies.

The platform must communicate technical credibility, demonstrate delivery capabilities, showcase verified work and convert qualified visitors into business enquiries.

## 1.2 Business Positioning Rules

All development tasks must preserve the following positioning.

Taskive's core services:

1. Product & Technology Strategy.
2. Custom Software Engineering.
3. Platform Modernization.
4. AI & Intelligent Automation.
5. Enterprise Integrations.
6. Fractional CTO & Technical Advisory.

Additional engagement offering:

7. Dedicated Outsourced Product Development Teams.

The dedicated product development team offering is an engineering partnership involving product design, engineering and delivery. It must not be positioned as recruitment, staffing placement or a talent marketplace.

## 1.3 Portfolio and Content Context

The website may feature the following projects, subject to verified content and approved visibility:

- Skeduley.
- Opsly HR.
- EduPlan360.
- Kemuko.
- Kongila.

Content must accurately reflect each project's actual stage and Taskive's involvement.

Confidential projects must not expose restricted information. In-development and pre-launch projects must not be represented as completed products.

## 1.4 Backlog Execution Rules

Every backlog item must follow these rules:

1. Do not implement tasks outside the assigned backlog item unless explicitly approved.
2. Inspect the existing code before modifying it.
3. Reuse working code where appropriate.
4. Do not replace existing functionality without understanding its dependencies.
5. Follow the approved content blueprint, UI/UX document and technical specification.
6. Do not invent content, business claims, testimonials or metrics.
7. Do not introduce unnecessary packages or services.
8. Do not mark a task complete without verification.
9. Document changes and any relevant technical decisions.
10. Identify blockers instead of silently working around them.

## 1.5 Task Status Definitions

| Status | Meaning |
|---|---|
| Not Started | No implementation has begun |
| Ready | Dependencies are satisfied and the task can begin |
| In Progress | Implementation is underway |
| In Review | Implementation is complete and awaiting review |
| Testing | Undergoing functional or technical testing |
| Blocked | Cannot proceed because of a dependency or unresolved issue |
| Done | Acceptance criteria have been met and verified |
| Deferred | Intentionally postponed with approval |

---

# 2. MASTER BACKLOG OVERVIEW

The project is divided into 16 epics.

| Epic | Name | Priority |
|---|---|---|
| EPIC 01 | Project Audit and Technical Discovery | Critical |
| EPIC 02 | Architecture and Development Foundation | Critical |
| EPIC 03 | Design System and Shared Components | Critical |
| EPIC 04 | Global Navigation and Website Layout | Critical |
| EPIC 05 | Homepage | Critical |
| EPIC 06 | Services and Service Detail Pages | High |
| EPIC 07 | Dedicated Product Development Teams | High |
| EPIC 08 | Industries | High |
| EPIC 09 | Work and Case Studies | High |
| EPIC 10 | How We Work and About | High |
| EPIC 11 | Insights and Editorial Content | Medium |
| EPIC 12 | Forms and Lead Generation Infrastructure | Critical |
| EPIC 13 | CMS and Content Management | High |
| EPIC 14 | SEO and Discoverability | High |
| EPIC 15 | Security, Performance and Accessibility | Critical |
| EPIC 16 | QA, Deployment and Post-Launch | Critical |

Priorities:

- **Critical:** Required for a functional, safe and coherent launch.
- **High:** Important for the complete approved website experience.
- **Medium:** Important but can follow the core launch work if necessary.

---

# 3. DETAILED DEVELOPMENT BACKLOG

# EPIC 01 — PROJECT AUDIT AND TECHNICAL DISCOVERY

**Objective:** Understand the current website, codebase, infrastructure and implementation before making changes.

### TASK-001: Audit the existing repository

**Priority:** Critical  
**Dependencies:** None

Activities:
- Inspect the complete project structure.
- Identify framework and version.
- Identify dependencies and package manager.
- Identify build and deployment configuration.
- Inspect existing pages and routes.
- Identify existing reusable components.
- Inspect global styles.
- Identify existing assets.
- Review environment variable usage.
- Identify current integrations.

**Acceptance criteria:**
- Existing architecture is documented.
- Framework and dependencies are identified.
- Current routes are inventoried.
- Existing functionality is identified.
- Technical risks are documented.
- No code is changed during the initial audit.

### TASK-002: Audit the current visual implementation

**Priority:** Critical  
**Dependencies:** TASK-001

Activities:
- Review all existing pages.
- Identify reusable visual patterns.
- Identify inconsistent spacing and typography.
- Identify outdated sections.
- Identify mobile responsiveness issues.
- Identify redundant or repetitive layouts.
- Compare current implementation with the approved UI/UX document.

**Acceptance criteria:**
- Every existing page has been reviewed.
- Visual gaps are documented.
- Reusable design elements are identified.
- Required redesign areas are listed.

### TASK-003: Audit existing functionality

**Priority:** Critical  
**Dependencies:** TASK-001

Activities:
- Test navigation.
- Test existing CTAs.
- Test forms.
- Test API endpoints.
- Test existing integrations.
- Test dynamic routes.
- Test current SEO implementation.
- Identify broken links and non-functional elements.

**Acceptance criteria:**
- Existing working functionality is recorded.
- Broken functionality is documented.
- Critical dependencies are identified.
- Existing features that must be preserved are documented.

### TASK-004: Establish implementation baseline

**Priority:** Critical  
**Dependencies:** TASK-001, TASK-002, TASK-003

Activities:
- Record current build status.
- Record existing deployment status.
- Run available tests.
- Run baseline Lighthouse checks.
- Record major console errors.
- Record current performance issues.

**Acceptance criteria:**
- Baseline technical report exists.
- Existing issues are documented.
- Development team understands the current state before rebuilding.

### TASK-005: Create the implementation plan

**Priority:** Critical  
**Dependencies:** TASK-004

Activities:
- Map approved pages to existing or new routes.
- Map existing components to planned reusable components.
- Identify architecture changes.
- Identify dependencies between tasks.
- Identify external service requirements.
- Establish the implementation sequence.

**Acceptance criteria:**
- Development sequence is approved.
- No major architectural change is made without justification.
- Each backlog epic has a clear implementation path.

---

# EPIC 02 — ARCHITECTURE AND DEVELOPMENT FOUNDATION

**Objective:** Establish a stable technical foundation for the new website.

### TASK-006: Establish project development conventions

**Priority:** Critical  
**Dependencies:** TASK-005

Activities:
- Define naming conventions.
- Define folder organisation.
- Define component conventions.
- Define TypeScript conventions if applicable.
- Define styling conventions.
- Define error-handling conventions.
- Define reusable utility patterns.

**Acceptance criteria:**
- Project conventions are documented.
- New development follows the agreed structure.
- Existing architecture is not unnecessarily duplicated.

### TASK-007: Refactor application structure

**Priority:** Critical  
**Dependencies:** TASK-006

Activities:
- Establish the approved application structure.
- Separate layout, page and reusable component concerns.
- Organise content and data.
- Organise integrations.
- Organise form validation.
- Organise shared utilities.

**Acceptance criteria:**
- Application structure is maintainable.
- Shared logic is not unnecessarily duplicated.
- Existing functionality remains operational.

### TASK-008: Establish global design tokens

**Priority:** Critical  
**Dependencies:** TASK-006

Implement centralised design tokens for:

- Brand colours.
- Neutral colours.
- Typography.
- Font weights.
- Font sizes.
- Spacing.
- Border radius.
- Borders.
- Shadows.
- Container widths.
- Breakpoints.
- Transition durations.

**Acceptance criteria:**
- Tokens are centrally defined.
- Components use shared tokens.
- The approved brand palette is preserved.
- No arbitrary styling inconsistencies are introduced.

### TASK-009: Establish global typography

**Priority:** High  
**Dependencies:** TASK-008

Activities:
- Configure approved fonts.
- Establish heading hierarchy.
- Establish body typography.
- Establish button typography.
- Establish responsive font sizes.
- Configure appropriate font loading.

**Acceptance criteria:**
- Typography is consistent.
- Text remains readable across screen sizes.
- Font loading does not create avoidable layout shifts.

### TASK-010: Establish responsive layout utilities

**Priority:** Critical  
**Dependencies:** TASK-008

Activities:
- Implement shared page containers.
- Implement responsive grids.
- Implement spacing utilities.
- Establish content width rules.
- Establish responsive breakpoints.

**Acceptance criteria:**
- Layout utilities are reusable.
- No horizontal overflow is introduced.
- Layouts work across mobile, tablet and desktop.

### TASK-011: Configure environment and deployment settings

**Priority:** Critical  
**Dependencies:** TASK-006

Activities:
- Review environment variables.
- Separate development and production configurations.
- Verify hosting configuration.
- Configure required build commands.
- Configure production environment variables securely.

**Acceptance criteria:**
- Development build works.
- Production build works.
- No secret credentials are exposed.
- Deployment configuration is documented.

---

# EPIC 03 — DESIGN SYSTEM AND SHARED COMPONENTS

**Objective:** Build the reusable interface foundation for all pages.

### TASK-012: Build PageContainer component

**Priority:** Critical  
**Dependencies:** TASK-008, TASK-010

Acceptance criteria:
- Supports responsive padding.
- Supports maximum width.
- Supports consistent alignment.
- Can be reused across all page types.

### TASK-013: Build SectionHeader component

**Priority:** High  
**Dependencies:** TASK-009, TASK-012

Support:
- Eyebrow text.
- Heading.
- Description.
- Optional CTA.
- Alignment variants.

### TASK-014: Build reusable Button component

**Priority:** Critical  
**Dependencies:** TASK-008

Support:
- Primary.
- Secondary.
- Tertiary or text.
- Dark and light variants where needed.
- Hover state.
- Focus state.
- Disabled state.
- Loading state.
- Link and button semantics.

### TASK-015: Build reusable Link component

**Priority:** High  
**Dependencies:** TASK-014

Acceptance criteria:
- Consistent link styling.
- External link handling.
- Appropriate accessibility attributes.
- No decorative interaction without a working destination.

### TASK-016: Build Hero component family

**Priority:** Critical  
**Dependencies:** TASK-012, TASK-013, TASK-014

Implement distinct variants:
- Homepage hero.
- Service hero.
- Industry hero.
- Case study hero.
- Article hero.
- Standard interior page hero.

Acceptance criteria:
- Each variant supports its required content.
- Mobile layout is intentionally designed.
- Hero visuals do not cause layout instability.
- Different page types are not forced into one identical hero design.

### TASK-017: Build reusable Card components

**Priority:** High  
**Dependencies:** TASK-008, TASK-012

Implement variants for:
- Service.
- Industry.
- Case study.
- Insight.
- Capability.
- CTA.

Acceptance criteria:
- Components support appropriate content lengths.
- Visual layouts can vary.
- Cards are accessible and responsive.
- No unnecessary rigid square-card pattern.

### TASK-018: Build CTASection component

**Priority:** Critical  
**Dependencies:** TASK-014, TASK-016

Acceptance criteria:
- Supports different CTA messages.
- Supports one or two CTA actions where appropriate.
- Supports background variants.
- Works across desktop and mobile.

### TASK-019: Build Breadcrumb component

**Priority:** High  
**Dependencies:** TASK-012

Acceptance criteria:
- Supports dynamic page hierarchy.
- Uses semantic navigation.
- Works on narrow screens.
- Can support breadcrumb structured data.

### TASK-020: Build reusable form controls

**Priority:** Critical  
**Dependencies:** TASK-008, TASK-009

Implement:
- Text input.
- Email input.
- URL input.
- Select.
- Textarea.
- Checkbox.
- Radio group.
- Multi-select.
- Form section.
- Error message.
- Helper text.

Acceptance criteria:
- Consistent appearance.
- Accessible labels.
- Required and optional states.
- Error and disabled states.
- Mobile usability.

### TASK-021: Build global loading, error and success components

**Priority:** High  
**Dependencies:** TASK-014, TASK-020

Acceptance criteria:
- Reusable loading indicators.
- Reusable error states.
- Reusable success states.
- Clear empty states.
- Accessible status announcements.

---

# EPIC 04 — GLOBAL NAVIGATION AND WEBSITE LAYOUT

**Objective:** Establish consistent navigation and shared page structure.

### TASK-022: Implement global site header

**Priority:** Critical  
**Dependencies:** TASK-012, TASK-014

Acceptance criteria:
- Displays Taskive branding.
- Displays primary navigation.
- Displays main CTA.
- Supports desktop and mobile.
- Remains visually consistent across all public pages.

### TASK-023: Implement services dropdown or mega menu

**Priority:** Critical  
**Dependencies:** TASK-022

Include:
- Product & Technology Strategy.
- Custom Software Engineering.
- Platform Modernization.
- AI & Intelligent Automation.
- Enterprise Integrations.
- Fractional CTO & Technical Advisory.
- Dedicated Product Development Teams.

Acceptance criteria:
- All links work.
- Supports keyboard navigation.
- Supports touch interaction.
- Has appropriate focus and hover states.
- Closes appropriately after navigation.

### TASK-024: Implement mobile navigation drawer

**Priority:** Critical  
**Dependencies:** TASK-022, TASK-023

Acceptance criteria:
- Menu opens and closes correctly.
- Navigation remains accessible.
- Focus is managed appropriately.
- Background interaction is controlled when the drawer is open.
- Menu works across mobile screen sizes.

### TASK-025: Implement global footer

**Priority:** Critical  
**Dependencies:** TASK-012, TASK-014

Include:
- Company introduction.
- Services navigation.
- Main navigation.
- Contact details.
- Verified social links.
- Legal links.
- Copyright information.

Acceptance criteria:
- All links work.
- Content is centrally managed.
- Layout is responsive.

### TASK-026: Implement global page layouts

**Priority:** Critical  
**Dependencies:** TASK-012, TASK-022, TASK-025

Acceptance criteria:
- Shared layouts are available.
- Header and footer are consistent.
- Page content has predictable spacing.
- No unwanted layout shifts occur between routes.

---

# EPIC 05 — HOMEPAGE

**Objective:** Build the primary commercial landing experience.

### TASK-027: Implement homepage hero

**Priority:** Critical  
**Dependencies:** TASK-016, TASK-022

Heading:

"The technical team behind your next platform."

Primary CTA:
- Start an Engagement.

Secondary CTA:
- Explore Our Work.

Acceptance criteria:
- Communicates Taskive's positioning immediately.
- Uses approved visual direction.
- Includes working CTAs.
- Works on mobile and desktop.

### TASK-028: Implement homepage introduction

**Priority:** High  
**Dependencies:** TASK-013

Activities:
- Introduce Taskive's business.
- Explain the types of organisations it supports.
- Explain its engineering and technology consulting role.

Acceptance criteria:
- Clear business positioning.
- No staffing or recruitment language.
- Concise and credible messaging.

### TASK-029: Implement Build, Transform, Scale and Operate section

**Priority:** High  
**Dependencies:** TASK-017

Present the different ways Taskive supports businesses across the software lifecycle.

Acceptance criteria:
- Clearly communicates the distinctions.
- Links to relevant services.
- Uses a suitable editorial layout.

### TASK-030: Implement homepage services overview

**Priority:** Critical  
**Dependencies:** TASK-017

Display the six core services.

Acceptance criteria:
- All approved services are represented.
- Each service links to its detail page.
- Descriptions are accurate.
- Visual presentation is consistent without being repetitive.

### TASK-031: Implement engagement models section

**Priority:** Critical  
**Dependencies:** TASK-017

Explain:
- Project-based delivery.
- Dedicated outsourced product development teams.

Acceptance criteria:
- Distinctions are clear.
- Dedicated teams are described as engineering partnerships.
- Each engagement model has a relevant CTA.

### TASK-032: Implement featured work section

**Priority:** High  
**Dependencies:** TASK-017

Display selected portfolio projects.

Acceptance criteria:
- Uses verified project information.
- Links to appropriate case studies.
- Does not display confidential information.
- Project stage is accurately represented.

### TASK-033: Implement industries section

**Priority:** High  
**Dependencies:** TASK-017

Display Taskive's relevant industry experience.

Acceptance criteria:
- Industry links work.
- Industry descriptions are accurate.
- Section supports future additions.

### TASK-034: Implement delivery process section

**Priority:** High  
**Dependencies:** TASK-017

Display:

Discovery → Architecture → Delivery → Ownership.

Acceptance criteria:
- Stages are clear.
- Each stage has supporting context.
- Visual presentation works on mobile.

### TASK-035: Implement Taskive differentiators section

**Priority:** High  
**Dependencies:** TASK-017

Present:
- Senior-led delivery.
- Business-first decisions.
- Direct communication.

Acceptance criteria:
- Uses approved differentiators.
- Does not add unverified claims.
- Clearly communicates value.

### TASK-036: Implement homepage final CTA

**Priority:** Critical  
**Dependencies:** TASK-018

Acceptance criteria:
- Strong closing conversion message.
- Working engagement CTA.
- Appropriate alternative pathway for product team enquiries.

---

# EPIC 06 — SERVICES AND SERVICE DETAIL PAGES

**Objective:** Build a complete service discovery and conversion experience.

### TASK-037: Implement services overview page

**Priority:** Critical  
**Dependencies:** TASK-017, TASK-026

Include:
- Services introduction.
- Six core service areas.
- Service summaries.
- Relevant capabilities.
- Engagement pathways.
- Final CTA.

Acceptance criteria:
- All six services are represented.
- Links to individual pages work.
- Content is accurate.
- Page is responsive.

### TASK-038: Implement Product & Technology Strategy page

**Priority:** High  
**Dependencies:** TASK-016, TASK-037

Include:
- Service overview.
- Business problems addressed.
- Discovery.
- Technical due diligence.
- Product roadmapping.
- Deliverables.
- Engagement process.
- CTA.

### TASK-039: Implement Custom Software Engineering page

**Priority:** High  
**Dependencies:** TASK-016, TASK-037

Include:
- Custom software capabilities.
- Web platforms.
- Internal business systems.
- Customer-facing products.
- Engineering approach.
- Delivery process.
- Relevant work.
- CTA.

### TASK-040: Implement Platform Modernization page

**Priority:** High  
**Dependencies:** TASK-016, TASK-037

Include:
- Legacy platform challenges.
- Re-architecture.
- Modernisation approach.
- Migration considerations.
- Integration.
- Performance and maintainability considerations.
- CTA.

### TASK-041: Implement AI & Intelligent Automation page

**Priority:** High  
**Dependencies:** TASK-016, TASK-037

Include:
- Applied AI.
- Workflow automation.
- Intelligent systems.
- Practical business use cases.
- Integration.
- Implementation approach.
- CTA.

Avoid suggesting that every problem requires AI.

### TASK-042: Implement Enterprise Integrations page

**Priority:** High  
**Dependencies:** TASK-016, TASK-037

Include:
- API integrations.
- Payment systems.
- HR systems.
- CRM integrations.
- Data pipelines.
- System interoperability.
- CTA.

### TASK-043: Implement Fractional CTO and Technical Advisory page

**Priority:** High  
**Dependencies:** TASK-016, TASK-037

Include:
- Technical leadership.
- Architecture decisions.
- Product technology direction.
- Engineering oversight.
- Technical due diligence.
- CTA.

### TASK-044: Implement related services and related work sections

**Priority:** High  
**Dependencies:** TASK-038 through TASK-043

Acceptance criteria:
- Service relationships are configurable.
- Related work links to verified projects.
- No irrelevant or fabricated relationships are displayed.

---

# EPIC 07 — DEDICATED PRODUCT DEVELOPMENT TEAMS

**Objective:** Present Taskive's outsourced product development team offering as a long-term engineering partnership.

### TASK-045: Implement dedicated product teams landing page

**Priority:** High  
**Dependencies:** TASK-016, TASK-018

Include:
- Offering introduction.
- Business problems addressed.
- How the model works.
- Product design, engineering and delivery capabilities.
- Roadmap alignment.
- Team collaboration model.
- Engagement expectations.
- CTA.

### TASK-046: Implement team capability presentation

**Priority:** High  
**Dependencies:** TASK-017, TASK-045

Present relevant capabilities:
- Product management.
- Product design.
- Frontend engineering.
- Backend engineering.
- Full-stack engineering.
- Mobile engineering.
- AI and machine learning engineering.
- DevOps and cloud engineering.
- QA and testing.
- Technical leadership.

Do not imply that every capability is automatically included in every engagement.

### TASK-047: Implement team engagement process

**Priority:** High  
**Dependencies:** TASK-045

Include:
- Discovery.
- Capability assessment.
- Team structure recommendation.
- Roadmap alignment.
- Delivery setup.
- Ongoing collaboration.

### TASK-048: Implement product team enquiry CTA and form entry

**Priority:** Critical  
**Dependencies:** TASK-045, TASK-046

Acceptance criteria:
- CTA opens the correct enquiry route.
- User can request Taskive's recommendation.
- No recruitment-style language is introduced.

---

# EPIC 08 — INDUSTRIES

**Objective:** Communicate Taskive's experience across relevant industries.

### TASK-049: Implement industries overview page

**Priority:** High  
**Dependencies:** TASK-017, TASK-026

Include:
- Industry introduction.
- Industry overview sections.
- Related services.
- Related work.
- CTA.

### TASK-050: Implement industry detail page template

**Priority:** High  
**Dependencies:** TASK-049

The template must support:
- Industry name.
- Introduction.
- Business challenges.
- Relevant technical solutions.
- Related services.
- Related case studies.
- CTA.

### TASK-051: Add approved industry content

**Priority:** High  
**Dependencies:** TASK-050

Industries:
- SaaS & Technology.
- HR & People Operations.
- Education & EdTech.
- Fintech & Payments.
- Marketplaces & Commerce.
- Nonprofits & Impact.

Acceptance criteria:
- Industry content is accurate.
- No unsupported expertise claims are introduced.
- Relevant service and portfolio relationships are configured.

---

# EPIC 09 — WORK AND CASE STUDIES

**Objective:** Build a credible portfolio experience.

### TASK-052: Implement Work overview page

**Priority:** High  
**Dependencies:** TASK-017, TASK-026

Include:
- Work introduction.
- Featured projects.
- Project categories.
- Case study links.
- CTA.

### TASK-053: Implement case study card and listing components

**Priority:** High  
**Dependencies:** TASK-017

Acceptance criteria:
- Cards support project name, summary and category.
- Visuals are responsive.
- Confidential projects are excluded.
- Project stage can be communicated accurately.

### TASK-054: Implement case study detail template

**Priority:** High  
**Dependencies:** TASK-016, TASK-019

Support:
- Project overview.
- Challenge.
- Solution.
- Services delivered.
- Deliverables.
- Verified outcomes.
- Technologies where approved.
- Project visuals.
- Related projects.

### TASK-055: Add Skeduley case study

**Priority:** High  
**Dependencies:** TASK-054

Use verified information relating to its vertical SaaS, scheduling, booking and payment capabilities.

### TASK-056: Add Opsly HR case study

**Priority:** High  
**Dependencies:** TASK-054

Present it as a portfolio product involving HR technology and enterprise talent/outsourcing capabilities.

Do not reposition Taskive itself as an HR marketplace.

### TASK-057: Add EduPlan360 case study

**Priority:** High  
**Dependencies:** TASK-054

Use verified information about its global study-abroad platform and student portal.

### TASK-058: Add Kemuko project entry

**Priority:** High  
**Dependencies:** TASK-054

Accurately communicate its pre-launch or early-access status where applicable.

### TASK-059: Add Kongila project entry where approved

**Priority:** High  
**Dependencies:** TASK-054

Maintain confidentiality.

Do not publish restricted project details, private client information or unapproved screenshots.

### TASK-060: Implement related projects and portfolio navigation

**Priority:** Medium  
**Dependencies:** TASK-055 through TASK-059

Acceptance criteria:
- Related projects are relevant.
- Navigation works.
- No unavailable or confidential project is surfaced.

---

# EPIC 10 — HOW WE WORK AND ABOUT

**Objective:** Establish credibility and explain Taskive's operating philosophy.

### TASK-061: Implement How We Work page

**Priority:** High  
**Dependencies:** TASK-017, TASK-026

Include:
- Discovery.
- Architecture.
- Delivery.
- Ownership.
- Collaboration approach.
- Communication.
- Delivery expectations.
- CTA.

### TASK-062: Implement delivery process visualisation

**Priority:** High  
**Dependencies:** TASK-061

Acceptance criteria:
- Process is visually clear.
- Steps are understandable.
- Layout adapts to mobile.
- No unnecessary animation.

### TASK-063: Implement About page

**Priority:** High  
**Dependencies:** TASK-016, TASK-026

Include:
- Taskive introduction.
- Company philosophy.
- Technical approach.
- Business-first approach.
- Senior-led delivery.
- Direct communication.
- CTA.

Do not invent company history, employee counts or credentials.

### TASK-064: Implement contact information section

**Priority:** High  
**Dependencies:** TASK-063

Use verified company contact information and approved locations.

Acceptance criteria:
- Contact information is accurate.
- Email and phone links work where provided.
- No unverified addresses are published.

---

# EPIC 11 — INSIGHTS AND EDITORIAL CONTENT

**Objective:** Establish a scalable content publishing experience.

### TASK-065: Implement Insights listing page

**Priority:** Medium  
**Dependencies:** TASK-017, TASK-026

Include:
- Featured article.
- Article list.
- Categories.
- Publication dates.
- Pagination or load-more behaviour where appropriate.

### TASK-066: Implement article detail template

**Priority:** Medium  
**Dependencies:** TASK-016, TASK-019

Include:
- Article title.
- Author.
- Publication date.
- Featured image.
- Article content.
- Related articles.
- Share metadata.
- CTA.

### TASK-067: Implement article categories and filtering

**Priority:** Medium  
**Dependencies:** TASK-065

Acceptance criteria:
- Categories can be managed.
- Filtering works.
- Empty states are handled.
- Filters remain usable on mobile.

### TASK-068: Implement article metadata and reading information

**Priority:** Medium  
**Dependencies:** TASK-066

Support:
- Reading time.
- Author information.
- Updated date.
- SEO metadata.

---

# EPIC 12 — FORMS AND LEAD GENERATION INFRASTRUCTURE

**Objective:** Ensure all commercial enquiries are captured reliably.

### TASK-069: Design and implement form validation architecture

**Priority:** Critical  
**Dependencies:** TASK-020, TASK-021

Acceptance criteria:
- Reusable validation patterns.
- Client and server validation.
- Consistent error structures.
- Clear field-level feedback.

### TASK-070: Implement general engagement form

**Priority:** Critical  
**Dependencies:** TASK-069

Route:
`/start-an-engagement`

Implement all approved fields and behaviours.

### TASK-071: Implement product team enquiry form

**Priority:** Critical  
**Dependencies:** TASK-069

Route:
`/build-a-product-team`

Implement:
- Product context.
- Capability selection.
- Repeatable role/capability entries.
- Optional team recommendation.
- Engagement expectations.

### TASK-072: Implement contact form

**Priority:** High  
**Dependencies:** TASK-069

Route:
`/contact`

### TASK-073: Implement enquiry API endpoints

**Priority:** Critical  
**Dependencies:** TASK-070, TASK-071, TASK-072

Suggested endpoints:

- `POST /api/enquiries`
- `POST /api/enquiries/product-team`
- `POST /api/contact`

Acceptance criteria:
- Payload validation.
- Error handling.
- Secure data processing.
- Predictable response structure.
- Appropriate rate limiting.

### TASK-074: Implement enquiry storage

**Priority:** Critical  
**Dependencies:** TASK-073

Acceptance criteria:
- Successful submissions are persisted.
- Each enquiry receives a unique identifier.
- Submission timestamp is recorded.
- Enquiry type is recorded.
- Sensitive information is protected.
- Data can be retrieved by authorised administrators.

### TASK-075: Implement email notifications

**Priority:** Critical  
**Dependencies:** TASK-074

Implement:
- Internal enquiry notifications.
- User confirmation emails.
- Branded templates.
- Failure logging.

### TASK-076: Implement spam and abuse protection

**Priority:** Critical  
**Dependencies:** TASK-073

Implement appropriate:
- Rate limiting.
- Spam protection.
- Request validation.
- Duplicate submission protection.

### TASK-077: Implement form success and failure states

**Priority:** Critical  
**Dependencies:** TASK-070, TASK-071, TASK-072

Acceptance criteria:
- Success confirmation is displayed.
- Errors are understandable.
- Entered data is preserved after recoverable failures.
- Loading states prevent accidental repeated submissions.

### TASK-078: Prepare CRM integration

**Priority:** Medium  
**Dependencies:** TASK-074, TASK-075

Acceptance criteria:
- Integration architecture is documented.
- CRM mapping is defined.
- Failed CRM requests do not lose enquiries.
- CRM integration can be enabled without restructuring the forms.

---

# EPIC 13 — CMS AND CONTENT MANAGEMENT

**Objective:** Make the website maintainable without requiring developers to edit every content update.

### TASK-079: Assess and select CMS approach

**Priority:** High  
**Dependencies:** TASK-005

Evaluate:
- Existing CMS.
- Structured local content.
- Sanity.
- Contentful.
- Strapi.
- Payload CMS.

Acceptance criteria:
- CMS decision is documented.
- Hosting and pricing implications are understood.
- No unnecessary service is introduced.

### TASK-080: Implement content schemas

**Priority:** High  
**Dependencies:** TASK-079

Create schemas for:
- Services.
- Industries.
- Case studies.
- Insights.
- Global site configuration.

### TASK-081: Implement content retrieval layer

**Priority:** High  
**Dependencies:** TASK-080

Acceptance criteria:
- Content is retrieved consistently.
- Draft and published states are handled.
- Missing content is handled safely.
- Data access is reusable.

### TASK-082: Implement content publishing workflow

**Priority:** High  
**Dependencies:** TASK-081

Support:
- Draft.
- Preview.
- Publish.
- Update.
- Unpublish.

### TASK-083: Implement global site content management

**Priority:** Medium  
**Dependencies:** TASK-081

Manage:
- Footer.
- Contact information.
- Social links.
- Navigation.
- Global CTA content.
- Default SEO information.

### TASK-084: Implement CMS access control

**Priority:** Critical  
**Dependencies:** TASK-080

Acceptance criteria:
- Administrative access is restricted.
- Unauthorised users cannot edit content.
- Confidential content is not exposed.
- Appropriate authentication is configured.

---

# EPIC 14 — SEO AND DISCOVERABILITY

**Objective:** Establish a complete search-friendly technical foundation.

### TASK-085: Implement page metadata system

**Priority:** High  
**Dependencies:** TASK-026

Support:
- Title.
- Description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- No-index setting.

### TASK-086: Implement dynamic metadata

**Priority:** High  
**Dependencies:** TASK-081, TASK-085

Support dynamic metadata for:
- Services.
- Industries.
- Case studies.
- Insights.

### TASK-087: Implement sitemap

**Priority:** High  
**Dependencies:** TASK-085

Acceptance criteria:
- Published public pages are included.
- Draft and confidential pages are excluded.
- Sitemap updates appropriately when content changes.

### TASK-088: Implement robots.txt

**Priority:** High  
**Dependencies:** TASK-085

Acceptance criteria:
- Search engine access is configured correctly.
- Private and restricted routes are not unintentionally exposed.
- Sitemap location is included.

### TASK-089: Implement structured data

**Priority:** High  
**Dependencies:** TASK-085

Implement relevant:
- Organization.
- WebSite.
- Service.
- BreadcrumbList.
- Article or BlogPosting.

Acceptance criteria:
- Data reflects visible content.
- No fake ratings or endorsements.
- Structured data validates.

### TASK-090: Implement social sharing metadata

**Priority:** Medium  
**Dependencies:** TASK-085

Acceptance criteria:
- Appropriate Open Graph images.
- Correct titles.
- Correct descriptions.
- Consistent branding.

### TASK-091: Audit internal links and indexing

**Priority:** High  
**Dependencies:** TASK-087, TASK-088

Acceptance criteria:
- No broken internal links.
- No accidental no-index directives.
- No duplicate canonical issues.
- Confidential routes remain inaccessible.

---

# EPIC 15 — SECURITY, PERFORMANCE AND ACCESSIBILITY

**Objective:** Ensure the website is safe, performant and accessible.

### TASK-092: Implement security headers

**Priority:** Critical  
**Dependencies:** TASK-011

Configure appropriate:
- Content Security Policy.
- X-Content-Type-Options.
- Referrer Policy.
- Frame protection.
- Other relevant security headers.

### TASK-093: Secure environment variables

**Priority:** Critical  
**Dependencies:** TASK-011

Acceptance criteria:
- Secrets remain server-side.
- Production credentials are not committed.
- Public environment variables are appropriately limited.

### TASK-094: Implement API security

**Priority:** Critical  
**Dependencies:** TASK-073

Acceptance criteria:
- Input validation.
- Rate limiting.
- Request size limits.
- Safe error handling.
- No sensitive information in error responses.

### TASK-095: Optimise image delivery

**Priority:** High  
**Dependencies:** TASK-016

Implement:
- Appropriate image formats.
- Responsive image sizes.
- Lazy loading.
- Correct image dimensions.
- Priority loading for critical hero assets.

### TASK-096: Optimise font delivery

**Priority:** High  
**Dependencies:** TASK-009

Acceptance criteria:
- Fonts load efficiently.
- Unnecessary font weights are removed.
- Font loading does not cause avoidable layout shifts.

### TASK-097: Optimise JavaScript and rendering

**Priority:** High  
**Dependencies:** TASK-007

Activities:
- Remove unused dependencies.
- Reduce unnecessary client-side rendering.
- Split code where beneficial.
- Optimise expensive components.
- Reduce unnecessary network requests.

### TASK-098: Conduct accessibility audit

**Priority:** Critical  
**Dependencies:** TASK-026

Test:
- Keyboard navigation.
- Focus states.
- Colour contrast.
- Semantic HTML.
- Heading structure.
- Screen-reader compatibility.
- Forms.
- Navigation.
- Reduced motion.

Target WCAG 2.2 AA.

### TASK-099: Implement reduced-motion support

**Priority:** High  
**Dependencies:** TASK-016

Acceptance criteria:
- Respect user motion preferences.
- Avoid unnecessary movement.
- Maintain content accessibility without animation.

### TASK-100: Conduct Core Web Vitals optimisation

**Priority:** Critical  
**Dependencies:** TASK-095, TASK-096, TASK-097

Targets:
- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.

Acceptance criteria:
- Test results are recorded.
- Major issues are addressed.
- Performance is measured on representative pages.

### TASK-101: Implement analytics

**Priority:** High  
**Dependencies:** TASK-026

Track:
- Page views.
- CTA clicks.
- Service visits.
- Case study visits.
- Form starts.
- Form submissions.
- Validation failures.

Do not send personal form data to analytics.

### TASK-102: Implement consent management where required

**Priority:** High  
**Dependencies:** TASK-101

Acceptance criteria:
- Tracking preferences are respected.
- Relevant consent requirements are addressed.
- Users can revise their preferences.

---

# EPIC 16 — QA, DEPLOYMENT AND POST-LAUNCH

**Objective:** Verify the complete website and prepare it for production.

### TASK-103: Conduct route-by-route QA

**Priority:** Critical  
**Dependencies:** All page implementation tasks

Acceptance criteria:
- Every approved route is tested.
- Missing pages are identified.
- Dynamic routes work.
- 404 behaviour works.

### TASK-104: Conduct responsive QA

**Priority:** Critical  
**Dependencies:** TASK-103

Test:
- Small mobile.
- Standard mobile.
- Tablet.
- Laptop.
- Desktop.
- Large desktop.

Acceptance criteria:
- No unintended horizontal overflow.
- No overlapping content.
- Navigation works.
- Forms are usable.
- Layouts match the approved UI/UX direction.

### TASK-105: Conduct functional QA

**Priority:** Critical  
**Dependencies:** TASK-103

Test:
- All buttons.
- All links.
- Navigation menus.
- Forms.
- API endpoints.
- Email notifications.
- CMS content.
- Dynamic pages.
- Error states.

### TASK-106: Conduct cross-browser testing

**Priority:** High  
**Dependencies:** TASK-104

Test supported versions of:
- Chrome.
- Edge.
- Firefox.
- Safari.

Include relevant mobile browser testing.

### TASK-107: Conduct security QA

**Priority:** Critical  
**Dependencies:** TASK-092, TASK-094

Verify:
- API protection.
- Secret handling.
- Form security.
- Administrative access.
- Error responses.
- Confidential content protection.

### TASK-108: Conduct final SEO QA

**Priority:** High  
**Dependencies:** TASK-085 through TASK-091

Verify:
- Metadata.
- Canonicals.
- Sitemap.
- Robots.txt.
- Structured data.
- Indexability.
- Internal links.

### TASK-109: Conduct production build verification

**Priority:** Critical  
**Dependencies:** TASK-103 through TASK-108

Acceptance criteria:
- Production build succeeds.
- No critical build errors.
- Required environment variables exist.
- Deployment configuration is valid.

### TASK-110: Prepare production deployment

**Priority:** Critical  
**Dependencies:** TASK-109

Activities:
- Verify production domain.
- Verify hosting settings.
- Configure environment variables.
- Configure redirects where necessary.
- Verify HTTPS.
- Confirm deployment process.
- Prepare rollback procedure.

### TASK-111: Deploy website

**Priority:** Critical  
**Dependencies:** TASK-110

Acceptance criteria:
- Production deployment succeeds.
- Homepage loads.
- All critical routes load.
- Forms work in production.
- No critical production errors.

### TASK-112: Conduct post-launch smoke testing

**Priority:** Critical  
**Dependencies:** TASK-111

Test:
- Homepage.
- Navigation.
- Service pages.
- Work pages.
- Contact page.
- General engagement form.
- Product team form.
- Email notifications.
- Analytics.
- Sitemap.
- HTTPS.

### TASK-113: Establish post-launch monitoring

**Priority:** High  
**Dependencies:** TASK-112

Monitor:
- Availability.
- Application errors.
- Form submission failures.
- Email delivery failures.
- Performance.
- Broken links.
- Analytics events.

### TASK-114: Complete technical handover

**Priority:** High  
**Dependencies:** TASK-113

Deliver:
- Architecture documentation.
- Route inventory.
- Component documentation.
- Content schema documentation.
- Form and API documentation.
- Integration documentation.
- Environment configuration guide.
- Deployment guide.
- QA report.
- Known limitations.

---

# 4. IMPLEMENTATION DEPENDENCY MAP

The recommended implementation order is:

```text
EPIC 01: Audit and Discovery
          |
          v
EPIC 02: Architecture and Foundation
          |
          v
EPIC 03: Design System and Components
          |
          v
EPIC 04: Global Layout and Navigation
          |
          v
     +----+--------------------+
     |                         |
     v                         v
EPIC 05: Homepage       EPIC 13: CMS
     |                         |
     +------------+------------+
                  |
                  v
        EPIC 06: Services
                  |
        +---------+----------+
        |         |          |
        v         v          v
     EPIC 07   EPIC 08    EPIC 09
     Teams    Industries   Work
        |         |          |
        +---------+----------+
                  |
                  v
           EPIC 10: About
                  |
                  v
          EPIC 11: Insights
                  |
                  v
       EPIC 12: Forms and Leads
                  |
                  v
       EPIC 14: SEO
                  |
                  v
  EPIC 15: Security and Performance
                  |
                  v
         EPIC 16: QA and Launch
```

**Important:** This is a logical dependency map, not a strict rule that every page must wait for the entire CMS implementation. Page templates and content schemas can be developed in parallel once the architecture and interfaces are agreed.

---

# 5. BACKLOG EXECUTION WORKFLOW

This project will be implemented through individual task execution.

## 5.1 Before Starting a Task

The AI development tool must:

1. Read the relevant backlog item.
2. Inspect the current codebase.
3. Identify the files involved.
4. Review relevant existing components.
5. Check task dependencies.
6. Explain its proposed implementation.
7. Identify potential conflicts.
8. Wait for approval where the task involves significant architectural changes or uncertain business decisions.

## 5.2 During Implementation

The AI development tool must:

- Work only within the assigned task scope.
- Reuse existing components where appropriate.
- Follow the approved design.
- Maintain existing working functionality.
- Avoid unrelated refactoring.
- Keep implementation modular.
- Use realistic content.
- Avoid placeholder functionality.
- Test the implementation.

## 5.3 After Implementation

The AI development tool must report:

**Task ID:**  
**Task name:**  
**Status:**  
**Files created:**  
**Files modified:**  
**Implementation summary:**  
**Acceptance criteria results:**  
**Tests performed:**  
**Issues identified:**  
**Dependencies or blockers:**  
**Recommended next task:**

A task can only be marked Done when its acceptance criteria have been verified.

## 5.4 Backlog Update Rules

Maintain the master backlog throughout development.

After each completed task:

- Update the task status.
- Record the implementation summary.
- Record relevant technical decisions.
- Record any new dependencies.
- Record outstanding issues.
- Identify the next Ready task.

Do not mark an entire epic complete simply because its main page has been created.

All required tasks within the epic must be completed or explicitly deferred.

---

# 6. MASTER AI DEVELOPMENT CONTROL PROMPT

Use this as the standing instruction for the AI development tool throughout the rebuild.

## TASKIVE WEBSITE REBUILD — DEVELOPMENT CONTROL INSTRUCTION

You are working on the complete rebuild of the Taskive Technologies corporate website.

You must follow the approved project documentation:

1. Product and business positioning.
2. Page-by-page content blueprint.
3. UI/UX specification.
4. Technical implementation specification.
5. Master development backlog.

The master backlog contains uniquely identified tasks.

Your responsibility is to implement the website incrementally, one approved task at a time.

### Business context

Taskive is a software engineering and technology consulting company.

Its positioning is:

"The technical team behind your next platform."

Taskive designs, builds, modernises and owns software for growing and enterprise companies.

It is not a recruitment company, staffing agency or talent marketplace.

### Implementation rules

1. Never attempt to complete multiple unrelated backlog items without approval.
2. Always inspect existing code before modifying it.
3. Preserve working functionality.
4. Follow existing project conventions unless an approved change is necessary.
5. Reuse existing components.
6. Avoid unnecessary dependencies.
7. Follow the approved UI/UX direction.
8. Do not invent business claims or portfolio outcomes.
9. Do not introduce unapproved services.
10. Do not expose confidential project information.
11. Test every implemented feature.
12. Report incomplete functionality honestly.

### Task execution protocol

For each assigned task:

**Step 1: Understand**

Read the task and its acceptance criteria.

**Step 2: Inspect**

Inspect relevant routes, components, styles, data and dependencies.

**Step 3: Plan**

Explain the proposed implementation and files affected.

**Step 4: Implement**

Implement only the assigned task.

**Step 5: Verify**

Test the implementation against the acceptance criteria.

**Step 6: Report**

Provide a concise implementation report.

**Step 7: Recommend**

Identify the next logical backlog task.

Never claim a task is Done unless its acceptance criteria have been verified.

If a task cannot be completed, identify the precise blocker and recommend the smallest appropriate resolution.

---

# 7. PROJECT COMPLETION GATES

The project must pass these gates before being considered complete.

## Gate 1: Technical foundation ready

- Repository audited.
- Architecture approved.
- Development conventions established.
- Design tokens implemented.
- Shared layout established.

## Gate 2: Core website ready

- Homepage complete.
- Navigation complete.
- Services complete.
- Dedicated product team page complete.
- Industries complete.
- Work pages complete.
- About and How We Work complete.

## Gate 3: Content and conversion ready

- CMS or approved content management system operational.
- Insights functional.
- Forms operational.
- Enquiries stored.
- Notifications working.

## Gate 4: Technical readiness

- SEO implemented.
- Security implemented.
- Accessibility checked.
- Performance tested.
- Responsive behaviour verified.

## Gate 5: Production readiness

- All routes tested.
- All primary conversion journeys tested.
- Production build successful.
- Deployment successful.
- Post-launch smoke tests passed.
- Technical handover completed.

---

# 8. FINAL PROJECT SUCCESS CRITERIA

The rebuild is successful when:

1. Taskive is clearly positioned as a serious software engineering and technology consulting company.
2. Visitors can understand its services and engagement models.
3. Visitors can explore credible examples of its work.
4. Enterprise prospects can initiate an engagement.
5. Prospects can request a dedicated product development team.
6. Enquiries are reliably captured and routed.
7. Content can be maintained without unnecessary developer intervention.
8. The website works across devices and browsers.
9. The website meets its agreed accessibility, security and performance requirements.
10. The codebase remains maintainable after the AI-assisted rebuild.

**Project completion means the complete website is implemented, verified, deployed and handed over—not merely that all visible pages have been designed.**