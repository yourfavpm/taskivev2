import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getAdminContext } from '@/lib/admin/server';
import { createInvoicePdf, type InvoicePdfData } from '@/lib/admin/invoice-pdf';
import { contractInvoiceEmail } from '@/lib/emails';
import { billingPaymentLines } from '@/lib/admin/billing';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const ctx = await getAdminContext(['super_admin', 'finance_admin', 'sales_admin']);
  if (!ctx) return NextResponse.json({ error: 'Not authorised' }, { status: 401 });
  const { id } = await params;
  const { data, error } = await ctx.db.from('contract_invoices')
    .select('*, contracts(client_name,client_email,enquiry_id,title,contract_value,notes), contract_milestones(name,description)')
    .eq('id', id).maybeSingle();
  if (error || !data) return NextResponse.json({ error: 'Invoice not found.' }, { status: 404 });
  const contract = Array.isArray(data.contracts) ? data.contracts[0] : data.contracts;
  const milestone = Array.isArray(data.contract_milestones) ? data.contract_milestones[0] : data.contract_milestones;
  if (!contract || !milestone) return NextResponse.json({ error: 'Invoice details are incomplete.' }, { status: 409 });
  let clientEmail = contract.client_email;
  if (!clientEmail && contract.enquiry_id) {
    const { data: enquiry } = await ctx.db.from('enquiries').select('email').eq('id', contract.enquiry_id).maybeSingle();
    clientEmail = enquiry?.email ?? null;
  }
  if (!clientEmail) return NextResponse.json({ error: 'Add the client email to this contract before sending its invoice.' }, { status: 400 });
  if (data.status === 'paid' || data.status === 'void') return NextResponse.json({ error: 'This invoice is already paid or void.' }, { status: 409 });
  const { data: billingAccount, error: billingError } = await ctx.db.from('billing_accounts').select('*').eq('currency', data.currency).maybeSingle();
  if (billingError || !billingAccount?.account_name || !billingAccount?.bank_name || !billingAccount?.account_number) {
    return NextResponse.json({ error: `Save complete ${data.currency} bank details in Admin → Billing settings before emailing this invoice.` }, { status: 409 });
  }
  const paymentDetails = billingPaymentLines(billingAccount);
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'Invoice email is not configured. Set RESEND_API_KEY on the server.' }, { status: 503 });

  const pdf: InvoicePdfData = {
    invoiceNumber: data.invoice_number, issueDate: data.issue_date, dueDate: data.due_date,
    clientName: contract.client_name, clientEmail, companyName: contract.client_name,
    contractTitle: contract.title, milestoneName: milestone.name,
    description: milestone.description || contract.notes || 'Milestone delivery under the agreed contract.',
    currency: data.currency, amount: Number(data.amount), contractValue: Number(contract.contract_value), paymentDetails,
  };
  let formattedAmount: string;
  try { formattedAmount = new Intl.NumberFormat('en', { style: 'currency', currency: data.currency }).format(Number(data.amount)); }
  catch { formattedAmount = `${data.currency} ${Number(data.amount).toFixed(2)}`; }

  try {
    const resend = new Resend(apiKey);
    const { error: sendError } = await resend.emails.send({
      from: process.env.LEAD_FROM_EMAIL || 'Taskive <info@taskive.tech>',
      to: [clientEmail],
      replyTo: process.env.LEAD_NOTIFICATION_EMAIL || site.email,
      subject: `Invoice ${data.invoice_number} · ${contract.title}`,
      html: contractInvoiceEmail({ clientName: contract.client_name, invoiceNumber: data.invoice_number, contractTitle: contract.title, milestoneName: milestone.name, currency: data.currency, amount: formattedAmount, dueDate: data.due_date, paymentDetails }),
      attachments: [{ filename: `${data.invoice_number}.pdf`, content: (await createInvoicePdf(pdf)).toString('base64') }],
    });
    if (sendError) throw sendError;
  } catch (sendError) {
    console.error(`[invoice] email delivery failed for ${id}:`, sendError);
    return NextResponse.json({ error: 'The invoice was created but could not be emailed. Check the mail configuration and try again.' }, { status: 502 });
  }

  const sentAt = new Date().toISOString();
  const { error: updateError } = await ctx.db.from('contract_invoices').update({ status: 'sent', sent_at: sentAt }).eq('id', id);
  if (updateError) console.error(`[invoice] email sent but invoice status update failed for ${id}:`, updateError);
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: 'send_contract_invoice', entity_type: 'contract_invoice', entity_id: id, details: { invoice_number: data.invoice_number, amount: data.amount, currency: data.currency } });
  return NextResponse.json({ ok: true, invoice_number: data.invoice_number, sent_at: sentAt });
}
