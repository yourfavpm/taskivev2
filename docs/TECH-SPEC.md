# TASKIVE TECHNOLOGIES
# TECHNICAL IMPLEMENTATION SPECIFICATION
**Document Type:** Website Technical Specification  
**Project:** Taskive Technologies Corporate Website  
**Version:** 1.0  
**Status:** Development Specification  
**Audience:** Frontend Developers, Backend Developers, UI/UX Designers, Technical Leads, QA Engineers and AI Development Agents

---

# 1. PROJECT OVERVIEW

## 1.1 Project Objective

The objective is to implement a modern, enterprise-grade corporate website for Taskive Technologies.

The website must position Taskive as a software engineering and technology consulting company that designs, builds, modernises and owns software platforms for growing and enterprise businesses.

The implementation must support:

- Clear presentation of Taskive's technical capabilities.
- Enterprise-oriented lead generation.
- Project-based software development enquiries.
- Long-term engineering partnership enquiries.
- Dedicated outsourced product development team enquiries.
- Case study and portfolio presentation.
- Content publishing and management.
- Search engine visibility.
- Scalable expansion of services, industries, projects and insights.

The website must be designed as a commercial acquisition platform, not simply a company information website.

## 1.2 Core Positioning

**Primary positioning statement:**

"The technical team behind your next platform."

Taskive's services must consistently communicate the following capabilities:

1. Product and Technology Strategy.
2. Custom Software Engineering.
3. Platform Modernization.
4. AI and Intelligent Automation.
5. Enterprise Integrations.
6. Fractional CTO and Technical Advisory.
7. Dedicated Outsourced Product Development Teams.

The dedicated product development team offering must be presented as an engineering partnership involving design, engineering and delivery. It must not be represented as recruitment, staffing placement or a talent marketplace.

## 1.3 Implementation Principles

The implementation must follow these principles:

- Modular architecture.
- Reusable components.
- Separation of content and presentation.
- Strong type safety.
- Responsive-first development.
- Accessible interactions.
- Search-engine-friendly rendering.
- Secure form handling.
- Maintainable code structure.
- Minimal unnecessary dependencies.
- Performance-conscious media handling.
- Consistent design tokens.

Do not introduce additional business services, fabricated case studies, unsupported performance metrics or unverified client claims.

---

# 2. ROUTES AND WEBSITE INFORMATION ARCHITECTURE

## 2.1 Route Structure

Implement the following route structure.

### Main website routes

| Route | Page |
|---|---|
| `/` | Homepage |
| `/services` | Services overview |
| `/services/product-technology-strategy` | Product & Technology Strategy |
| `/services/custom-software-engineering` | Custom Software Engineering |
| `/services/platform-modernization` | Platform Modernization |
| `/services/ai-automation` | AI & Intelligent Automation |
| `/services/enterprise-integrations` | Enterprise Integrations |
| `/services/fractional-cto` | Fractional CTO & Technical Advisory |
| `/dedicated-product-teams` | Dedicated Product Development Teams |
| `/industries` | Industries overview |
| `/work` | Case studies and portfolio |
| `/work/[slug]` | Individual case study |
| `/how-we-work` | Delivery methodology |
| `/about` | About Taskive |
| `/insights` | Insights listing |
| `/insights/[slug]` | Individual article |
| `/start-an-engagement` | General project enquiry |
| `/build-a-product-team` | Dedicated product team enquiry |
| `/contact` | Contact page |
| `/privacy-policy` | Privacy policy |
| `/terms-of-service` | Terms of service |
| `/404` | Custom not-found page |

All routes must have a clear purpose and a relevant conversion pathway.

## 2.2 Navigation Structure

Primary navigation:

- Services
- Industries
- Our Work
- How We Work
- About
- Insights

Primary navigation CTA:

**Start an Engagement**

Secondary CTA, where space permits:

**Build a Product Team**

### Services dropdown

The Services dropdown should include:

- Product & Technology Strategy.
- Custom Software Engineering.
- Platform Modernization.
- AI & Intelligent Automation.
- Enterprise Integrations.
- Fractional CTO & Technical Advisory.
- Dedicated Product Development Teams.

The menu should be accessible through keyboard navigation, touch interaction and pointer interaction.

### Navigation behaviour

Desktop:
- Horizontal navigation.
- Services mega menu or structured dropdown.
- Clear primary CTA.
- Sticky navigation may be used if it does not obstruct content.

Mobile:
- Compact header.
- Menu opens as a full-height or well-structured drawer.
- Navigation links remain clearly grouped.
- Primary CTA remains visible.
- Drawer closes after navigation and supports keyboard dismissal.

## 2.3 Route Management Requirements

Each route must:

- Have a unique page title.
- Have a unique meta description.
- Use a canonical URL.
- Render a single primary H1.
- Have a logical heading hierarchy.
- Include appropriate internal links.
- Support direct browser navigation.
- Return an appropriate HTTP status.
- Avoid unnecessary client-side loading flashes.
- Render a branded 404 state for unknown routes.

All dynamic routes must handle invalid or missing slugs gracefully.

Case study and article routes must not render empty templates when content is unavailable.

---

# 3. APPLICATION ARCHITECTURE

## 3.1 Recommended Technical Architecture

The website should use a modular architecture with clear separation between:

1. Presentation layer.
2. Reusable component layer.
3. Content/data layer.
4. Form and validation layer.
5. Integration layer.
6. SEO and metadata layer.

The implementation should remain compatible with the project's existing technology stack.

