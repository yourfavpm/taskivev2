import LeadsManager from './ui';
import { getAdminContext } from '@/lib/admin/server';
export default async function LeadsPage() { const ctx=await getAdminContext(['super_admin','sales_admin']); return ctx?<LeadsManager />:<p>Not authorised for lead management.</p>; }
