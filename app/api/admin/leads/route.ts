import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';
export async function GET() {
  const ctx = await getAdminContext(['super_admin', 'sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { data, error } = await ctx.db.from('enquiries').select('id,reference,type,status,submitted_at,full_name,email,company_name,payload,source_path,crm_status,qualification_score,priority,assigned_to,admin_notes,lost_reason,last_contacted_at').order('submitted_at', { ascending: false }).limit(300);
  if (error) return NextResponse.json({ error: 'Could not load leads' }, { status: 503 });
  const { data: contracts } = await ctx.db.from('contracts').select('id,enquiry_id,currency,contract_value,status').not('enquiry_id','is',null);
  const byLead = new Map((contracts ?? []).map((c) => [c.enquiry_id, c]));
  return NextResponse.json({ leads: (data ?? []).map((lead) => ({ ...lead, contract: byLead.get(lead.id) ?? null })) });
}

export async function PATCH(req: Request) {
  const ctx = await getAdminContext(['super_admin', 'sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const id = String(body?.id ?? '');
  const allowed = ['new','under_review','qualified','discovery_scheduled','discovery_completed','assessment','proposal_issued','negotiation','won','lost','archived','spam','closed'];
  if (!id || (body?.status !== undefined && !allowed.includes(String(body.status)))) return NextResponse.json({ error: 'Invalid lead update' }, { status: 400 });
  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  for (const key of ['status','qualification_score','priority','assigned_to','admin_notes','lost_reason','last_contacted_at'] as const) if (body?.[key] !== undefined) update[key] = body[key];
  if (update.qualification_score !== undefined && update.qualification_score !== null && (!Number.isInteger(update.qualification_score) || Number(update.qualification_score) < 0 || Number(update.qualification_score) > 100)) return NextResponse.json({ error: 'Score must be 0 to 100' }, { status: 400 });
  if (update.priority !== undefined && !['low','normal','high'].includes(String(update.priority))) return NextResponse.json({ error: 'Invalid priority' }, { status: 400 });
  delete update.updated_at;
  const { data, error } = await ctx.db.from('enquiries').update(update).eq('id', id).select('id,reference,status,qualification_score,priority,admin_notes,lost_reason,last_contacted_at').single();
  if (error) return NextResponse.json({ error: 'Could not update lead' }, { status: 400 });
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: 'update_lead', entity_type: 'enquiry', entity_id: id, details: { fields: Object.keys(update) } });
  return NextResponse.json({ lead: data });
}
