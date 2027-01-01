import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';
export async function PATCH(req: Request) {
  const ctx = await getAdminContext(['super_admin','finance_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const id = String(body?.id ?? ''); const status = String(body?.status ?? '');
  if (!id || !['planned','invoiced','paid','overdue','cancelled'].includes(status)) return NextResponse.json({ error: 'Invalid milestone update' }, { status: 400 });
  const { data: current, error: currentError } = await ctx.db.from('contract_milestones').select('id,status,contract_id').eq('id', id).maybeSingle();
  if (currentError || !current) return NextResponse.json({ error: 'Milestone not found.' }, { status: 404 });
  if (current.status === 'paid' && status !== 'paid') return NextResponse.json({ error: 'A recorded payment cannot be reversed here. Contact an administrator to correct the payment record.' }, { status: 409 });
  const update = { status, invoiced_at: status === 'invoiced' ? String(body?.invoiced_at || new Date().toISOString().slice(0,10)) : body?.invoiced_at || null, paid_at: status === 'paid' ? String(body?.paid_at || new Date().toISOString().slice(0,10)) : null, payment_reference: status === 'paid' ? String(body?.payment_reference ?? '').slice(0,160) : null, updated_by: ctx.userId };
  const { data, error } = await ctx.db.from('contract_milestones').update(update).eq('id', id).select('*').single();
  if (error) return NextResponse.json({ error: 'Could not update milestone' }, { status: 400 });
  if (status === 'paid') {
    const { error: invoiceError } = await ctx.db.from('contract_invoices').update({ status: 'paid' }).eq('milestone_id', id);
    if (invoiceError) return NextResponse.json({ error: 'Payment was recorded, but the invoice status could not be updated. Refresh and contact an administrator if it remains out of sync.' }, { status: 503 });
  }
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: `milestone_${status}`, entity_type: 'contract_milestone', entity_id: id, details: { amount: data.amount, paid_at: data.paid_at, currency: body?.currency } });
  return NextResponse.json({ milestone: data });
}
