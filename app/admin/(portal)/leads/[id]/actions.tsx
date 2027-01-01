'use client';

import Link from 'next/link';
import { useState } from 'react';

type DetailLead = { id: string; status: string; qualification_score: number | null; priority: string; assigned_to: string | null; admin_notes: string; lost_reason: string | null; last_contacted_at: string | null; email: string; reference: string };
type Assignee = { user_id: string; email: string };
const stages = ['new','under_review','qualified','discovery_scheduled','discovery_completed','assessment','proposal_issued','negotiation','won','lost','archived'];

export default function LeadActions({ lead, assignees, hasContract }: { lead: DetailLead; assignees: Assignee[]; hasContract: boolean }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function update(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const response = await fetch('/api/admin/leads', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      id: lead.id, status: form.get('status'), qualification_score: form.get('score') ? Number(form.get('score')) : null,
      priority: form.get('priority'), assigned_to: form.get('assigned_to') || null,
      admin_notes: form.get('notes'), lost_reason: form.get('lost_reason'),
    }) });
    setBusy(false);
    const data = await response.json().catch(() => ({}));
    setMessage(response.ok ? 'Lead details saved.' : data.error ?? 'Could not save lead details.');
  }
  async function recordContact() {
    setBusy(true);
    const response = await fetch('/api/admin/leads', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: lead.id, last_contacted_at: new Date().toISOString() }) });
    setBusy(false);
    setMessage(response.ok ? 'Contact activity recorded.' : 'Could not record contact activity.');
  }
  return <section className="admin-panel lead-actions-panel">
    <div className="overview-section-head"><div><h2>Lead actions</h2><p className="admin-muted">Update qualification and move this enquiry through the pipeline.</p></div></div>
    {message && <p className="admin-message" role="status">{message}</p>}
    <div className="admin-actions lead-primary-actions"><a className="admin-button" href={`mailto:${lead.email}?subject=${encodeURIComponent(`Taskive enquiry ${lead.reference}`)}`}>Email lead</a><button className="admin-button-secondary" type="button" disabled={busy} onClick={() => void recordContact()}>Record contact</button>{lead.status === 'won' && !hasContract && <Link className="admin-button-secondary" href={`/admin/contracts?lead=${lead.id}`}>Create contract</Link>}{hasContract && <Link className="admin-button-secondary" href="/admin/contracts">View contract</Link>}</div>
    <form className="admin-form lead-action-form" onSubmit={update}>
      <label>Pipeline stage<select name="status" defaultValue={lead.status}>{stages.map((stage) => <option key={stage} value={stage}>{stage.replaceAll('_', ' ')}</option>)}</select></label>
      <label>Qualification score<input name="score" type="number" min="0" max="100" defaultValue={lead.qualification_score ?? ''} placeholder="0–100" /></label>
      <label>Priority<select name="priority" defaultValue={lead.priority}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option></select></label>
      <label>Assigned to<select name="assigned_to" defaultValue={lead.assigned_to ?? ''}><option value="">Unassigned</option>{assignees.map((person) => <option key={person.user_id} value={person.user_id}>{person.email}</option>)}</select></label>
      <label className="admin-span">Lost reason<input name="lost_reason" defaultValue={lead.lost_reason ?? ''} placeholder="Add a reason when marking lost" /></label>
      <label className="admin-span">Internal notes<textarea name="notes" defaultValue={lead.admin_notes} /></label>
      <div className="admin-span"><button className="admin-button" disabled={busy}>{busy ? 'Saving…' : 'Save lead'}</button></div>
    </form>
  </section>;
}
