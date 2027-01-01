import ContractsManager from './ui';
import { getAdminContext } from '@/lib/admin/server';
export default async function ContractsPage() { const ctx=await getAdminContext(['super_admin','sales_admin','finance_admin']); return ctx?<ContractsManager canRecordPayments={['super_admin','finance_admin'].includes(ctx.role)} />:<p>Not authorised for contracts and revenue.</p>; }
