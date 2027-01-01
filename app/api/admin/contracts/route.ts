import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';
import { contractIsFullyPaid } from '@/lib/admin/revenue';

export const runtime = 'nodejs';
export async function GET() {
  const ctx = await getAdminContext(['super_admin','finance_admin','sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { data, error } = await ctx.db.from('contracts').select('*, contract_milestones(*), contract_invoices(*)').order('created_at', { ascending: false }).limit(300);
  if (error) return NextResponse.json({ error: 'Could not load contracts' }, { status: 503 });
  const enquiryIds = [...new Set((data ?? []).map((contract) => contract.enquiry_id).filter((id): id is string => Boolean(id)))];
  const enquiryEmails = new Map<string, string>();
  if (enquiryIds.length) {
    const { data: enquiries } = await ctx.db.from('enquiries').select('id,email').in('id', enquiryIds);
    for (const enquiry of enquiries ?? []) if (enquiry.email) enquiryEmails.set(enquiry.id, enquiry.email);
  }
  return NextResponse.json({ contracts: (data ?? []).map((contract) => ({ ...contract, client_email: contract.client_email || (contract.enquiry_id ? enquiryEmails.get(contract.enquiry_id) ?? null : null) })) });
}
export async function POST(req: Request) {
  const ctx = await getAdminContext(['super_admin','finance_admin','sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const client_name = String(body?.client_name ?? '').trim(); const title = String(body?.title ?? '').trim(); const currency = String(body?.currency ?? '').trim().toUpperCase(); const contract_value = Number(body?.contract_value);
  if (!client_name || !title || !['USD', 'NGN'].includes(currency) || !Number.isFinite(contract_value) || contract_value <= 0) return NextResponse.json({ error: 'Enter a client, title, USD or NGN currency and positive contract value.' }, { status: 400 });
  const clientEmail = String(body?.client_email ?? '').trim().toLowerCase();
  if (clientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) return NextResponse.json({ error: 'Enter a valid client email address.' }, { status: 400 });
  let resolvedClientEmail = clientEmail;
  const enquiryId = String(body?.enquiry_id ?? '').trim() || null;
  if (enquiryId && !resolvedClientEmail) {
    const { data: enquiry, error: enquiryError } = await ctx.db.from('enquiries').select('email').eq('id', enquiryId).maybeSingle();
    if (enquiryError || !enquiry?.email) return NextResponse.json({ error: 'The linked lead has no billing email. Add a client email before creating this contract.' }, { status: 400 });
    resolvedClientEmail = String(enquiry.email).trim().toLowerCase();
  }
  const { data: contract, error } = await ctx.db.from('contracts').insert({ client_name, client_email: resolvedClientEmail || null, title, currency, contract_value, status: body?.status === 'active' ? 'active' : 'draft', signed_at: body?.signed_at || null, starts_at: body?.starts_at || null, ends_at: body?.ends_at || null, enquiry_id: enquiryId, notes: String(body?.notes ?? ''), created_by: ctx.userId, updated_by: ctx.userId }).select('*').single();
  if (error || !contract) return NextResponse.json({ error: 'Could not create contract.' }, { status: 400 });
  const milestones = Array.isArray(body?.milestones) ? body.milestones as Record<string, unknown>[] : [];
  const parsed = milestones.map((m, i) => ({ contract_id: contract.id, sequence: i + 1, name: String(m.name ?? '').trim(), description: String(m.description ?? ''), amount: Number(m.amount), due_at: m.due_at || null, is_final: i === milestones.length - 1 || Boolean(m.is_final), status: 'planned', created_by: ctx.userId, updated_by: ctx.userId }));
  if (!parsed.length || parsed.length > 12 || parsed.some((m) => !m.name || !Number.isFinite(m.amount) || m.amount <= 0) || Math.abs(parsed.reduce((s,m) => s + m.amount, 0) - contract_value) > 0.01) {
    await ctx.db.from('contracts').delete().eq('id', contract.id);
    return NextResponse.json({ error: 'Add between one and twelve named payment milestones. Their amounts must add up to the contract value.' }, { status: 400 });
  }
  if (parsed.length) {
    const { error: milestoneError } = await ctx.db.from('contract_milestones').insert(parsed);
    if (milestoneError) { await ctx.db.from('contracts').delete().eq('id', contract.id); return NextResponse.json({ error: 'Could not save milestones.' }, { status: 400 }); }
  }
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: 'create_contract', entity_type: 'contract', entity_id: contract.id, details: { currency, contract_value, milestones: parsed.length } });
  return NextResponse.json({ contract }, { status: 201 });
}

export async function PATCH(req: Request) {
  const ctx = await getAdminContext(['super_admin','finance_admin','sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const id=String(body?.id??'');const status=String(body?.status??'');
  if(!id||(body?.status !== undefined&&!['active','completed','cancelled'].includes(status)))return NextResponse.json({error:'Invalid contract update.'},{status:400});
  if(status==='completed'){
    const { data: contract, error: contractError } = await ctx.db.from('contracts').select('contract_value').eq('id', id).single();
    const { data: milestones, error: milestoneError } = await ctx.db.from('contract_milestones').select('status,amount').eq('contract_id',id);
    if (contractError || milestoneError || !contract || !milestones?.length || !contractIsFullyPaid(contract.contract_value, milestones)) {
      return NextResponse.json({error:'A contract can be completed after recorded payments reach its full contract value.'},{status:409});
    }
  }
  const update: Record<string, unknown> = { updated_by: ctx.userId };
  if (body?.status !== undefined) update.status = status;
  if (body?.client_email !== undefined) {
    const email = String(body.client_email).trim().toLowerCase();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Enter a valid client email address.' }, { status: 400 });
    update.client_email = email || null;
  }
  if (Object.keys(update).length === 1) return NextResponse.json({ error: 'No contract changes were provided.' }, { status: 400 });
  const {data,error}=await ctx.db.from('contracts').update(update).eq('id',id).select('id,status,client_email').single();
  if(error)return NextResponse.json({error:'Could not update contract.'},{status:400});
  if(status==='cancelled')await ctx.db.from('contract_milestones').update({status:'cancelled',updated_by:ctx.userId}).eq('contract_id',id).neq('status','paid');
  await ctx.db.from('admin_audit_events').insert({actor_id:ctx.userId,actor_email:ctx.email,action:`contract_${status}`,entity_type:'contract',entity_id:id});
  return NextResponse.json({contract:data});
}