Do not introduce a new framework or rewrite the existing application solely for architectural preference.

If the current implementation uses Next.js, retain its routing and rendering conventions. If it uses another React-based framework, adapt the architecture to that framework.

## 3.2 Suggested Project Structure

```text
src/
├── app/
│   ├── page.tsx
│   ├── services/
│   ├── industries/
│   ├── work/
│   ├── how-we-work/
│   ├── about/
│   ├── insights/
│   ├── dedicated-product-teams/
│   ├── start-an-engagement/
│   ├── build-a-product-team/
│   ├── contact/
│   ├── privacy-policy/
│   ├── terms-of-service/
│   ├── sitemap.ts
│   ├── robots.ts
│   └── not-found.tsx
│
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── hero/
│   ├── services/
│   ├── industries/
│   ├── portfolio/
│   ├── insights/
│   ├── forms/
│   ├── conversion/
│   ├── media/
│   └── ui/
│
├── content/
│   ├── services/
│   ├── industries/
│   ├── case-studies/
│   ├── insights/
│   └── site-config/
│
├── lib/
│   ├── seo/
│   ├── validation/
│   ├── analytics/
│   ├── integrations/
│   ├── cms/
│   └── utils/
│
├── schemas/
│   ├── forms/
│   ├── content/
│   └── api/
│
├── styles/
│   ├── tokens.css
│   └── globals.css
│
└── types/
    ├── content.ts
    ├── forms.ts
    └── api.ts
```

This is a logical reference structure, not a requirement to duplicate folders that already exist.

## 3.3 Rendering Strategy

Use a hybrid rendering approach.

| Content | Recommended rendering |
|---|---|
| Homepage | Server-rendered or statically generated |
| Services pages | Static or server-rendered |
| Industries | Static or server-rendered |
| Case studies | Static generation with revalidation |
| Insights | Static generation with revalidation |
| Individual articles | Static generation with revalidation |
| Contact | Server-rendered page |
| Enquiry forms | Server-rendered shell with interactive form components |

Prioritise pre-rendering for content that changes infrequently.

Use client-side JavaScript only where interaction requires it.

Avoid turning the entire website into a client-rendered application unnecessarily.

---

# 4. REUSABLE COMPONENT SYSTEM

The website must use a reusable component system rather than building every page independently.

## 4.1 Global Layout Components

### A. SiteHeader

Responsibilities:
- Display Taskive logo.
- Render primary navigation.
- Render services dropdown.
- Display primary CTA.
- Handle mobile navigation.
- Manage active navigation states.

Requirements:
- Responsive.
- Keyboard accessible.
- Consistent across all public pages.
- No layout shift when the page loads.
- Mobile menu must prevent unintended background interaction when open.

### B. SiteFooter

Responsibilities:
- Display brand identity.
- Display company description.
- Provide navigation links.
- Display services links.
- Display relevant contact details.
- Display social links where verified.
- Display legal links.
- Display copyright information.

Footer content must be editable from the CMS or central site configuration.

### C. PageContainer

A shared layout component responsible for:

- Consistent horizontal padding.
- Maximum content width.
- Responsive content alignment.
- Standard spacing.

### D. SectionHeader

Reusable section introduction component supporting:

- Eyebrow text.
- Section heading.
- Supporting description.
- Optional CTA.
- Alignment variants.

### E. Breadcrumbs

Use on:
- Service detail pages.
- Individual case studies.
- Individual articles.

Breadcrumbs must use semantic navigation markup and structured data where appropriate.

## 4.2 Hero Components

Create separate hero variants rather than forcing every page into one layout.

Recommended components:

- HomeHero.
- ServiceHero.
- CaseStudyHero.
- ArticleHero.
- IndustryHero.
- ContactHero.
- StandardPageHero.

Each component should support:

- Heading.
- Description.
- CTA configuration.
- Optional image or visual.
- Optional eyebrow.
- Optional background treatment.
- Responsive layout variants.

Avoid repeated generic hero sections across the entire website.

## 4.3 Service Components

Reusable service components:

- ServiceCard.
- ServiceGrid.
- ServiceDetailSection.
- ServiceCapabilityList.
- ServiceProcess.
- ServiceRelatedWork.
- ServiceCTA.

The ServiceCard must support different visual variants.

Not every service card should be a rigid square card.

Use editorial layouts, numbered service lists, split layouts and visual feature sections where appropriate.

## 4.4 Portfolio Components

Reusable portfolio components:

- CaseStudyCard.
- CaseStudyGrid.
- CaseStudyHero.
- CaseStudyOverview.
- CaseStudyChallenge.
- CaseStudySolution.
- CaseStudyCapabilities.
- CaseStudyGallery.
- CaseStudyResults.
- RelatedCaseStudies.

Case study results must only be displayed when supported by verified project information.

If numerical outcomes are unavailable, use a qualitative description of the work rather than fabricated figures.

## 4.5 Form Components

Reusable form elements:

- FormField.
- TextInput.
- EmailInput.
- SelectInput.
- TextArea.
- CheckboxGroup.
- RadioGroup.
- MultiSelect.
- FormSection.
- FormProgress.
- FormErrorSummary.
- FormSuccessState.
- FormLoadingState.

All fields should support:

- Labels.
- Helper text.
- Required indicators.
- Validation messages.
- Disabled states.
- Error states.
- Accessibility attributes.

---

# 5. CMS AND CONTENT DATA STRUCTURES

## 5.1 CMS Requirements

The website should support centralised content management.

The CMS must allow authorised administrators to manage:

