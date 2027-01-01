import { handleEnquiry } from '@/lib/enquiry-handler';
import {
  productTeamCrossChecks, productTeamLabels, productTeamSchema,
} from '@/lib/enquiry-schemas';
import { enquiryInternalEmail, enquiryReplyEmail, type EmailRow } from '@/lib/emails';

export const runtime = 'nodejs';

const describeRoles = (roles: { capability: string; seniority: string; count: string }[]) =>
  roles.length === 0
    ? ''
    : roles.map((r) => `${r.count} × ${r.seniority} ${r.capability}`).join('\n');

/** TASK-071 and TASK-073. The dedicated product team enquiry. */
export async function POST(req: Request) {
  return handleEnquiry(req, {
    type: 'product_team',
    sourcePath: '/build-a-product-team',
    schema: productTeamSchema,
    labels: productTeamLabels,
    crossChecks: productTeamCrossChecks,
    identity: (v) => ({ fullName: v.fullName, email: v.email, companyName: v.companyName }),
    internalEmail: (v, meta) => {
      const shape = v.wantsRecommendation
        ? 'Asked Taskive to recommend the team structure'
        : `${v.roles.length} role ${v.roles.length === 1 ? 'line' : 'lines'} specified`;
      const rows: EmailRow[] = [
        { label: 'Name', value: v.fullName },
        { label: 'Email', value: v.email },
        { label: 'Company', value: v.companyName },
        { label: 'Website', value: v.companyWebsite },
        { label: 'Engagement length', value: v.engagementLength },
        { label: 'Wants to start', value: v.startTimeline },
        { label: 'Team shape', value: shape },
      ];
      return {
        subject: `[${meta.reference}] Product team enquiry: ${v.fullName} (${v.companyName})`,
        html: enquiryInternalEmail({
          heading: 'New product team enquiry',
          reference: meta.reference,
          rows,
          blocks: [
            { label: 'Roles requested', body: describeRoles(v.roles) },
            { label: 'Product and roadmap', body: v.productContext },
            { label: 'Anything else', body: v.notes },
          ],
          submittedDate: meta.submittedAt,
        }),
      };
    },
    replyEmail: (v, meta) => ({
      subject: `We have your product team enquiry — ${meta.reference}`,
      html: enquiryReplyEmail({
        fullName: v.fullName,
        reference: meta.reference,
        intro: v.wantsRecommendation
          ? 'You asked us to recommend the team structure. We will read your product context and come back within one business day with a proposed shape and what it would take to run it.'
          : 'We will review the roles you described against your product context and come back within one business day with availability and a proposed structure.',
        rows: [
          { label: 'Company', value: v.companyName },
          { label: 'Engagement length', value: v.engagementLength },
          { label: 'Start', value: v.startTimeline },
          {
            label: 'Roles',
            value: v.wantsRecommendation ? 'Recommendation requested' : describeRoles(v.roles).replace(/\n/g, ', '),
          },
        ],
        submittedDate: meta.submittedAt,
      }),
    }),
  });
}
