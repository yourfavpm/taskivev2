import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';
import { createInvoicePdf, type InvoicePdfData } from '@/lib/admin/invoice-pdf';
import { billingPaymentLines } from '@/lib/admin/billing';

export const runtime = 'nodejs';

async function loadInvoice(ctx: Awaited<ReturnType<typeof getAdminContext>>, id: string) {
  if (!ctx) return null;
  const { data } = await ctx.db.from('contract_invoices')
    .select('*, contracts(client_name,client_email,enquiry_id,title,contract_value,notes), contract_milestones(name,description)')
    .eq('id', id).maybeSingle();
  if (!data) return null;
  const contract = Array.isArray(data.contracts) ? data.contracts[0] : data.contracts;
  const milestone = Array.isArray(data.contract_milestones) ? data.contract_milestones[0] : data.contract_milestones;
  if (!contract || !milestone) return null;
  const { data: account } = await ctx.db.from('billing_accounts').select('*').eq('currency', data.currency).maybeSingle();
  let clientEmail = contract.client_email;
  if (!clientEmail && contract.enquiry_id) {
    const { data: enquiry } = await ctx.db.from('enquiries').select('email').eq('id', contract.enquiry_id).maybeSingle();
    clientEmail = enquiry?.email ?? null;
  }
  const pdf: InvoicePdfData = {
    invoiceNumber: data.invoice_number,
    issueDate: data.issue_date,
    dueDate: data.due_date,
    clientName: contract.client_name,
    clientEmail,
    companyName: contract.client_name,
    contractTitle: contract.title,
    milestoneName: milestone.name,
    description: milestone.description || contract.notes || 'Milestone delivery under the agreed contract.',
    currency: data.currency,
    amount: Number(data.amount),
    contractValue: Number(contract.contract_value),
    paymentDetails: billingPaymentLines(account),
  };
  return { data, contract, milestone, pdf };
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const ctx = await getAdminContext(['super_admin', 'finance_admin', 'sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { id } = await params;
  const record = await loadInvoice(ctx, id);
  if (!record) return NextResponse.json({ error: 'Invoice not found.' }, { status: 404 });
  const file = await createInvoicePdf(record.pdf);
  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${record.data.invoice_number}.pdf"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
