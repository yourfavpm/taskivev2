'use client';

import { useEffect, useMemo, useState } from 'react';
import { contractIsFullyPaid, isBookedContract } from '@/lib/admin/revenue';

type Milestone = { id: string; sequence: number; name: string; amount: number; status: string; due_at: string | null; paid_at: string | null; payment_reference: string | null; is_final: boolean };
type Invoice = { id: string; milestone_id: string; invoice_number: string; status: string };
type Contract = { id: string; client_name: string; client_email: string | null; title: string; currency: string; contract_value: number; status: string; signed_at: string | null; contract_milestones: Milestone[]; contract_invoices: Invoice[] };
type Totals = { currency: string; booked: number; received: number; outstanding: number; monthlyBooked: number[]; monthlyReceived: number[] };
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function ContractsManager({ canRecordPayments }: { canRecordPayments: boolean }) {
  const [rows, setRows] = useState<Contract[]>([]);
  const [leads, setLeads] = useState<{ id: string; full_name: string; email: string; company_name: string | null; reference: string; status: string }[]>([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [invoiceBusy, setInvoiceBusy] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [selectedLead, setSelectedLead] = useState('');
  const [clientName, setClientName] = useState('');
  const [milestoneRows, setMilestoneRows] = useState<number[]>([0]);
  const [nextMilestoneRow, setNextMilestoneRow] = useState(1);

  async function load() {
    const [contractResponse, leadResponse] = await Promise.all([fetch('/api/admin/contracts', { cache: 'no-store' }), fetch('/api/admin/leads', { cache: 'no-store' })]);
    if (contractResponse.ok) setRows((await contractResponse.json()).contracts ?? []);
    if (leadResponse.ok) {
      const data = (await leadResponse.json()).leads ?? [];
      setLeads(data);
      const prefill = new URLSearchParams(window.location.search).get('lead');
      const lead = data.find((item: { id: string }) => item.id === prefill);
      if (lead) { setSelectedLead(lead.id); setClientName(lead.company_name || lead.full_name); }
    }
  }
  useEffect(() => { void load(); }, []);

  const totals = useMemo(() => {
    const result = new Map<string, Totals>();
    for (const currency of ['USD', 'NGN']) result.set(currency, { currency, booked: 0, received: 0, outstanding: 0, monthlyBooked: Array(12).fill(0), monthlyReceived: Array(12).fill(0) });
    for (const contract of rows) {
      const total = result.get(contract.currency) ?? { currency: contract.currency, booked: 0, received: 0, outstanding: 0, monthlyBooked: Array(12).fill(0), monthlyReceived: Array(12).fill(0) };
      const paid = (contract.contract_milestones ?? []).filter((item) => item.status === 'paid');
      const received = paid.reduce((sum, item) => sum + Number(item.amount), 0);
      total.received += received;
      for (const item of paid) if (item.paid_at && new Date(item.paid_at).getFullYear() === year) total.monthlyReceived[new Date(item.paid_at).getMonth()] += Number(item.amount);
      if (isBookedContract(contract.status, contract.signed_at)) {
        total.booked += Number(contract.contract_value);
        total.outstanding += Math.max(0, Number(contract.contract_value) - received);
        if (contract.signed_at && new Date(contract.signed_at).getFullYear() === year) total.monthlyBooked[new Date(contract.signed_at).getMonth()] += Number(contract.contract_value);
      }
      result.set(contract.currency, total);
    }
    return [...result.values()];
  }, [rows, year]);

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('');
    const form = new FormData(event.currentTarget);
    const milestones = milestoneRows.map((index) => ({ name: String(form.get(`m${index}name`) ?? ''), amount: Number(form.get(`m${index}amount`) ?? 0), due_at: String(form.get(`m${index}due`) ?? '') || null })).filter((item) => item.name || item.amount);
    const body = { enquiry_id: selectedLead || null, client_name: form.get('client'), client_email: form.get('client_email'), title: form.get('title'), currency: form.get('currency'), contract_value: Number(form.get('value')), signed_at: form.get('signed') || null, status: form.get('status'), notes: form.get('notes'), milestones };
    const response = await fetch('/api/admin/contracts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    setBusy(false);
    if (!response.ok) { setMessage((await response.json()).error ?? 'Could not save contract.'); return; }
    setMessage('Contract and payment schedule saved.'); event.currentTarget.reset(); setSelectedLead(''); setClientName(''); setMilestoneRows([nextMilestoneRow]); setNextMilestoneRow(nextMilestoneRow + 1); await load();
  }
  async function milestone(id: string, status: string) {
    const payment_reference = status === 'paid' ? window.prompt('Payment reference (optional):') ?? '' : '';
    const response = await fetch('/api/admin/milestones', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status, payment_reference }) });
    if (!response.ok) { setMessage((await response.json()).error ?? 'Could not update the milestone.'); return; }
    await load();
  }
  async function contractStatus(id: string, status: string) {
    const response = await fetch('/api/admin/contracts', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) });
    if (!response.ok) { setMessage((await response.json()).error ?? 'Could not update the contract.'); return; }
    setMessage(`Contract marked ${status}.`); await load();
  }
  async function saveClientEmail(contract: Contract, email: string) {
    const response = await fetch('/api/admin/contracts', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: contract.id, client_email: email }) });
    if (!response.ok) { setMessage((await response.json()).error ?? 'Could not save client email.'); return; }
    setMessage('Client email saved.'); await load();
  }
  async function invoiceAction(contract: Contract, item: Milestone, action: 'download' | 'email') {
    setInvoiceBusy(`${item.id}:${action}`); setMessage(action === 'email' ? `Preparing invoice email for ${contract.client_email || 'the client'}…` : 'Preparing branded invoice PDF…');
    try {
      let invoice = (contract.contract_invoices ?? []).find((entry) => entry.milestone_id === item.id);
      if (!invoice) {
        const createResponse = await fetch(`/api/admin/contracts/${contract.id}/invoices`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ milestone_id: item.id }) });
        const created = await createResponse.json();
        if (!createResponse.ok) throw new Error(created.error ?? 'Could not create invoice.');
        invoice = created.invoice;
      }
      if (!invoice) throw new Error('Invoice record was not returned. Please try again.');
      if (action === 'download') {
        const response = await fetch(`/api/admin/invoices/${invoice.id}`);
        if (!response.ok) throw new Error((await response.json()).error ?? 'Could not download invoice.');
        const url = URL.createObjectURL(await response.blob()); const link = document.createElement('a'); link.href = url; link.download = `${invoice.invoice_number}.pdf`; link.click(); URL.revokeObjectURL(url);
        setMessage(`Downloaded ${invoice.invoice_number}.`);
      } else {
        setMessage(`Sending invoice to ${contract.client_email}…`);
        const response = await fetch(`/api/admin/invoices/${invoice.id}/send`, { method: 'POST' }); const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? 'Could not email invoice.');
        setMessage(`Invoice ${result.invoice_number} emailed to the client.`);
      }
      await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Invoice action failed.'); }
    finally { setInvoiceBusy(''); }
  }
  const format = (amount: number, currency: string) => { try { return new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 2 }).format(amount); } catch { return `${currency} ${amount.toFixed(2)}`; } };

  return <>
    <header className="admin-heading"><div><h1>Contracts &amp; revenue</h1><p>Track signed contract value and manually recorded milestone payments. No payments are processed here.</p></div><label style={{ fontSize: 12 }}>Year <select value={year} onChange={(event) => setYear(Number(event.target.value))} style={{ padding: 9, marginLeft: 8 }}>{[year - 2, year - 1, year, year + 1].map((item) => <option key={item}>{item}</option>)}</select></label></header>
    {message && <p className="admin-message" role="status">{message}</p>}
    <section className="admin-grid">{totals.map((total) => <article className="admin-card" key={total.currency}><span className="admin-stat-label">{total.currency} · signed value</span><strong className="admin-stat">{format(total.booked, total.currency)}</strong><p className="admin-muted">Received {format(total.received, total.currency)} · Outstanding {format(total.outstanding, total.currency)}</p></article>)}</section>
    {totals.map((total) => <section className="admin-panel" key={`chart-${total.currency}`}><h2>{total.currency} · yearly movement {year}</h2><p className="admin-muted">Monthly signed contract value and recorded payments. Currency totals remain separate.</p><div className="admin-chart" aria-label={`${total.currency} monthly contract and payment activity`}>{total.monthlyBooked.map((value, index) => { const max = Math.max(...total.monthlyBooked, ...total.monthlyReceived, 1); return <div className="admin-chart-col" key={index} title={`${months[index]} signed ${format(value, total.currency)}, received ${format(total.monthlyReceived[index], total.currency)}`}><div style={{ display: 'flex', alignItems: 'flex-end', height: 180, gap: 3 }}><div className="admin-chart-bar" style={{ height: `${Math.max(2, value / max * 170)}px` }} /><div className="admin-chart-bar" style={{ height: `${Math.max(2, total.monthlyReceived[index] / max * 170)}px`, background: '#4253a4' }} /></div><small>{months[index]}</small></div>; })}</div></section>)}
    <div className="admin-grid" style={{ gridTemplateColumns: 'minmax(0,1.15fr) minmax(320px,.85fr)', alignItems: 'start' }}>
      <section className="admin-panel"><h2>Contract register</h2>{rows.length ? <table className="admin-table"><thead><tr><th>Client / contract</th><th>Value</th><th>Status</th><th>Payments</th></tr></thead><tbody>{rows.map((contract) => { const paid = (contract.contract_milestones ?? []).filter((item) => item.status === 'paid').reduce((sum, item) => sum + Number(item.amount), 0); const fullyPaid = contractIsFullyPaid(contract.contract_value, contract.contract_milestones ?? []); return <tr key={contract.id}><td><b>{contract.client_name}</b><br />{contract.title}<br /><small>Signed {contract.signed_at ?? 'date not entered'}</small><form onSubmit={(event) => { event.preventDefault(); void saveClientEmail(contract, String(new FormData(event.currentTarget).get('email') ?? '')); }} style={{ display: 'flex', gap: 6, marginTop: 8 }}><input aria-label={`Invoice email for ${contract.client_name}`} name="email" type="email" defaultValue={contract.client_email ?? ''} placeholder="Client invoice email" style={{ minWidth: 0, width: 190 }} /><button className="admin-button-secondary">Save email</button></form></td><td>{format(Number(contract.contract_value), contract.currency)}</td><td><span className="admin-pill">{contract.status}</span>{canRecordPayments && contract.status === 'active' && <button className="admin-button-secondary" style={{ display: 'block', marginTop: 6 }} disabled={!fullyPaid} title={!fullyPaid ? 'Record payments for the full contract value first.' : undefined} onClick={() => void contractStatus(contract.id, 'completed')}>Complete</button>}</td><td>{format(paid, contract.currency)} / {format(Number(contract.contract_value), contract.currency)}<div className="admin-meter"><span style={{ width: `${Math.min(100, paid / Number(contract.contract_value) * 100)}%` }} /></div><small>Outstanding {format(Math.max(0, Number(contract.contract_value) - paid), contract.currency)}</small></td></tr>; })}</tbody></table> : <p className="admin-muted">No contracts recorded yet.</p>}</section>
      <section className="admin-panel"><h2>Record a contract</h2><p className="admin-muted">Milestone values must add up to the contract value. The last stage is marked final.</p><form className="admin-form" onSubmit={create}><label>Won lead (optional)<select value={selectedLead} onChange={(event) => { setSelectedLead(event.target.value); const lead = leads.find((item) => item.id === event.target.value); if (lead) setClientName(lead.company_name || lead.full_name); }}><option value="">Not linked to a lead</option>{leads.filter((item) => item.status === 'won').map((item) => <option key={item.id} value={item.id}>{item.company_name || item.full_name} · {item.reference} · {item.email}</option>)}</select></label><label>Client<input name="client" value={clientName} onChange={(event) => setClientName(event.target.value)} required /></label><label>Client email<input name="client_email" type="email" defaultValue={leads.find((item) => item.id === selectedLead)?.email ?? ''} key={selectedLead} placeholder="Filled from linked lead; editable" /></label><label>Contract title<input name="title" required /></label><label>Contract currency<select name="currency" defaultValue="USD" required><option value="USD">USD · US Dollar</option><option value="NGN">NGN · Nigerian Naira</option></select></label><label>Contract value<input name="value" type="number" min="0.01" step="0.01" required /></label><label>Signed date<input name="signed" type="date" /></label><label>Status<select name="status"><option value="draft">Draft</option><option value="active">Active</option></select></label>{milestoneRows.map((index, rowIndex) => <div className="admin-span admin-card" key={index}><b>Milestone {rowIndex + 1}{rowIndex === milestoneRows.length - 1 ? ' · final' : ''}</b><div className="admin-form" style={{ marginTop: 10 }}><label>Name<input name={`m${index}name`} placeholder={rowIndex === 0 ? 'Discovery / start' : 'Delivery milestone'} /></label><label>Amount<input name={`m${index}amount`} type="number" step="0.01" min="0" /></label><label>Due date<input name={`m${index}due`} type="date" /></label></div>{milestoneRows.length > 1 && <button className="admin-button-secondary" type="button" onClick={() => setMilestoneRows(milestoneRows.filter((row) => row !== index))}>Remove milestone</button>}</div>)}<div className="admin-span"><button className="admin-button-secondary" type="button" disabled={milestoneRows.length >= 12} onClick={() => { setMilestoneRows([...milestoneRows, nextMilestoneRow]); setNextMilestoneRow(nextMilestoneRow + 1); }}>Add payment milestone</button></div><label className="admin-span">Contract notes<textarea name="notes" /></label><div className="admin-span"><button className="admin-button" disabled={busy}>{busy ? 'Saving…' : 'Save contract'}</button></div></form></section>
    </div>
    <section className="admin-panel"><h2>Milestone schedule</h2>{rows.some((contract) => contract.contract_milestones?.length) ? <table className="admin-table"><thead><tr><th>Client</th><th>Milestone</th><th>Amount</th><th>Due</th><th>Status</th><th>Invoice / payment</th></tr></thead><tbody>{rows.flatMap((contract) => (contract.contract_milestones ?? []).map((item) => { const invoice = (contract.contract_invoices ?? []).find((entry) => entry.milestone_id === item.id); const canInvoice = item.status !== 'paid' && item.status !== 'cancelled' && contract.status !== 'cancelled' && (Boolean(contract.signed_at) || ['active', 'completed'].includes(contract.status)); return <tr key={item.id}><td>{contract.client_name} · {contract.currency}</td><td>{item.name}{item.is_final && <span className="admin-pill" style={{ marginLeft: 6 }}>Final</span>}</td><td>{format(Number(item.amount), contract.currency)}</td><td>{item.due_at ?? '—'}</td><td><span className="admin-pill">{item.status}</span>{item.paid_at && <small> · paid {item.paid_at}</small>}{invoice && <small style={{ display: 'block' }}>{invoice.invoice_number} · {invoice.status}</small>}</td><td><div className="admin-actions">{canInvoice && <><button className="admin-button-secondary" disabled={invoiceBusy === `${item.id}:download`} onClick={() => void invoiceAction(contract, item, 'download')}>{invoiceBusy === `${item.id}:download` ? 'Preparing PDF…' : 'Download PDF'}</button><button className="admin-button-secondary" disabled={invoiceBusy === `${item.id}:email` || !contract.client_email} title={!contract.client_email ? 'Save a client email on the contract first.' : undefined} onClick={() => void invoiceAction(contract, item, 'email')}>{invoiceBusy === `${item.id}:email` ? 'Sending invoice…' : invoice?.status === 'sent' ? 'Resend invoice' : 'Email invoice'}</button></>}{canRecordPayments && item.status !== 'paid' && item.status !== 'cancelled' && <><button className="admin-button-secondary" onClick={() => void milestone(item.id, 'invoiced')}>Mark invoiced</button><button className="admin-button" onClick={() => void milestone(item.id, 'paid')}>Record payment</button></>}</div></td></tr>; }))}</tbody></table> : <p className="admin-muted">Add milestones to contracts to track due and paid amounts.</p>}</section>
  </>;
}
