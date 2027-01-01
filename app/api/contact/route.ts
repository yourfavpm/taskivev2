import { handleEnquiry } from '@/lib/enquiry-handler';
import { contactLabels, contactSchema } from '@/lib/enquiry-schemas';
import { enquiryInternalEmail, enquiryReplyEmail, type EmailRow } from '@/lib/emails';

export const runtime = 'nodejs';

/** TASK-072 and TASK-073. General contact, for anything that is not a brief. */
export async function POST(req: Request) {
  return handleEnquiry(req, {
    type: 'contact',
    sourcePath: '/contact',
    schema: contactSchema,
    labels: contactLabels,
    identity: (v) => ({ fullName: v.fullName, email: v.email, companyName: v.companyName || undefined }),
    internalEmail: (v, meta) => {
      const rows: EmailRow[] = [
        { label: 'Name', value: v.fullName },
        { label: 'Email', value: v.email },
        { label: 'Company', value: v.companyName },
        { label: 'Topic', value: v.topic },
      ];
      return {
        subject: `[${meta.reference}] Contact: ${v.topic} — ${v.fullName}`,
        html: enquiryInternalEmail({
          heading: 'New contact message',
          reference: meta.reference,
          rows,
          blocks: [{ label: 'Message', body: v.message }],
          submittedDate: meta.submittedAt,
        }),
      };
    },
    replyEmail: (v, meta) => ({
      subject: `We have your message — ${meta.reference}`,
      html: enquiryReplyEmail({
        fullName: v.fullName,
        reference: meta.reference,
        intro:
          'Someone will read this and reply within one business day. If your message is about a project, you can also use the engagement form, which asks the questions we would otherwise have to come back for.',
        rows: [{ label: 'Topic', value: v.topic }],
        submittedDate: meta.submittedAt,
      }),
    }),
  });
}
