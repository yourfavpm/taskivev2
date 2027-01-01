import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';
export async function GET() {
  const ctx = await getAdminContext(['super_admin','finance_admin','sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { data, error } = await ctx.db.from('contracts').select('*, contract_milestones(*)').order('created_at', { ascending: false }).limit(300);
  if (error) return NextResponse.json({ error: 'Could not load contracts' }, { status: 503 });
  return NextResponse.json({ contracts: data ?? [] });
}
export async function POST(req: Request) {
  const ctx = await getAdminContext(['super_admin','finance_admin','sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const client_name = String(body?.client_name ?? '').trim(); const title = String(body?.title ?? '').trim(); const currency = String(body?.currency ?? '').trim().toUpperCase(); const contract_value = Number(body?.contract_value);
  if (!client_name || !title || !/^[A-Z]{3}$/.test(currency) || !Number.isFinite(contract_value) || contract_value <= 0) return NextResponse.json({ error: 'Enter a client, title, three-letter currency and positive contract value.' }, { status: 400 });
  const { data: contract, error } = await ctx.db.from('contracts').insert({ client_name, title, currency, contract_value, status: body?.status === 'active' ? 'active' : 'draft', signed_at: body?.signed_at || null, starts_at: body?.starts_at || null, ends_at: body?.ends_at || null, enquiry_id: body?.enquiry_id || null, notes: String(body?.notes ?? ''), created_by: ctx.userId, updated_by: ctx.userId }).select('*').single();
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
  if(!id||!['active','completed','cancelled'].includes(status))return NextResponse.json({error:'Invalid contract update.'},{status:400});
  if(status==='completed'){
    const {data}=await ctx.db.from('contract_milestones').select('status').eq('contract_id',id);
    if(!data?.length||data.some((m)=>m.status!=='paid'))return NextResponse.json({error:'Record every milestone payment before completing the contract.'},{status:409});
  }
  const {data,error}=await ctx.db.from('contracts').update({status,updated_by:ctx.userId}).eq('id',id).select('id,status').single();
  if(error)return NextResponse.json({error:'Could not update contract.'},{status:400});
  if(status==='cancelled')await ctx.db.from('contract_milestones').update({status:'cancelled',updated_by:ctx.userId}).eq('contract_id',id).neq('status','paid');
  await ctx.db.from('admin_audit_events').insert({actor_id:ctx.userId,actor_email:ctx.email,action:`contract_${status}`,entity_type:'contract',entity_id:id});
  return NextResponse.json({contract:data});
}
