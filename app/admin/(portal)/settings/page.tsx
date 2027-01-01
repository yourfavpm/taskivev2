import { redirect } from 'next/navigation';
import { getAdminContext } from '@/lib/admin/server';
import BillingSettings from './ui';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const ctx = await getAdminContext(['super_admin', 'finance_admin']);
  if (!ctx) redirect('/admin');
  return <><header className="admin-heading"><div><h1>Billing settings</h1><p>Set the payment details used on USD and NGN client invoices.</p></div></header><BillingSettings /></>;
}
