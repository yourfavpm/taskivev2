import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminContext } from '@/lib/admin/server';
import { signOut } from '../actions';

export const dynamic = 'force-dynamic';
export default async function AdminPortalLayout({ children }: { children: React.ReactNode }) {
  const ctx = await getAdminContext();
  if (!ctx) redirect('/admin/login');
  const canSales = ['super_admin','sales_admin'].includes(ctx.role);
  const canFinance = ['super_admin','finance_admin'].includes(ctx.role);
  const canContent = ['super_admin','content_admin','editor'].includes(ctx.role);
  return <div className="admin-shell"><aside className="admin-sidebar"><Link href="/admin" className="admin-brand">TASKIVE <span>ADMIN</span></Link><p className="admin-user">{ctx.email}<br /><b>{ctx.role.replace('_', ' ')}</b></p><nav aria-label="Admin"><Link href="/admin">Overview</Link>{canSales&&<Link href="/admin/leads">Leads</Link>}{(canSales||canFinance)&&<Link href="/admin/contracts">Contracts & revenue</Link>}{canFinance&&<Link href="/admin/settings">Billing settings</Link>}{canContent&&<Link href="/admin/content">Content</Link>}{ctx.role === 'super_admin' && <Link href="/admin/users">Access</Link>}</nav><Link href="/" className="admin-marketing-link">← Back to marketing site</Link><form action={signOut}><button className="admin-logout">Sign out</button></form></aside><main className="admin-main">{children}</main></div>;
}