- Services.
- Industries.
- Case studies.
- Insights and articles.
- Navigation content.
- Homepage sections.
- Contact information.
- SEO metadata.
- Global CTA content.
- Footer content.

The content system should support publishing, editing, draft previews and unpublishing.

### Recommended CMS options

The CMS should be selected based on the existing technology stack and hosting environment.

Potential options include:

- Sanity.
- Contentful.
- Strapi.
- Payload CMS.
- A structured local content system for an initially small website.

Do not add a paid CMS without confirming the operational and financial implications.

## 5.2 Core Data Models

### A. Service

```ts
type Service = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  heroHeading: string;
  heroDescription: string;
  capabilities: string[];
  benefits: string[];
  processSteps: {
    title: string;
    description: string;
  }[];
  relatedIndustries: string[];
  relatedCaseStudies: string[];
  heroImage?: string;
  featured: boolean;
  status: "draft" | "published";
  seo: SEOFields;
};
```

### B. Industry

```ts
type Industry = {
  id: string;
  slug: string;
  name: string;
  introduction: string;
  challenges: string[];
  solutions: string[];
  relatedServices: string[];
  relatedCaseStudies: string[];
  image?: string;
  status: "draft" | "published";
  seo: SEOFields;
};
```

Industries currently represented by Taskive include:

- SaaS & Technology.
- HR & People Operations.
- Education & EdTech.
- Fintech & Payments.
- Marketplaces & Commerce.
- Nonprofits & Impact.

### C. Case Study

```ts
type CaseStudy = {
  id: string;
  slug: string;
  projectName: string;
  category: string[];
  summary: string;
  industry: string;
  projectStage: string;
  overview: string;
  challenge: string;
  solution: string;
  servicesDelivered: string[];
  technologies?: string[];
  deliverables: string[];
  outcomes?: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  gallery?: string[];
  featuredImage?: string;
  clientVisibility:
    | "public"
    | "anonymized"
    | "confidential";
  status: "draft" | "published";
  seo: SEOFields;
};
```

Important:
- Kongila must be handled as a confidential engagement.
- Kemuko must not be presented as a completed or launched product if it remains in pre-launch or early-access stage.
- Do not invent client testimonials, revenue figures, adoption statistics or performance improvements.
- Only publish technologies and deliverables that have been confirmed.

### D. Insight Article

```ts
type Insight = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: RichTextContent;
  author: string;
  category: string;
  featuredImage?: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime?: number;
  status: "draft" | "published";
  seo: SEOFields;
};
```

### E. Global Site Configuration

```ts
type SiteConfig = {
  companyName: string;
  tagline: string;
  logo: string;
  contactEmail: string;
  phone?: string;
  locations: {
    name: string;
    address?: string;
  }[];
  socialLinks: {
    platform: string;
    url: string;
  }[];
  navigation: NavigationItem[];
  footer: FooterConfig;
  defaultSeo: SEOFields;
};
```

## 5.3 Shared SEO Data Structure

```ts
type SEOFields = {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
};
```

All page types should use this common structure.

---

# 6. FORM IMPLEMENTATION SPECIFICATION

Forms are a primary commercial conversion mechanism.

They must be reliable, accessible, secure and easy to complete.

## 6.1 General Form Behaviour

Every form must support:

- Client-side validation.
- Server-side validation.
- Required and optional fields.
- Loading state.
- Submission error state.
- Success state.
- Spam protection.
- Duplicate submission protection.
- Secure data transmission.
- Submission timestamp.
- Source attribution.
- Appropriate consent handling.

Do not rely exclusively on browser validation.

The server must independently validate all submitted data.

## 6.2 General Engagement Form

Route: `/start-an-engagement`

### Fields

| Field | Type | Requirement |
|---|---|---|
| Full name | Text | Required |
| Work email | Email | Required |
| Company name | Text | Required |
| Company website | URL | Optional |
| Company size | Select | Required |
| Industry | Select | Required |
| Service interest | Multi-select | Required |
| Product status | Select | Required |
| Project goals | Textarea | Required |
| Expected timeline | Select | Required |
| Estimated budget | Select | Optional |
| Additional information | Textarea | Optional |
| Privacy consent | Checkbox | Required where applicable |

### Service interest options

- Product & Technology Strategy.
- Custom Software Engineering.
- Platform Modernization.
- AI & Intelligent Automation.
- Enterprise Integrations.
- Fractional CTO & Technical Advisory.
- Not sure yet.

### Product status options

- New product idea.
- Product in development.
- Existing live product.
- Existing platform requiring modernization.
- Internal business system.
- Other.

### Submission behaviour

1. Validate all required fields.
2. Display clear errors next to invalid fields.
3. Preserve entered information if submission fails.
4. Submit securely to the backend.
5. Save the enquiry.
6. Trigger the configured notification workflow.
7. Display a clear confirmation message.
8. Prevent accidental repeated submissions.

## 6.3 Dedicated Product Development Team Form

Route: `/build-a-product-team`

This form must capture engineering requirements without making the user complete a rigid staffing request.

### Fields

**Section 1: Company information**
- Full name.
- Work email.
- Company name.
- Company website.
- Company size.
- Industry.

**Section 2: Product context**
- What are you building?
- Is the product already live?
- What stage is the product currently at?
- What are your primary product goals?
- Do you have an existing roadmap?

**Section 3: Capabilities required**

Allow multiple selections:

