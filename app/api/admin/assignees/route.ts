import { NextResponse } from 'next/server';
import { getAdminContext } from '@/lib/admin/server';
export async function GET(){const ctx=await getAdminContext(['super_admin','sales_admin']);if(!ctx)return NextResponse.json({error:'Not authorised'},{status:401});const {data,error}=await ctx.db.from('admin_memberships').select('user_id,email,role').in('role',['super_admin','sales_admin']);if(error)return NextResponse.json({error:'Could not load sales users'},{status:503});return NextResponse.json({assignees:data??[]})}
