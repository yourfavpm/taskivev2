import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getAdminContext } from '@/lib/admin/server';
import LeadActions from './actions';

export const dynamic = 'force-dynamic';
const excludedFields = new Set(['companyWebsiteUrl']);
function label(key: string) { return key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replaceAll('_', ' ').replace(/^./, (character) => character.toUpperCase()); }
function display(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value, null, 2);
  return String(value);
}

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await getAdminContext(['super_admin', 'sales_admin']);
  if (!ctx) redirect('/admin/login');
  const { id } = await params;
  const { data: lead, error } = await ctx.db.from('enquiries').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error('Could not load the enquiry details.');
  if (!lead) notFound();
  const [{ data: contract }, { data: assignees }] = await Promise.all([
    ctx.db.from('contracts').select('id,contract_value,currency,status').eq('enquiry_id', id).maybeSingle(),
    ctx.db.from('admin_memberships').select('user_id,email').in('role', ['super_admin', 'sales_admin']).order('email'),
  ]);
  const payload = (lead.payload ?? {}) as Record<string, unknown>;
  const fields = Object.entries(payload).filter(([key]) => !excludedFields.has(key));
  return <>
    <div className="lead-back-row"><Link href="/admin/leads">← All leads</Link><span className="admin-pill">{lead.reference}</span></div>
    <header className="admin-heading lead-detail-heading"><div><span className="admin-stat-label">{lead.type.replaceAll('_', ' ')} enquiry</span><h1>{lead.full_name}</h1><p>{lead.company_name || 'No company provided'} · submitted {new Date(lead.submitted_at).toLocaleString()}</p></div><span className="admin-pill">{lead.status.replaceAll('_', ' ')}</span></header>
    <div className="lead-detail-grid">
      <div className="lead-detail-main">
        <section className="admin-panel"><div className="overview-section-head"><div><h2>Contact & submission</h2><p className="admin-muted">Submitted from <code>{lead.source_path || 'Page not recorded'}</code></p></div></div>
          <dl className="lead-contact-grid"><div><dt>Email</dt><dd><a href={`mailto:${lead.email}`}>{lead.email}</a></dd></div><div><dt>Company</dt><dd>{lead.company_name || 'Not provided'}</dd></div><div><dt>Enquiry type</dt><dd>{lead.type.replaceAll('_', ' ')}</dd></div><div><dt>Received</dt><dd>{new Date(lead.submitted_at).toLocaleString()}</dd></div><div><dt>Last contact</dt><dd>{lead.last_contacted_at ? new Date(lead.last_contacted_at).toLocaleString() : 'Not contacted yet'}</dd></div><div><dt>CRM sync</dt><dd>{lead.crm_status || 'Not recorded'}</dd></div></dl>
        </section>
        <section className="admin-panel"><div className="overview-section-head"><div><h2>Enquiry details</h2><p className="admin-muted">Everything the visitor submitted on the form.</p></div></div>
          {fields.length ? <dl className="lead-payload-grid">{fields.map(([key, value]) => <div className={typeof value === 'object' && value !== null ? 'lead-payload-wide' : ''} key={key}><dt>{label(key)}</dt><dd className={typeof value === 'object' && value !== null ? 'lead-payload-object' : ''}>{display(value)}</dd></div>)}</dl> : <p className="admin-muted">This enquiry has no additional form details.</p>}
        </section>
      </div>
      <aside className="lead-detail-side"><LeadActions lead={{ id: lead.id, status: lead.status, qualification_score: lead.qualification_score, priority: lead.priority, assigned_to: lead.assigned_to, admin_notes: lead.admin_notes, lost_reason: lead.lost_reason, last_contacted_at: lead.last_contacted_at, email: lead.email, reference: lead.reference }} assignees={assignees ?? []} hasContract={Boolean(contract)} />
        {contract && <section className="admin-panel"><h2>Linked contract</h2><p className="admin-stat">{new Intl.NumberFormat(undefined, { style: 'currency', currency: contract.currency, maximumFractionDigits: 0 }).format(Number(contract.contract_value))}</p><p className="admin-muted">{contract.status.replaceAll('_', ' ')}</p><Link className="admin-button-secondary" href="/admin/contracts">Open contracts</Link></section>}
      </aside>
    </div>
  </>;
}