- Product Management.
- Product Design / UI/UX.
- Frontend Engineering.
- Backend Engineering.
- Full-stack Engineering.
- Mobile Engineering.
- AI / Machine Learning Engineering.
- DevOps / Cloud Engineering.
- QA / Test Engineering.
- Technical Leadership.
- Not sure yet.

**Section 4: Team structure**

Allow the user to add optional capability or role requirements.

Each repeatable entry may contain:

- Capability or role.
- Number of people required.
- Seniority or experience level.
- Additional context.

The user must also be able to select:

**"I'd like Taskive to recommend the right team structure."**

This option must remain available even when the user has not selected any specific roles.

**Section 5: Engagement expectations**
- Desired start date.
- Expected engagement duration.
- Preferred engagement model.
- Existing technologies or tools.
- Additional information.

### Critical behaviour

The form must not force users to define exact roles or headcount.

Taskive should be able to assess the product context and recommend an appropriate engineering structure.

The form must communicate that this is a product development partnership, not a recruitment placement request.

## 6.4 Contact Form

Route: `/contact`

Fields:
- Name.
- Work email.
- Company.
- Subject.
- Message.
- Consent.

Keep this form shorter than the commercial engagement forms.

## 6.5 Suggested Backend Submission Structure

```ts
type Enquiry = {
  id: string;
  enquiryType:
    | "general_engagement"
    | "product_team"
    | "contact";
  contact: {
    name: string;
    email: string;
    company: string;
    website?: string;
  };
  serviceInterests?: string[];
  productContext?: {
    description?: string;
    stage?: string;
    roadmapExists?: boolean;
  };
  teamRequirements?: {
    capability: string;
    quantity?: number;
    seniority?: string;
    notes?: string;
  }[];
  wantsTeamRecommendation?: boolean;
  timeline?: string;
  budget?: string;
  additionalInformation?: string;
  source?: string;
  submittedAt: string;
  status: "new" | "reviewing" | "contacted" | "closed";
};
```

Do not store payment card details or unnecessary sensitive information.

## 6.6 Form API Endpoints

Suggested endpoints:

```text
POST /api/enquiries
POST /api/enquiries/product-team
POST /api/contact
```

Each endpoint must:

- Validate request payloads.
- Reject malformed data.
- Sanitize inputs.
- Apply rate limiting.
- Verify spam protection tokens where configured.
- Store submissions.
- Return predictable response structures.
- Log server errors without exposing sensitive information.

Example successful response:

```json
{
  "success": true,
  "message": "Your enquiry has been received.",
  "reference": "ENQ-XXXXXXXX"
}
```

Example validation response:

```json
{
  "success": false,
  "message": "Please review the highlighted fields.",
  "errors": {
    "email": "Enter a valid work email."
  }
}
```

The reference number must be generated by the backend.

---

# 7. INTEGRATIONS

## 7.1 Email Notifications

Integrate a reliable transactional email provider.

Possible providers:

- Resend.
- Postmark.
- SendGrid.
- Amazon SES.

The implementation should support:

**Internal notification**
- Notify the designated Taskive business email when an enquiry is submitted.
- Include relevant enquiry information.
- Include a reference number.
- Use a consistent branded email template.

**User confirmation**
- Confirm successful receipt of the enquiry.
- Set expectations for the next step.
- Avoid promising response times that have not been approved.

All email credentials must be stored in environment variables.

## 7.2 CRM Integration

The architecture should allow future CRM integration.

Potential platforms:
- HubSpot.
- Pipedrive.
- Zoho CRM.

Recommended behaviour:

1. Receive enquiry.
2. Validate enquiry.
3. Save the enquiry locally.
4. Trigger email notification.
5. Send data to CRM if configured.
6. Record integration status.
7. Retry failed external requests safely.

The website must continue accepting enquiries if the CRM integration temporarily fails.

## 7.3 Analytics

Implement an analytics solution such as:

- Google Analytics 4.
- Plausible.
- PostHog.

Track meaningful commercial events.

### Required events

| Event | Description |
|---|---|
| `page_view` | Page visit |
| `cta_click` | CTA interaction |
| `service_view` | Service page visit |
| `case_study_view` | Case study visit |
| `engagement_form_start` | General form started |
| `engagement_form_submit` | General form submitted |
| `product_team_form_start` | Product team form started |
| `product_team_form_submit` | Product team form submitted |
| `form_validation_error` | Validation failure |
| `contact_form_submit` | Contact form submitted |

Include useful properties such as:

- Page path.
- CTA label.
- Service slug.
- Form type.
- Referrer.
- Campaign attribution where consent and configuration permit.

Do not send personal form contents, email addresses or other sensitive user data to analytics platforms.

## 7.4 Consent Management

If analytics or marketing technologies require consent under applicable law, implement an appropriate consent mechanism.

Requirements:
- Explain relevant tracking categories.
- Allow users to make a meaningful choice.
- Respect consent settings.
- Avoid loading non-essential tracking before consent where required.
- Provide a way to revise preferences.

## 7.5 Image and Asset Management

Use an image optimisation strategy appropriate to the hosting stack.

Requirements:
- Responsive image sizes.
- WebP or AVIF where supported.
- Lazy loading below the fold.
- Priority loading for the main hero image where appropriate.
- Descriptive alt text.
- Defined image dimensions.
- Avoid unnecessarily large images.

Product screenshots, interface visuals and architecture diagrams should be managed as content assets where practical.

---

# 8. SEO IMPLEMENTATION

## 8.1 Technical SEO

Implement:

