import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';
const currencies = ['USD', 'NGN'] as const;
const fields = ['account_name', 'bank_name', 'account_number', 'bank_address', 'routing_number', 'swift_code', 'iban', 'payment_instructions'] as const;

export async function GET() {
  const ctx = await getAdminContext(['super_admin', 'finance_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { data, error } = await ctx.db.from('billing_accounts').select('*').in('currency', [...currencies]);
  if (error) return NextResponse.json({ error: 'Could not load billing details. Apply the billing accounts migration first.' }, { status: 503 });
  const accounts = Object.fromEntries(currencies.map((currency) => [currency, data?.find((row) => row.currency === currency) ?? { currency, ...Object.fromEntries(fields.map((field) => [field, ''])) }]));
  return NextResponse.json({ accounts });
}

export async function PUT(req: Request) {
  const ctx = await getAdminContext(['super_admin', 'finance_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  const records: Record<string, unknown>[] = [];
  for (const currency of currencies) {
    const source = body?.[currency];
    if (!source || typeof source !== 'object' || Array.isArray(source)) return NextResponse.json({ error: `Missing ${currency} billing details.` }, { status: 400 });
    const record: Record<string, unknown> = { currency, updated_by: ctx.userId };
    for (const field of fields) {
      const maximum = field === 'payment_instructions' ? 360 : field === 'bank_address' ? 240 : field === 'account_number' ? 80 : field === 'swift_code' ? 30 : field === 'iban' || field === 'routing_number' ? 80 : 180;
      record[field] = String((source as Record<string, unknown>)[field] ?? '').trim().slice(0, maximum);
    }
    records.push(record);
  }
  const { data, error } = await ctx.db.from('billing_accounts').upsert(records, { onConflict: 'currency' }).select('*');
  if (error) return NextResponse.json({ error: 'Could not save billing details. Apply the billing accounts migration first.' }, { status: 503 });
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: 'save_billing_accounts', entity_type: 'billing_settings', details: { currencies } });
  return NextResponse.json({ accounts: data });
}
