import Link from 'next/link';
import { signIn } from '../actions';

export const metadata = { title: 'Admin sign in | Taskive' };
export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <main className="admin-auth"><section className="admin-auth-card"><Link href="/" className="admin-brand">TASKIVE</Link><h1>Admin sign in</h1><p>Use your Taskive admin account.</p>{error && <div role="alert" className="admin-message admin-error">{error}</div>}<form action={signIn}><label>Email<input type="email" name="email" autoComplete="username" required /></label><label>Password<input type="password" name="password" autoComplete="current-password" required /></label><button className="admin-button">Sign in</button></form><p className="admin-auth-foot"><Link href="/admin/setup">Create the first admin account</Link></p><p className="admin-auth-foot"><Link href="/">← Back to marketing site</Link></p></section></main>;
}