- Unique page titles.
- Unique meta descriptions.
- Canonical URLs.
- XML sitemap.
- Robots.txt.
- Open Graph metadata.
- Twitter/X card metadata.
- Semantic HTML.
- Breadcrumb structured data where appropriate.
- Image alt text.
- Internal linking.
- Correct heading hierarchy.

## 8.2 Structured Data

Use appropriate schema types where supported by the actual page content.

Potential schemas:

- Organization.
- WebSite.
- Service.
- BreadcrumbList.
- Article.
- BlogPosting.

Do not add fake ratings, reviews, awards, certifications or client endorsements.

Structured data must accurately reflect visible page content.

## 8.3 Search Indexing

The following should generally be indexable:

- Homepage.
- Services.
- Industries.
- Public case studies.
- Public insights.
- About.
- How We Work.

The following should generally not be indexed:

- Internal preview routes.
- Draft content.
- Form success states.
- Private or confidential content.
- Duplicate utility pages.

Use appropriate `noindex` rules for pages that should not appear in search results.

## 8.4 SEO Content Requirements

Every public page should include:

- A clear primary search intent.
- A descriptive H1.
- Useful page-specific copy.
- Relevant internal links.
- Relevant metadata.
- Descriptive image alt text.

Avoid keyword stuffing and duplicated descriptions across service pages.

---

# 9. SECURITY AND DATA PROTECTION

Implement baseline security measures.

## 9.1 Application Security

- Validate all server-side input.
- Sanitize user-generated content.
- Protect against injection attacks.
- Use secure environment variable management.
- Avoid exposing secret keys in frontend bundles.
- Apply rate limiting to public API endpoints.
- Use HTTPS.
- Apply appropriate security headers.
- Restrict CMS administrative access.
- Keep dependencies updated.
- Avoid exposing stack traces to visitors.

## 9.2 Form Security

- Spam protection.
- Server-side validation.
- Rate limiting.
- Request size limits.
- Duplicate submission protection.
- Secure data storage.
- Restricted administrative access.

## 9.3 Privacy

The website must clearly communicate:

- What enquiry data is collected.
- Why the data is collected.
- How the data is used.
- How users can contact Taskive about their information.

Only collect information relevant to the enquiry.

The privacy policy must reflect the actual technologies and processing practices implemented.

---

# 10. PERFORMANCE REQUIREMENTS

The website must be fast and stable across desktop and mobile devices.

## 10.1 Performance Targets

Use Core Web Vitals as engineering targets:

| Metric | Target |
|---|---|
| Largest Contentful Paint | ≤ 2.5 seconds |
| Interaction to Next Paint | ≤ 200 milliseconds |
| Cumulative Layout Shift | ≤ 0.1 |

These are target thresholds, not claims that the website has already achieved them.

## 10.2 Implementation Requirements

- Minimise unnecessary JavaScript.
- Optimise fonts.
- Avoid oversized background videos.
- Use image compression.
- Lazy-load non-critical assets.
- Avoid layout shifts.
- Limit third-party scripts.
- Use caching appropriately.
- Avoid unnecessary API requests.
- Ensure responsive images are served correctly.

## 10.3 Performance Testing

Test:
- Homepage.
- Services overview.
- Service detail pages.
- Case study pages.
- Insights pages.
- Enquiry forms.

Use Lighthouse and suitable real-user monitoring after deployment.

---

# 11. RESPONSIVENESS AND ACCESSIBILITY

## 11.1 Responsive Breakpoints

Use a consistent responsive system based on content needs.

Suggested reference breakpoints:

- Small mobile: 360px–389px.
- Standard mobile: 390px–767px.
- Tablet: 768px–1023px.
- Desktop: 1024px–1439px.
- Large desktop: 1440px and above.

Do not design only for fixed device dimensions.

## 11.2 Responsive Requirements

All components must support:
- Small mobile.
- Large mobile.
- Tablet.
- Laptop.
- Desktop.
- Large desktop.

Ensure:
- No horizontal overflow.
- No clipped text.
- No inaccessible navigation.
- No overlapping CTAs.
- No excessively tall mobile sections.
- Forms remain usable on narrow screens.

## 11.3 Accessibility

Target WCAG 2.2 AA.

Requirements:
- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Appropriate colour contrast.
- Accessible form labels.
- Meaningful error messages.
- Accessible menus and dialogs.
- Reduced-motion support.
- Descriptive alt text.
- Correct heading hierarchy.
- Screen-reader-friendly status messages.

Do not use colour alone to communicate errors or success.

---

# 12. ERROR HANDLING AND SYSTEM STATES

The website must have designed states for common failures.

### Required states

**Loading**
- Form submission in progress.
- Content loading where necessary.
- CMS preview loading.

**Success**
- Form submitted successfully.
- Confirmation displayed.
- Duplicate submission prevented.

**Validation error**
- Invalid email.
- Missing required fields.
- Invalid URL.
- Missing required consent.

**Server error**
- Submission failed.
- Temporary network failure.
- External email service unavailable.

**Not found**
- Unknown page.
- Unknown case study.
- Unknown insight.

**Integration failure**
- CRM unavailable.
- Email provider unavailable.
- Analytics unavailable.

An external integration failure must not automatically result in lost enquiry data.

Error messages must be clear and useful without exposing internal technical information.

---

# 13. ACCEPTANCE CRITERIA

The implementation will only be considered complete when the following criteria are satisfied.

## 13.1 Routing and Navigation

- [ ] All approved routes exist.
- [ ] All navigation links work.
- [ ] All CTA links resolve correctly.
- [ ] Mobile navigation works.
- [ ] Direct URL access works.
- [ ] Unknown routes display a branded 404.
- [ ] Dynamic routes handle missing content correctly.

