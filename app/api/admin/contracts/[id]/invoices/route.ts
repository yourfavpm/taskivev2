import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const ctx = await getAdminContext(['super_admin', 'finance_admin', 'sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { id: contractId } = await params;
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const milestoneId = String(body?.milestone_id ?? '');
  if (!milestoneId) return NextResponse.json({ error: 'Choose a contract milestone for this invoice.' }, { status: 400 });

  const [{ data: contract, error: contractError }, { data: milestone, error: milestoneError }] = await Promise.all([
    ctx.db.from('contracts').select('id,client_name,client_email,currency,status,signed_at').eq('id', contractId).maybeSingle(),
    ctx.db.from('contract_milestones').select('id,contract_id,amount,status,due_at').eq('id', milestoneId).eq('contract_id', contractId).maybeSingle(),
  ]);
  if (contractError || !contract) return NextResponse.json({ error: 'Contract not found.' }, { status: 404 });
  if (milestoneError || !milestone) return NextResponse.json({ error: 'Milestone not found for this contract.' }, { status: 404 });
  if (contract.status === 'cancelled' || (!contract.signed_at && !['active', 'completed'].includes(contract.status)) || milestone.status === 'cancelled' || milestone.status === 'paid') {
    return NextResponse.json({ error: 'Invoices can only be created for unpaid milestones on a signed contract.' }, { status: 409 });
  }

  const { data: existing, error: existingError } = await ctx.db.from('contract_invoices').select('*').eq('milestone_id', milestoneId).maybeSingle();
  if (existingError) return NextResponse.json({ error: 'Could not check the invoice record.' }, { status: 503 });
  if (existing) return NextResponse.json({ invoice: existing });

  const date = new Date().toISOString().slice(0, 10);
  const invoiceNumber = `TAS-${date.replaceAll('-', '')}-${randomBytes(3).toString('hex').toUpperCase()}`;
  const { data: invoice, error } = await ctx.db.from('contract_invoices').insert({
    contract_id: contractId,
    milestone_id: milestoneId,
    invoice_number: invoiceNumber,
    issue_date: date,
    due_date: milestone.due_at,
    amount: milestone.amount,
    currency: contract.currency,
    created_by: ctx.userId,
  }).select('*').single();
  if (error || !invoice) {
    const { data: concurrent } = await ctx.db.from('contract_invoices').select('*').eq('milestone_id', milestoneId).maybeSingle();
    if (concurrent) return NextResponse.json({ invoice: concurrent });
    return NextResponse.json({ error: 'Could not create invoice.' }, { status: 503 });
  }
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: 'create_contract_invoice', entity_type: 'contract_invoice', entity_id: invoice.id, details: { contract_id: contractId, milestone_id: milestoneId, amount: invoice.amount, currency: invoice.currency } });
  return NextResponse.json({ invoice }, { status: 201 });
}
