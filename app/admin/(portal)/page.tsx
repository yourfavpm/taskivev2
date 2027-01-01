import Link from 'next/link';
import { getAdminContext } from '@/lib/admin/server';
import { isBookedContract } from '@/lib/admin/revenue';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const leadStages = ['new', 'under_review', 'qualified', 'discovery_scheduled', 'discovery_completed', 'assessment', 'proposal_issued', 'negotiation', 'won', 'lost', 'archived'];
type LeadRow = { id: string; reference: string; type: string; status: string; submitted_at: string; qualification_score: number | null; priority: string; crm_status: string };
type MilestoneRow = { id: string; name: string; amount: number | string; status: string; due_at: string | null; paid_at: string | null; is_final: boolean };
type ContractRow = { id: string; client_name: string; title: string; currency: string; contract_value: number | string; status: string; signed_at: string | null; contract_milestones: MilestoneRow[] };

function money(value: number, currency: string) {
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 0 }).format(value); }
  catch { return `${currency} ${Math.round(value).toLocaleString()}`; }
}

function BarTrend({ values, labels, label }: { values: number[]; labels: string[]; label: string }) {
  const max = Math.max(1, ...values);
  return <div className="overview-bars" role="img" aria-label={label}>
    {values.map((value, index) => <div className="overview-bar-item" key={index} title={`${monthNames[index]}: ${value}`}>
      <div className="overview-bar-track"><span style={{ height: `${value ? Math.max(5, (value / max) * 100) : 2}%` }} /></div>
      <small>{labels[index]}</small>
      <b>{value}</b>
    </div>)}
  </div>;
}

function RevenueChart({ booked, received, currency, labels }: { booked: number[]; received: number[]; currency: string; labels: string[] }) {
  const max = Math.max(1, ...booked, ...received);
  const x = (i: number) => 28 + i * (664 / 11);
  const y = (value: number) => 170 - (value / max) * 144;
  const path = (values: number[]) => values.map((value, i) => `${i ? 'L' : 'M'} ${x(i)} ${y(value)}`).join(' ');
  const hasData = booked.some(Boolean) || received.some(Boolean);
  return <div className="overview-line-wrap">
    <svg className="overview-line-chart" viewBox="0 0 720 210" role="img" aria-label={`${currency} monthly signed contract value and received payments`}>
      {[0, 1, 2, 3].map((line) => <g key={line}><line x1="28" x2="692" y1={26 + line * 48} y2={26 + line * 48} className="overview-gridline" /><text x="3" y={30 + line * 48} className="overview-axis-label">{line === 0 ? '100%' : line === 1 ? '67%' : line === 2 ? '33%' : '0%'}</text></g>)}
      {hasData && <><path d={path(booked)} className="overview-booked-line" /><path d={path(received)} className="overview-received-line" />
        {booked.map((value, i) => <circle key={`b${i}`} cx={x(i)} cy={y(value)} r="3" className="overview-booked-dot" />)}
        {received.map((value, i) => <circle key={`r${i}`} cx={x(i)} cy={y(value)} r="3" className="overview-received-dot" />)}</>}
      {labels.map((month, i) => <text key={`${month}-${i}`} x={x(i)} y="198" textAnchor="middle" className="overview-axis-label">{month}</text>)}
    </svg>
    {!hasData && <span className="overview-chart-empty">No signed contracts or recorded payments in this 12-month period.</span>}
    <div className="overview-legend"><span><i className="legend-booked" />Signed contract value</span><span><i className="legend-received" />Payments received</span></div>
  </div>;
}

