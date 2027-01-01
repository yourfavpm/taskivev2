'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import OfflineLeadForm from './OfflineLeadForm';

type Lead = { id: string; reference: string; type: string; status: string; submitted_at: string; full_name: string; email: string; company_name: string | null; source_path: string | null; qualification_score: number | null; priority: string };
const stages = ['new','under_review','qualified','discovery_scheduled','discovery_completed','assessment','proposal_issued','negotiation','won','lost','archived'];

export default function LeadsManager() {
  const [rows, setRows] = useState<Lead[]>([]);
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState('all');
  const [loadError, setLoadError] = useState('');
  useEffect(() => {
    let active = true;
    fetch('/api/admin/leads', { cache: 'no-store' }).then(async (response) => {
      if (!response.ok) throw new Error('Could not load enquiries. Refresh the page or check your admin access.');
      const body = await response.json();
      if (active) setRows(body.leads ?? []);
    }).catch((error: unknown) => { if (active) setLoadError(error instanceof Error ? error.message : 'Could not load enquiries.'); });
    return () => { active = false; };
  }, []);
  const visible = useMemo(() => rows.filter((lead) => (stage === 'all' || lead.status === stage)
    && `${lead.reference} ${lead.full_name} ${lead.email} ${lead.company_name ?? ''} ${lead.source_path ?? ''}`.toLowerCase().includes(query.toLowerCase())), [rows, stage, query]);

  return <>
    <header className="admin-heading"><div><h1>Leads & enquiries</h1><p>Open a record to review the full submission and take the next action.</p></div><span className="admin-pill">{rows.length} records</span></header>
    {loadError && <p className="admin-message admin-error" role="alert">{loadError}</p>}
    <OfflineLeadForm onCreated={(lead) => setRows((current) => [lead, ...current])} />
    <section className="admin-panel"><div className="admin-actions lead-list-controls">
      <input aria-label="Search enquiries" placeholder="Search name, company, reference or page" value={query} onChange={(event) => setQuery(event.target.value)} />
      <select aria-label="Filter by stage" value={stage} onChange={(event) => setStage(event.target.value)}><option value="all">All stages</option>{stages.map((value) => <option key={value} value={value}>{value.replaceAll('_', ' ')}</option>)}</select>
    </div>
      {visible.length ? <table className="admin-table lead-table"><thead><tr><th>Lead</th><th>Enquiry type</th><th>Stage</th><th>Priority / score</th><th>Submitted from</th><th>Received</th></tr></thead><tbody>{visible.map((lead) => <tr key={lead.id}>
        <td><Link className="lead-record-link" href={`/admin/leads/${lead.id}`}><b>{lead.full_name}</b><span>{lead.company_name || lead.email}</span><small>{lead.reference}</small></Link></td>
        <td>{lead.type.replaceAll('_', ' ')}</td><td><span className="admin-pill">{lead.status.replaceAll('_', ' ')}</span></td>
        <td>{lead.priority}<small className="lead-subline">Score: {lead.qualification_score ?? 'not scored'}</small></td>
        <td><code>{lead.source_path || 'Not recorded'}</code></td><td>{new Date(lead.submitted_at).toLocaleDateString()}</td>
      </tr>)}</tbody></table> : <p className="admin-muted">{rows.length ? 'No enquiries match these filters.' : 'No enquiries have been received yet.'}</p>}
    </section>
  </>;
}
