/**
 * The three enquiry shapes, defined once. TASK-070, TASK-071, TASK-072.
 *
 * Both the form component and the API route import from here, so a field
 * cannot drift between what the page collects and what the server accepts.
 *
 * There is no budget field. That was decision D8, settled by the business
 * owner on 2026-12-31: scope and timeline are collected here and budget is
 * handled in the first conversation.
 */
import {
  LIMITS, type Labels, type Schema, bool, choice, email, rows, text, url,
} from './validation';

/* ------------------------------------------------- shared option vocabularies */

export const COMPANY_SIZES = [
  '1-10', '11-50', '51-200', '201-1000', '1000+',
] as const;

export const PROJECT_TYPES = [
  'New product build',
  'Platform modernisation',
  'AI and automation',
  'Enterprise integration',
  'Technology strategy or advisory',
  'Dedicated product team',
  'Something else',
] as const;

export const TIMELINES = [
  'Immediately',
  'Within 1-3 months',
  'Within 3-6 months',
  'Later than 6 months',
  'Still exploring',
] as const;

export const ENGAGEMENT_LENGTHS = [
  '3-6 months', '6-12 months', '12 months or more', 'Not yet decided',
] as const;

export const CAPABILITIES = [
  'Frontend engineering',
  'Backend engineering',
  'Mobile engineering',
  'Cloud and DevOps',
  'Data engineering',
  'AI and machine learning',
  'Quality assurance',
  'Product design',
  'Product management',
  'Technical leadership',
] as const;

export const SENIORITIES = ['Mid', 'Senior', 'Lead'] as const;

export const CONTACT_TOPICS = [
  'New engagement',
  'Dedicated product team',
  'Partnership',
  'Careers',
  'Press or media',
  'Something else',
] as const;

/* --------------------------------------------------------- TASK-070 engagement */

export const engagementSchema = {
  fullName: text({ max: LIMITS.name }),
  email: email(),
  companyName: text({ max: LIMITS.company }),
  companyWebsite: url({ required: false }),
  companySize: choice(COMPANY_SIZES),
  projectType: choice(PROJECT_TYPES),
  timeline: choice(TIMELINES),
  description: text({ max: LIMITS.description, min: 40 }),
} satisfies Schema;

export const engagementLabels: Labels = {
  fullName: 'Full name',
  email: 'Work email',
  companyName: 'Company name',
  companyWebsite: 'Company website',
  companySize: 'Company size',
  projectType: 'What you need',
  timeline: 'Timeline',
  description: 'What you are trying to build or fix',
};

/* ------------------------------------------------------- TASK-071 product team */

const roleSchema = {
  capability: choice(CAPABILITIES),
  seniority: choice(SENIORITIES),
  count: choice(['1', '2', '3', '4', '5+'] as const),
} satisfies Schema;

const roleLabels: Labels = {
  capability: 'Capability',
  seniority: 'Seniority',
  count: 'How many',
};

export const productTeamSchema = {
  fullName: text({ max: LIMITS.name }),
  email: email(),
  companyName: text({ max: LIMITS.company }),
  companyWebsite: url({ required: false }),
  productContext: text({ max: LIMITS.description, min: 40 }),
  engagementLength: choice(ENGAGEMENT_LENGTHS),
  startTimeline: choice(TIMELINES),
  // When this is on, the roles list may be empty: the visitor is asking
  // Taskive to propose the shape of the team instead of specifying it.
  wantsRecommendation: bool(),
  roles: rows(roleSchema, roleLabels, { max: 10 }),
  notes: text({ required: false, max: LIMITS.description }),
} satisfies Schema;

export const productTeamLabels: Labels = {
  fullName: 'Full name',
  email: 'Work email',
  companyName: 'Company name',
  companyWebsite: 'Company website',
  productContext: 'Your product and roadmap',
  engagementLength: 'Expected engagement length',
  startTimeline: 'When you want to start',
  wantsRecommendation: 'Ask Taskive to recommend the team',
  roles: 'Roles',
  notes: 'Anything else',
};

/**
 * The one rule the field schemas cannot express on their own: a request has
 * to say what it wants, either by listing roles or by asking for a
 * recommendation. Returned in the same FieldErrors shape as everything else.
 */
export function productTeamCrossChecks(value: {
  wantsRecommendation: boolean;
  roles: unknown[];
}): Record<string, string> {
  if (!value.wantsRecommendation && value.roles.length === 0) {
    return {
      roles: 'Add at least one role, or ask us to recommend the team structure.',
    };
  }
  return {};
}

/* ----------------------------------------------------------- TASK-072 contact */

export const contactSchema = {
  fullName: text({ max: LIMITS.name }),
  email: email(),
  companyName: text({ required: false, max: LIMITS.company }),
  topic: choice(CONTACT_TOPICS),
  message: text({ max: LIMITS.description, min: 20 }),
} satisfies Schema;

export const contactLabels: Labels = {
  fullName: 'Full name',
  email: 'Email',
  companyName: 'Company',
  topic: 'What is this about',
  message: 'Message',
};

export const CAPABILITY_OPTIONS = CAPABILITIES.map((c) => ({ value: c, label: c }));
export const asOptions = (list: readonly string[]) => list.map((v) => ({ value: v, label: v }));
