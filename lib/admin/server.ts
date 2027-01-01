import 'server-only';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type AdminRole = 'super_admin' | 'content_admin' | 'editor' | 'sales_admin' | 'finance_admin' | 'viewer';
export type AdminContext = { userId: string; email: string; role: AdminRole; db: SupabaseClient };

function adminEnv() {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anon || !service) throw new Error('Admin portal Supabase configuration is incomplete.');
  return { url, anon, service };
}

export async function authClient() {
  const { url, anon } = adminEnv();
  const jar = await cookies();
  return createServerClient(url, anon, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (values) => { try { values.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* Server component render: middleware/route owns refresh. */ } },
    },
  });
}

export function serviceClient() {
  const { url, service } = adminEnv();
  return createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function getAdminContext(allowed: AdminRole[] = ['super_admin', 'content_admin', 'editor', 'sales_admin', 'finance_admin', 'viewer']): Promise<AdminContext | null> {
  const auth = await authClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user?.email) return null;
  const db = serviceClient();
  const { data: membership } = await db.from('admin_memberships').select('role').eq('user_id', user.id).maybeSingle();
  if (!membership && process.env.ADMIN_INITIAL_ADMIN_EMAIL?.toLowerCase() === user.email.toLowerCase()) {
    const { count } = await db.from('admin_memberships').select('user_id', { count: 'exact', head: true });
    if (count === 0) {
      await db.from('admin_memberships').insert({ user_id: user.id, email: user.email, role: 'super_admin' });
      await db.from('admin_audit_events').insert({ actor_id: user.id, actor_email: user.email, action: 'bootstrap_admin', entity_type: 'admin_membership', entity_id: user.id });
      return { userId: user.id, email: user.email, role: 'super_admin', db };
    }
  }
  const role = membership?.role as AdminRole | undefined;
  if (!role || !allowed.includes(role)) return null;
  return { userId: user.id, email: user.email, role, db };
}

export async function requireAdmin(allowed: AdminRole[]) {
  const ctx = await getAdminContext(allowed);
  if (!ctx) throw new Error('UNAUTHORISED');
  return ctx;
}

export async function audit(ctx: AdminContext, action: string, entityType: string, entityId?: string, details: Record<string, unknown> = {}) {
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action, entity_type: entityType, entity_id: entityId ?? null, details });
}
