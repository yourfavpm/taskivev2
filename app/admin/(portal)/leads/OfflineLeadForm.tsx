'use client';

import { useState } from 'react';

type CreatedLead = {
  id: string; reference: string; type: string; status: string; submitted_at: string;
  full_name: string; email: string; company_name: string | null; source_path: string;
  qualification_score: number | null; priority: string;
};

export default function OfflineLeadForm({ onCreated }: { onCreated: (lead: CreatedLead) => void }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      const response = await fetch('/api/admin/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: values.get('full_name'), email: values.get('email'), company_name: values.get('company_name'),
          phone: values.get('phone'), type: values.get('type'), notes: values.get('notes'),
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.lead) {
        setError(body.error || 'Could not add this lead. Please try again.');
        return;
      }
      onCreated(body.lead as CreatedLead);
      setSuccess(`Offline lead added as ${body.lead.reference}.`);
      form.reset();
    } catch {
      setError('Could not reach the admin service. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return <section className="admin-panel">
    <div className="admin-actions" style={{ justifyContent: 'space-between' }}>
      <div><h2>Add an offline lead</h2><p className="admin-muted">Record a client or prospect you met outside the website.</p></div>
      <button type="button" className="admin-button" onClick={() => setOpen((value) => !value)}>{open ? 'Close form' : 'Add lead'}</button>
    </div>
    {success && <p className="admin-message" role="status">{success}</p>}
    {error && <p className="admin-message admin-error" role="alert">{error}</p>}
    {open && <form className="admin-form" onSubmit={submit}>
      <label>Full name<input name="full_name" autoComplete="name" maxLength={160} required /></label>
      <label>Work email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>Company<input name="company_name" autoComplete="organization" maxLength={180} /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={80} /></label>
      <label>Lead type<select name="type" defaultValue="engagement"><option value="engagement">Engagement</option><option value="product_team">Product team</option><option value="contact">General contact</option></select></label>
      <label className="admin-span">Notes<textarea name="notes" maxLength={6000} rows={4} /></label>
      <div className="admin-span"><button className="admin-button" disabled={busy}>{busy ? 'Saving…' : 'Save offline lead'}</button></div>
    </form>}
  </section>;
}
