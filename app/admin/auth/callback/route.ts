import { NextResponse } from 'next/server';
import { authClient, getAdminContext } from '@/lib/admin/server';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const siteUrl = process.env.ADMIN_SITE_URL?.trim().replace(/\/$/, '');
  if (!siteUrl || !/^https:\/\//i.test(siteUrl)) return NextResponse.json({ error: 'Admin site URL is not configured.' }, { status: 503 });
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next');
  const destination = next?.startsWith('/admin') && !next.startsWith('//') ? next : '/admin';
  if (!code) return NextResponse.redirect(new URL('/admin/login?error=Confirmation+link+is+invalid+or+expired', siteUrl));
  const auth = await authClient();
  const { error } = await auth.auth.exchangeCodeForSession(code);
  if (error || !await getAdminContext(['super_admin'])) {
    await auth.auth.signOut();
    return NextResponse.redirect(new URL('/admin/login?error=Account+confirmation+failed+or+admin+access+is+not+active', siteUrl));
  }
  return NextResponse.redirect(new URL(destination, siteUrl));
}