## 13.2 Components

- [ ] Shared header and footer are implemented.
- [ ] Hero components are reusable.
- [ ] Service components are reusable.
- [ ] Portfolio components are reusable.
- [ ] Form components are reusable.
- [ ] Components support responsive layouts.
- [ ] Component variants do not create inconsistent design patterns.

## 13.3 CMS and Content

- [ ] Services can be created and edited.
- [ ] Industries can be created and edited.
- [ ] Case studies can be created and edited.
- [ ] Insights can be published and edited.
- [ ] Draft content is not publicly exposed.
- [ ] SEO fields can be configured.
- [ ] Confidential project content is protected.
- [ ] No fabricated portfolio claims are displayed.

## 13.4 Forms

- [ ] All required forms work.
- [ ] Required fields are validated.
- [ ] Server-side validation is implemented.
- [ ] Invalid submissions display helpful errors.
- [ ] Form data is preserved after recoverable failures.
- [ ] Successful submissions are stored.
- [ ] Confirmation messages display correctly.
- [ ] Internal notifications work.
- [ ] Spam protection is implemented.
- [ ] Duplicate submissions are handled.
- [ ] Product team form supports optional role/capability entries.
- [ ] Product team form supports Taskive-recommended team structure.

## 13.5 Integrations

- [ ] Email integration works.
- [ ] CRM integration works if enabled.
- [ ] Analytics events are firing correctly.
- [ ] Consent settings are respected.
- [ ] Integration failures are logged and handled.
- [ ] Sensitive data is excluded from analytics.

## 13.6 SEO

- [ ] Unique page titles.
- [ ] Unique descriptions.
- [ ] Canonical URLs.
- [ ] Sitemap.
- [ ] Robots.txt.
- [ ] Open Graph metadata.
- [ ] Structured data validated.
- [ ] No unintended noindex directives.
- [ ] No broken internal links.

## 13.7 Security

- [ ] HTTPS enforced.
- [ ] Environment variables secured.
- [ ] API input validated.
- [ ] Rate limiting implemented.
- [ ] No secrets exposed in frontend code.
- [ ] Admin access restricted.
- [ ] Security headers configured.
- [ ] Privacy policy reflects actual implementation.

## 13.8 Quality Assurance

- [ ] Desktop testing completed.
- [ ] Mobile testing completed.
- [ ] Tablet testing completed.
- [ ] Cross-browser testing completed.
- [ ] Accessibility checks completed.
- [ ] Lighthouse testing completed.
- [ ] Form testing completed.
- [ ] Broken link testing completed.
- [ ] No major console errors.
- [ ] No critical layout shifts.

---

# 14. DEVELOPMENT PHASES

## Phase 1: Technical Foundation

Deliverables:
- Project architecture.
- Route structure.
- Design tokens.
- Global layout.
- Navigation.
- Footer.
- Shared components.

## Phase 2: Core Page Implementation

Deliverables:
- Homepage.
- Services overview.
- Service detail pages.
- Industries.
- About.
- How We Work.

## Phase 3: Portfolio and Content

Deliverables:
- Case study listing.
- Case study detail template.
- Insights listing.
- Article template.
- CMS integration.

## Phase 4: Conversion Infrastructure

Deliverables:
- General engagement form.
- Product team enquiry form.
- Contact form.
- API endpoints.
- Email notifications.
- Spam protection.
- CRM integration if configured.

## Phase 5: SEO, Security and Analytics

Deliverables:
- Metadata system.
- Sitemap.
- Robots.txt.
- Structured data.
- Analytics.
- Consent management.
- Security configuration.

## Phase 6: QA and Launch

Deliverables:
- Responsive testing.
- Accessibility testing.
- Performance optimisation.
- Form testing.
- SEO validation.
- Production deployment.
- Post-launch monitoring.

---

# 15. IMPLEMENTATION RULES

The following rules are mandatory.

1. Do not rewrite the website's approved content without authorisation.
2. Do not introduce recruitment or staffing positioning.
3. Do not create new services outside the approved service list.
4. Do not fabricate client names, testimonials or performance metrics.
5. Do not expose confidential project information.
6. Do not create a separate implementation for every page when reusable components are appropriate.
7. Do not introduce unnecessary dependencies.
8. Do not hardcode content that should be managed through the CMS.
9. Do not use placeholder links in production.
10. Do not mark incomplete functionality as complete.
11. Do not sacrifice mobile usability for desktop visual effects.
12. Do not sacrifice accessibility for animation or visual styling.
13. Do not allow external integration failures to silently discard enquiries.
14. Do not deploy without testing all primary conversion paths.

---

# 16. FINAL DEFINITION OF DONE

The Taskive website is considered technically complete when:

- Every approved page is implemented.
- The website reflects the approved business positioning.
- The route structure is functional.
- Reusable components are established.
- Content can be maintained without unnecessary developer intervention.
- Forms reliably capture and store enquiries.
- Notifications and configured integrations work.
- SEO foundations are in place.
- Security requirements are implemented.
- The site is responsive and accessible.
- Performance targets have been measured.
- Acceptance criteria have been tested.
- Production deployment is stable.

The final product must function as a maintainable, scalable enterprise technology consultancy website—not merely a visually redesigned landing page.

---

# 17. AI DEVELOPMENT IMPLEMENTATION PROMPTS

The following prompts should be used sequentially. They are designed to prevent an AI coding agent from attempting to implement the entire website in one pass, introducing inconsistencies or breaking existing functionality.

