import Link from 'next/link';
import { serviceClient } from '@/lib/admin/server';
import { createFirstAdmin } from '../actions';

export const metadata = { title: 'Create first admin | Taskive' };

export default async function AdminSetup({ searchParams }: { searchParams: Promise<{ error?: string; sent?: string }> }) {
  const { error, sent } = await searchParams;
  const configured = process.env.ADMIN_INITIAL_ADMIN_EMAIL?.trim().toLowerCase() === 'info@taskive.tech'
    && Boolean(process.env.ADMIN_SITE_URL?.trim().startsWith('https://'));
  let state: 'ready' | 'configuration' | 'migration' | 'claimed' = configured ? 'ready' : 'configuration';
  if (configured) {
    try {
      const { count, error: dbError } = await serviceClient().from('admin_memberships').select('user_id', { count: 'exact', head: true });
      if (dbError) state = 'migration';
      else if (count !== 0) state = 'claimed';
    } catch { state = 'migration'; }
  }

  return <main className="admin-auth"><section className="admin-auth-card">
    <Link href="/" className="admin-brand">TASKIVE</Link>
    <h1>Create the first admin account</h1>
    <p>This one-time setup is restricted to <strong>info@taskive.tech</strong>. It assigns the super admin role only while the admin list is empty.</p>
    {sent ? <div role="status" className="admin-message">Account created with the super admin role. Check info@taskive.tech for the confirmation link, then sign in.</div> : state === 'ready' ? <>
      {error && <div role="alert" className="admin-message admin-error">{error}</div>}
      <form action={createFirstAdmin}>
        <input type="hidden" name="email" value="info@taskive.tech" />
        <label>Password<input type="password" name="password" autoComplete="new-password" minLength={12} required /></label>
        <label>Confirm password<input type="password" name="password_confirmation" autoComplete="new-password" minLength={12} required /></label>
        <button className="admin-button">Create super admin account</button>
      </form>
    </> : <div role="status" className="admin-message">{state === 'configuration'
      ? 'One-time setup is not configured on this server. Set ADMIN_INITIAL_ADMIN_EMAIL to info@taskive.tech and ADMIN_SITE_URL to the deployed https://taskive.tech origin. Values in .env.example are examples and do not configure the running server.'
      : state === 'migration'
        ? 'The admin membership table is unavailable. Check the Supabase server credentials and apply the admin portal migration.'
        : 'First admin setup is already claimed because an admin membership remains in Supabase. Deleting an Auth user should cascade-delete its membership; if it did not, inspect admin_memberships before removing a stale row.'}</div>}
    <p className="admin-auth-foot"><Link href="/admin/login">Go to admin sign in</Link></p>
    <p className="admin-auth-foot"><Link href="/">← Back to marketing site</Link></p>
  </section></main>;
}
