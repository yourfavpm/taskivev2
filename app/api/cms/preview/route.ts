import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { draftMode } from 'next/headers';
import { serviceClient } from '@/lib/admin/server';
export const runtime='nodejs';
export async function GET(req:Request){const url=new URL(req.url);const token=url.searchParams.get('token')??'';const next=url.searchParams.get('next')??'/';if(!/^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(next))return NextResponse.json({error:'Invalid preview path'},{status:400});if(!token)return NextResponse.json({error:'Missing preview token'},{status:401});const hash=createHash('sha256').update(token).digest('hex');const sb=serviceClient();const {data}=await sb.from('admin_preview_tokens').select('token_hash,expires_at').eq('token_hash',hash).maybeSingle();if(!data||new Date(data.expires_at).getTime()<Date.now())return NextResponse.json({error:'Preview link expired'},{status:401});await sb.from('admin_preview_tokens').delete().eq('token_hash',hash);const preview=await draftMode();preview.enable();return NextResponse.redirect(new URL(next,url.origin))}