## PROMPT 1 — REPOSITORY AUDIT AND IMPLEMENTATION PLANNING

Before making any code changes, perform a complete technical audit of the existing Taskive website repository.

Taskive is a software engineering and technology consulting company. Its positioning is:

"The technical team behind your next platform."

It designs, builds, modernises and owns software for growing and enterprise companies.

Your first task is to understand the existing implementation.

Audit:

1. Current framework and version.
2. Application routing structure.
3. Existing page implementations.
4. Component architecture.
5. Global styles and design tokens.
6. Typography and font loading.
7. Existing assets and image handling.
8. Current form implementations.
9. API endpoints.
10. Existing integrations.
11. SEO implementation.
12. CMS or content management setup.
13. Environment variables and configuration.
14. Responsive behaviour.
15. Existing technical debt.

Identify:
- What can be retained.
- What needs refactoring.
- What is missing.
- What is duplicated.
- What could create technical problems.
- What must not be changed because it is already working.

Produce a technical implementation plan before changing the code.

Do not immediately rebuild the website.

Do not change the business positioning, content direction or visual identity.

Do not introduce recruitment, staffing or workforce placement language.

Your output must include:
- Current architecture summary.
- Existing route inventory.
- Component inventory.
- Technical gaps.
- Recommended implementation order.
- Risks and dependencies.
- Files likely to be modified.

Wait for approval before implementing major architectural changes.

## PROMPT 2 — ROUTING AND APPLICATION ARCHITECTURE

Implement the approved Taskive website route architecture.

Use the existing framework and routing conventions.

Implement the approved routes:

- Homepage.
- Services overview.
- Six individual service pages.
- Dedicated product development teams.
- Industries.
- Work and case studies.
- Individual case studies.
- How We Work.
- About.
- Insights.
- Individual insight articles.
- Start an Engagement.
- Build a Product Team.
- Contact.
- Privacy Policy.
- Terms of Service.

Requirements:

1. Use clean, descriptive URLs.
2. Implement dynamic routes for case studies and insights.
3. Implement appropriate 404 handling.
4. Ensure direct URL navigation works.
5. Implement shared layouts.
6. Avoid unnecessary client-side rendering.
7. Ensure route metadata can be configured independently.
8. Avoid duplicate page implementations.
9. Preserve existing working features.
10. Ensure mobile and desktop navigation are supported.

Do not create placeholder pages that look complete but have no meaningful implementation.

If content is not yet available, use an explicitly defined draft or unavailable state.

At the end, provide:
- Implemented route list.
- Files created.
- Files modified.
- Any incomplete routes.
- Testing results.

## PROMPT 3 — REUSABLE COMPONENT ARCHITECTURE

Refactor the website into a consistent reusable component system.

Create reusable components for:

- Header.
- Footer.
- Navigation.
- Mobile menu.
- Breadcrumbs.
- Page containers.
- Section headers.
- Hero sections.
- Service cards.
- Service grids.
- Capability lists.
- Portfolio cards.
- Case study sections.
- Article cards.
- CTA sections.
- Form controls.
- Form validation.
- Success and error states.

Important design requirements:

- Avoid repetitive square-card layouts.
- Use varied editorial layouts where appropriate.
- Maintain consistent spacing and typography.
- Support responsive variants.
- Avoid unnecessary prop complexity.
- Keep components focused and reusable.
- Ensure semantic HTML and accessibility.
- Avoid duplicating identical code across pages.

Create appropriate component variants for different page contexts rather than forcing every section into one generic component.

Do not introduce new visual styles that conflict with the approved UI/UX document.

## PROMPT 4 — CMS AND CONTENT DATA MODELS

Implement the approved content architecture for Taskive.

The content system must support:

1. Services.
2. Industries.
3. Case studies.
4. Insights.
5. Global site configuration.
6. SEO metadata.

Use structured, typed data models.

Each content type must support:
- Unique identifier.
- Slug.
- Title.
- Description.
- Main content.
- Relevant images.
- Publication status.
- SEO metadata.

Case studies must support public, anonymized and confidential visibility.

Confidential projects must never become publicly accessible through accidental slug access or API exposure.

Ensure that:
- Published content can render publicly.
- Draft content is restricted.
- Missing content returns a proper not-found state.
- Content relationships are handled consistently.
- The content architecture can support additional services and case studies later.

If a CMS is already configured, use the existing CMS.

If no CMS exists, first assess whether structured local content is sufficient or whether a CMS integration is justified.

Do not introduce an unnecessary paid service.

Provide sample content using only verified Taskive information.

Do not invent client outcomes, testimonials or project metrics.

## PROMPT 5 — ENGAGEMENT FORM IMPLEMENTATION

Implement the general engagement form at:

`/start-an-engagement`

Use the approved form specification.

Fields must include:

- Full name.
- Work email.
- Company name.
- Company website.
- Company size.
- Industry.
- Service interest.
- Product status.
- Project goals.
- Expected timeline.
- Optional budget.
- Additional information.
- Consent.

Requirements:

1. Use reusable form components.
2. Implement client-side and server-side validation.
3. Validate email and URL formats.
4. Show accessible field-level errors.
5. Preserve form values after recoverable errors.
6. Display a loading state during submission.
7. Prevent duplicate submissions.
8. Store successful submissions securely.
9. Generate a unique enquiry reference.
10. Trigger internal notification.
11. Display a branded confirmation state.
12. Implement spam protection and rate limiting.

The form must be usable on mobile.

