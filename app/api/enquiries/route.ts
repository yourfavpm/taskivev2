import { NextResponse } from 'next/server';
import { handleEnquiry } from '@/lib/enquiry-handler';
import { engagementLabels, engagementSchema } from '@/lib/enquiry-schemas';
import { enquiryInternalEmail, enquiryReplyEmail, type EmailRow } from '@/lib/emails';
import type { EnquiryType } from '@/lib/enquiries';
import { getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';

/** TASK-070 and TASK-073. The general engagement enquiry. */
export async function POST(req: Request) {
  return handleEnquiry(req, {
    type: 'engagement',
    sourcePath: '/start-an-engagement',
    schema: engagementSchema,
    labels: engagementLabels,
    identity: (v) => ({ fullName: v.fullName, email: v.email, companyName: v.companyName }),
    internalEmail: (v, meta) => {
      const rows: EmailRow[] = [
        { label: 'Name', value: v.fullName },
        { label: 'Email', value: v.email },
        { label: 'Company', value: v.companyName },
        { label: 'Website', value: v.companyWebsite },
        { label: 'Company size', value: v.companySize },
        { label: 'What they need', value: v.projectType },
        { label: 'Timeline', value: v.timeline },
      ];
      return {
        subject: `[${meta.reference}] Engagement enquiry: ${v.fullName} (${v.companyName})`,
        html: enquiryInternalEmail({
          heading: 'New engagement enquiry',
          reference: meta.reference,
          rows,
          blocks: [{ label: 'What they are trying to build or fix', body: v.description }],
          submittedDate: meta.submittedAt,
        }),
      };
    },
    replyEmail: (v, meta) => ({
      subject: `We have your enquiry — ${meta.reference}`,
      html: enquiryReplyEmail({
        fullName: v.fullName,
        reference: meta.reference,
        intro:
          'A senior engineer will read this and come back to you within one business day. If it is a fit we will suggest a call; if it is not, we will say so and point you somewhere better.',
        rows: [
          { label: 'Company', value: v.companyName },
          { label: 'What you need', value: v.projectType },
          { label: 'Timeline', value: v.timeline },
        ],
        submittedDate: meta.submittedAt,
      }),
    }),
  });
}

/** TASK-074 administrator retrieval, protected by the Epic 13 session and sales role. */
export async function GET(req: Request) {
  const ctx = await getAdminContext(['super_admin', 'sales_admin']);
  if (!ctx) {
    return NextResponse.json({ ok: false, error: 'Not authorised.' }, { status: 401 });
  }
  const url = new URL(req.url);
  const type = url.searchParams.get('type') as EnquiryType | null;
  const limit = Number(url.searchParams.get('limit') ?? 50);
  const before = url.searchParams.get('before') ?? undefined;
  try {
    let query = ctx.db.from('enquiries').select('id,reference,type,status,submitted_at,full_name,email,company_name,crm_status,qualification_score,priority,assigned_to,admin_notes,lost_reason,last_contacted_at').order('submitted_at',{ascending:false}).limit(Math.min(Number.isFinite(limit)?limit:50,200));
    if(type) query=query.eq('type',type);
    if(before) query=query.lt('submitted_at',before);
    const {data,error}=await query;
    if(error) throw error;
    const rows=data??[];
    return NextResponse.json({ ok: true, count: rows.length, enquiries: rows });
  } catch (error) {
    console.error('[enquiries] admin list failed:', error);
    return NextResponse.json({ ok: false, error: 'Could not read enquiries.' }, { status: 503 });
  }
}