export default async function AdminHome() {
  const ctx = await getAdminContext();
  if (!ctx) return null;
  const canSales = ['super_admin', 'sales_admin'].includes(ctx.role);
  const canFinance = ['super_admin', 'finance_admin'].includes(ctx.role);
  const canContent = ['super_admin', 'content_admin', 'editor'].includes(ctx.role);
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth() - 11, 1);
  const startIso = periodStart.toISOString();
  const periodLabels = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(periodStart.getFullYear(), periodStart.getMonth() + i, 1);
    return `${monthNames[date.getMonth()]} '${String(date.getFullYear()).slice(-2)}`;
  });
  const today = now.toISOString().slice(0, 10);
  const thirtyDays = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 30).toISOString().slice(0, 10);

  const [leadResult, contractResult, contentResult, activityResult] = await Promise.all([
    canSales ? ctx.db.from('enquiries').select('id,reference,type,status,submitted_at,qualification_score,priority,crm_status').order('submitted_at', { ascending: false }).limit(5000) : Promise.resolve({ data: [] }),
    canFinance ? ctx.db.from('contracts').select('id,client_name,title,currency,contract_value,status,signed_at,contract_milestones(id,name,amount,status,due_at,paid_at,is_final)').order('created_at', { ascending: false }).limit(1000) : Promise.resolve({ data: [] }),
    canContent ? ctx.db.from('cms_documents').select('id,status') : Promise.resolve({ data: [] }),
    ctx.db.from('admin_audit_events').select('action,entity_type,created_at,actor_email').order('created_at', { ascending: false }).limit(8),
  ]);

  const leads = (leadResult.data ?? []) as LeadRow[];
  const contracts = (contractResult.data ?? []) as ContractRow[];
  const activity = activityResult.data ?? [];
  const docs = contentResult.data ?? [];
  const leadsByMonth = Array(12).fill(0) as number[];
  const stages = Object.fromEntries(leadStages.map((stage) => [stage, 0])) as Record<string, number>;
  const types: Record<string, number> = {};
  for (const lead of leads) {
    const date = new Date(lead.submitted_at);
    const monthIndex = (date.getFullYear() - periodStart.getFullYear()) * 12 + date.getMonth() - periodStart.getMonth();
    if (monthIndex >= 0 && monthIndex < 12) leadsByMonth[monthIndex] += 1;
    if (lead.status in stages) stages[lead.status] += 1;
    types[lead.type] = (types[lead.type] ?? 0) + 1;
  }
  const openCount = leads.filter((lead) => !['won', 'lost', 'archived', 'spam', 'closed'].includes(lead.status)).length;
  const qualifiedCount = leads.filter((lead) => ['qualified', 'discovery_scheduled', 'discovery_completed', 'assessment', 'proposal_issued', 'negotiation'].includes(lead.status)).length;
  const wonCount = leads.filter((lead) => lead.status === 'won').length;
  const recentLeadCount = leads.filter((lead) => lead.submitted_at >= startIso && new Date(lead.submitted_at) <= now).length;
  const avgScoreRows = leads.filter((lead) => lead.qualification_score !== null);
  const avgScore = avgScoreRows.length ? Math.round(avgScoreRows.reduce((sum, lead) => sum + Number(lead.qualification_score), 0) / avgScoreRows.length) : null;
  const maxStage = Math.max(1, ...Object.values(stages));
  const contentDrafts = docs.filter((doc) => doc.status === 'draft').length;
  const contentPublished = docs.filter((doc) => doc.status === 'published').length;

  const revenue = new Map<string, { booked: number; received: number; outstanding: number; overdue: number; invoiced: number; bookedMonthly: number[]; receivedMonthly: number[] }>();
  const dueItems: { client: string; currency: string; name: string; amount: number; due: string; status: string }[] = [];
  for (const contract of contracts) {
    const stats = revenue.get(contract.currency) ?? { booked: 0, received: 0, outstanding: 0, overdue: 0, invoiced: 0, bookedMonthly: Array(12).fill(0), receivedMonthly: Array(12).fill(0) };
    const milestones = contract.contract_milestones ?? [];
    const paidTotal = milestones.filter((m) => m.status === 'paid').reduce((sum, m) => sum + Number(m.amount), 0);
    if (isBookedContract(contract.status, contract.signed_at)) {
      stats.booked += Number(contract.contract_value);
      stats.outstanding += Math.max(0, Number(contract.contract_value) - paidTotal);
      const signed = new Date(`${contract.signed_at}T00:00:00`);
      const signedIndex = (signed.getFullYear() - periodStart.getFullYear()) * 12 + signed.getMonth() - periodStart.getMonth();
      if (signedIndex >= 0 && signedIndex < 12) stats.bookedMonthly[signedIndex] += Number(contract.contract_value);
    }
    for (const milestone of milestones) {
      const amount = Number(milestone.amount);
      if (milestone.status === 'paid') {
        stats.received += amount;
        if (milestone.paid_at) {
          const paid = new Date(`${milestone.paid_at}T00:00:00`);
          const paidIndex = (paid.getFullYear() - periodStart.getFullYear()) * 12 + paid.getMonth() - periodStart.getMonth();
          if (paidIndex >= 0 && paidIndex < 12) stats.receivedMonthly[paidIndex] += amount;
        }
      }
      if (milestone.status === 'invoiced') stats.invoiced += amount;
      if (milestone.status !== 'paid' && milestone.status !== 'cancelled' && milestone.due_at && milestone.due_at < today) {
        stats.overdue += amount;
        dueItems.push({ client: contract.client_name, currency: contract.currency, name: milestone.name, amount, due: milestone.due_at, status: 'overdue' });
      } else if (milestone.status !== 'paid' && milestone.status !== 'cancelled' && milestone.due_at && milestone.due_at <= thirtyDays) {
        dueItems.push({ client: contract.client_name, currency: contract.currency, name: milestone.name, amount, due: milestone.due_at, status: milestone.status });
      }
    }
    revenue.set(contract.currency, stats);
  }
  const revenueRows = [...revenue.entries()].sort(([a], [b]) => a.localeCompare(b));
  dueItems.sort((a, b) => a.due.localeCompare(b.due));
  const milestoneCount = contracts.reduce((sum, contract) => sum + (contract.contract_milestones?.length ?? 0), 0);
  const allReceived = revenueRows.reduce((sum, [, data]) => sum + data.received, 0);
  const allBooked = revenueRows.reduce((sum, [, data]) => sum + data.booked, 0);

  return <>
    <header className="admin-heading"><div><span className="admin-stat-label">Business pulse · rolling 12 months</span><h1>Admin overview</h1><p>A clear view of leads, sales pipeline, signed work and cash recorded so far.</p></div><span className="admin-pill">Updated {now.toLocaleDateString()}</span></header>

    <section className="admin-grid overview-kpis" aria-label="Business summary">
      {canSales && <><article className="admin-card"><span className="admin-stat-label">New leads · 12 months</span><strong className="admin-stat">{recentLeadCount}</strong><p className="admin-muted">{openCount} currently open in the pipeline</p></article><article className="admin-card"><span className="admin-stat-label">Qualified pipeline</span><strong className="admin-stat">{qualifiedCount}</strong><p className="admin-muted">{wonCount} won · {leads.filter((lead) => lead.status === 'lost').length} lost, all time</p></article><article className="admin-card"><span className="admin-stat-label">Average qualification</span><strong className="admin-stat">{avgScore === null ? '—' : `${avgScore}/100`}</strong><p className="admin-muted">Across scored leads</p></article></>}
      {canFinance && <><article className="admin-card"><span className="admin-stat-label">Signed contract value · all time</span><strong className="admin-stat">{revenueRows.length === 1 ? money(allBooked, revenueRows[0][0]) : revenueRows.length > 1 ? `${revenueRows.length} currencies` : money(0, 'USD')}</strong><p className="admin-muted">{revenueRows.length > 1 ? 'See separate currency totals below' : 'Active and completed signed work'}</p></article><article className="admin-card"><span className="admin-stat-label">Payments recorded · all time</span><strong className="admin-stat">{revenueRows.length === 1 ? money(allReceived, revenueRows[0][0]) : revenueRows.length > 1 ? `${revenueRows.length} currencies` : money(0, 'USD')}</strong><p className="admin-muted">{milestoneCount} milestones across {contracts.length} contracts</p></article><article className="admin-card"><span className="admin-stat-label">Overdue milestones</span><strong className="admin-stat">{dueItems.filter((item) => item.status === 'overdue').length}</strong><p className="admin-muted">{revenueRows.map(([currency, data]) => money(data.overdue, currency)).join(' · ') || 'No overdue amounts recorded'}</p></article></>}
      {canContent && <article className="admin-card"><span className="admin-stat-label">Content library</span><strong className="admin-stat">{docs.length}</strong><p className="admin-muted">{contentDrafts} drafts · {contentPublished} published</p></article>}
    </section>

    <div className="overview-layout">
      {canSales && <section className="admin-panel overview-panel"><div className="overview-section-head"><div><h2>Lead activity</h2><p className="admin-muted">New enquiries received in each of the last 12 months.</p></div><Link href="/admin/leads">Open leads →</Link></div><BarTrend values={leadsByMonth} labels={periodLabels} label="Monthly lead volume for the last 12 months" /><div className="overview-footnote"><span>{Object.entries(types).map(([type, count]) => `${type.replaceAll('_', ' ')} ${count}`).join(' · ') || 'No leads recorded in this period'}</span><span>{recentLeadCount} enquiries in the chart period</span></div></section>}

      {canSales && <section className="admin-panel overview-panel"><div className="overview-section-head"><div><h2>Pipeline by stage</h2><p className="admin-muted">Where leads currently stand, including wins and losses.</p></div></div><div className="overview-pipeline">{leadStages.filter((stage) => stages[stage] > 0).map((stage) => <div className="overview-stage" key={stage}><span>{stage.replaceAll('_', ' ')}</span><div className="overview-stage-track"><i style={{ width: `${(stages[stage] / maxStage) * 100}%` }} /></div><b>{stages[stage]}</b></div>)}{leads.length === 0 && <p className="admin-muted">No leads yet. New site enquiries will show here.</p>}</div></section>}

      {canFinance && <section className="admin-panel overview-panel overview-wide"><div className="overview-section-head"><div><h2>Revenue and payments</h2><p className="admin-muted">Signed value and recorded cash, kept separate by currency. Chart covers the last 12 months.</p></div><Link href="/admin/contracts">View contracts & revenue →</Link></div>{revenueRows.length ? <div className="overview-revenue-grid">{revenueRows.map(([currency, data]) => <article className="overview-revenue-card" key={currency}><div className="overview-revenue-summary"><span className="admin-pill">{currency}</span><div><small>Booked signed value</small><strong>{money(data.booked, currency)}</strong></div><div><small>Received to date</small><strong>{money(data.received, currency)}</strong></div><div><small>Outstanding</small><strong>{money(data.outstanding, currency)}</strong></div><div><small>Invoiced, unpaid</small><strong>{money(data.invoiced, currency)}</strong></div></div><RevenueChart booked={data.bookedMonthly} received={data.receivedMonthly} currency={currency} labels={periodLabels} /></article>)}</div> : <p className="admin-muted">No contract records yet. Add a signed contract to start the revenue timeline.</p>}</section>}

      {canFinance && <section className="admin-panel overview-panel"><div className="overview-section-head"><div><h2>Payment watch</h2><p className="admin-muted">Overdue and due within 30 days.</p></div><Link href="/admin/contracts">Manage schedule →</Link></div>{dueItems.length ? <div className="overview-watch-list">{dueItems.slice(0, 8).map((item, i) => <div className="overview-watch-row" key={`${item.client}-${item.name}-${i}`}><span className={item.status === 'overdue' ? 'overview-alert-dot' : 'overview-due-dot'} /><div><b>{item.client}</b><small>{item.name} · due {new Date(`${item.due}T00:00:00`).toLocaleDateString()}</small></div><strong>{money(item.amount, item.currency)}</strong><em className={item.status === 'overdue' ? 'is-overdue' : ''}>{item.status === 'overdue' ? 'Overdue' : 'Upcoming'}</em></div>)}</div> : <p className="admin-muted">No overdue or upcoming payment milestones.</p>}</section>}

      <section className="admin-panel overview-panel"><div className="overview-section-head"><div><h2>Recent admin activity</h2><p className="admin-muted">Latest changes made in this workspace.</p></div></div>{activity?.length ? <table className="admin-table"><thead><tr><th>Action</th><th>Area</th><th>By</th><th>When</th></tr></thead><tbody>{activity.map((item, i) => <tr key={`${item.created_at}-${i}`}><td>{item.action.replaceAll('_', ' ')}</td><td>{item.entity_type.replaceAll('_', ' ')}</td><td>{item.actor_email ?? 'Former admin'}</td><td>{new Date(item.created_at).toLocaleString()}</td></tr>)}</tbody></table> : <p className="admin-muted">Admin actions will appear here as changes are made.</p>}</section>
    </div>

    <section className="admin-panel"><div className="overview-section-head"><div><h2>Quick access</h2><p className="admin-muted">Jump straight to the records you need to manage.</p></div></div><div className="admin-grid overview-shortcuts">{canSales && <Link className="admin-card" href="/admin/leads"><h3>Lead management</h3><p className="admin-muted">Qualify, assign and move enquiries through the sales pipeline.</p></Link>}{(canSales || canFinance) && <Link className="admin-card" href="/admin/contracts"><h3>Contracts & revenue</h3><p className="admin-muted">Track signed values, milestone schedules and recorded payments.</p></Link>}{canContent && <Link className="admin-card" href="/admin/content"><h3>Content management</h3><p className="admin-muted">Edit, preview and publish website content.</p></Link>}{ctx.role === 'super_admin' && <Link className="admin-card" href="/admin/users"><h3>Access control</h3><p className="admin-muted">Invite administrators and manage their roles.</p></Link>}</div></section>
  </>;
}