Do not make optional fields mandatory.

Do not silently discard a valid enquiry when an external email or CRM integration fails.

## PROMPT 6 — DEDICATED PRODUCT TEAM FORM

Implement the dedicated product development team enquiry form at:

`/build-a-product-team`

This is an engineering partnership enquiry form, not a recruitment request form.

It must capture:

- Company information.
- Product context.
- Product development stage.
- Product goals.
- Existing roadmap information.
- Required technical capabilities.
- Optional role or capability entries.
- Desired team size where known.
- Seniority requirements where known.
- Timeline.
- Engagement duration.
- Existing technology stack.
- Additional context.

Allow repeatable role/capability entries.

Each entry should support:
- Capability or role.
- Quantity.
- Seniority.
- Notes.

Include the option:

"I'd like Taskive to recommend the right team structure."

This option must allow the user to submit without defining exact roles or headcount.

The form must adapt its behaviour appropriately when the recommendation option is selected.

Requirements:
- Do not force unnecessary fields.
- Use clear grouping.
- Keep the experience manageable on mobile.
- Validate data on both client and server.
- Preserve entered values on errors.
- Store enquiries securely.
- Trigger internal notifications.
- Show a confirmation state.

The language throughout must communicate engineering partnership, roadmap alignment, product development and delivery ownership.

Do not describe this as recruitment, staff placement or a talent marketplace.

## PROMPT 7 — EMAIL AND CRM INTEGRATIONS

Implement the enquiry notification infrastructure.

Use the existing configured email provider if one exists.

Otherwise, assess an appropriate transactional email provider.

Implement:

1. Internal enquiry notification.
2. User submission confirmation.
3. Branded email templates.
4. Enquiry reference numbers.
5. Integration error logging.
6. Retry handling where appropriate.

Prepare the architecture for CRM integration.

If a CRM is configured, integrate it without making the CRM a dependency for successful form submission.

The database or primary enquiry store must remain the reliable source of record.

Do not expose API keys in frontend code.

Do not send personal form information to analytics platforms.

Provide a clear integration configuration guide.

## PROMPT 8 — SEO IMPLEMENTATION

Implement a complete technical SEO foundation.

Requirements:

- Page-specific title tags.
- Page-specific meta descriptions.
- Canonical URLs.
- Open Graph tags.
- Social sharing metadata.
- XML sitemap.
- Robots.txt.
- Semantic page structure.
- Correct H1 and heading hierarchy.
- Breadcrumbs where appropriate.
- Image alt text.
- Internal linking.
- Structured data.

Use appropriate structured data types for the actual content.

Do not invent ratings, reviews, certifications, awards or client relationships.

Ensure:
- Draft content is not indexed.
- Confidential content is not publicly exposed.
- Form confirmation states are not indexed.
- Duplicate URLs are handled appropriately.

Validate the final implementation using suitable SEO testing tools.

## PROMPT 9 — PERFORMANCE AND ACCESSIBILITY OPTIMISATION

Audit and optimise the website for performance and accessibility.

Performance targets:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Implement:
- Responsive image optimisation.
- Appropriate font loading.
- Lazy loading.
- Reduced JavaScript where possible.
- Efficient rendering.
- Layout stability.
- Appropriate caching.

Accessibility target: WCAG 2.2 AA.

Test:
- Keyboard navigation.
- Focus visibility.
- Colour contrast.
- Form labels.
- Error messages.
- Screen-reader behaviour.
- Menu accessibility.
- Reduced motion.
- Heading hierarchy.

Do not remove meaningful visual elements simply to improve automated scores.

Maintain the approved visual design while improving technical performance.

## PROMPT 10 — COMPLETE WEBSITE QA AND ACCEPTANCE TESTING

Conduct a comprehensive technical QA audit of the completed Taskive website.

Test every approved route.

Test:
- Desktop layouts.
- Tablet layouts.
- Mobile layouts.
- Navigation.
- Dropdown menus.
- All internal links.
- All CTAs.
- All forms.
- Form validation.
- Form submission.
- Email notifications.
- CMS content rendering.
- Dynamic routes.
- SEO metadata.
- Structured data.
- Sitemap.
- Robots.txt.
- Accessibility.
- Performance.
- Security.
- Error states.

Check for:
- Broken links.
- Missing assets.
- Console errors.
- Failed API requests.
- Layout shifts.
- Horizontal overflow.
- Incorrect responsive behaviour.
- Duplicate metadata.
- Missing alt text.
- Unhandled form failures.
- Unintended public exposure of confidential content.

Produce a QA report containing:

1. Test performed.
2. Expected result.
3. Actual result.
4. Status.
5. Identified issue.
6. Severity.
7. Recommended fix.
8. Verification after fixing.

Do not declare the website production-ready while critical or high-severity issues remain unresolved.

---

# 18. FINAL DEVELOPER HANDOVER REQUIREMENTS

At the end of implementation, provide:

1. Updated architecture documentation.
2. Route inventory.
3. Component inventory.
4. CMS/data model documentation.
5. Form field and validation documentation.
6. API endpoint documentation.
7. Integration configuration guide.
8. Environment variable reference.
9. SEO implementation summary.
10. Security implementation summary.
11. QA report.
12. Deployment instructions.
13. Known limitations.
14. Outstanding issues.

The implementation must be understandable and maintainable by another development team without depending on undocumented knowledge from the original developer.

**Final standard:** Taskive's website must communicate the credibility of a mature software engineering and technology consulting company while remaining technically scalable, commercially effective and straightforward to maintain.