import { NextResponse } from 'next/server';
import { serviceClient } from '@/lib/admin/server';
export const dynamic='force-dynamic';
export async function GET(){try{const {data}=await serviceClient().from('cms_documents').select('published_data').eq('collection','global_config').eq('slug','site').eq('status','published').maybeSingle();const raw=(data?.published_data??{}) as Record<string,unknown>;return NextResponse.json({config:{primaryNav:raw.primaryNav,primaryCta:raw.primaryCta,serviceGroups:raw.serviceGroups,tagline:raw.tagline}},{headers:{'Cache-Control':'public, s-maxage=60, stale-while-revalidate=300'}})}catch{return NextResponse.json({config:null},{status:200})}}
