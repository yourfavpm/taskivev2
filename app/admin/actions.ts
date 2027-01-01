'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { authClient, getAdminContext, serviceClient } from '@/lib/admin/server';
import { validateContent } from '@/lib/admin/schema';

const FIRST_ADMIN_EMAIL = 'info@taskive.tech';

export async function createFirstAdmin(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  const confirmation = String(formData.get('password_confirmation') ?? '');
  if (email !== FIRST_ADMIN_EMAIL || process.env.ADMIN_INITIAL_ADMIN_EMAIL?.trim().toLowerCase() !== FIRST_ADMIN_EMAIL) {
    redirect('/admin/setup?error=First+admin+setup+is+not+enabled+for+this+account');
  }
  if (password.length < 12) redirect('/admin/setup?error=Use+a+password+with+at+least+12+characters');
  if (password !== confirmation) redirect('/admin/setup?error=The+passwords+do+not+match');
  const db = serviceClient();
  const { count, error: membershipError } = await db.from('admin_memberships').select('user_id', { count: 'exact', head: true });
  if (membershipError) redirect('/admin/setup?error=Admin+setup+is+not+ready.+Apply+the+admin+portal+migration+first');
  if (count !== 0) redirect('/admin/login?error=First+admin+setup+has+already+been+claimed');
  const siteUrl = process.env.ADMIN_SITE_URL?.trim().replace(/\/$/, '');
  if (!siteUrl || !/^https:\/\//i.test(siteUrl)) redirect('/admin/setup?error=Admin+site+URL+is+not+configured');
  const auth = await authClient();
  const { data, error } = await auth.auth.signUp({
    email: FIRST_ADMIN_EMAIL,
    password,
    options: { emailRedirectTo: `${siteUrl}/admin/auth/callback?next=%2Fadmin` },
  });
  if (error || !data.user) redirect('/admin/setup?error=Could+not+create+the+first+admin+account');
  const { error: insertError } = await db.from('admin_memberships').insert({ user_id: data.user.id, email: FIRST_ADMIN_EMAIL, role: 'super_admin' });
  if (insertError) redirect('/admin/setup?error=Account+created+but+admin+role+could+not+be+saved');
  await db.from('admin_audit_events').insert({ actor_id: data.user.id, actor_email: FIRST_ADMIN_EMAIL, action: 'bootstrap_admin_signup', entity_type: 'admin_membership', entity_id: data.user.id });
  redirect('/admin/setup?sent=1');
}

export async function signIn(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) redirect('/admin/login?error=Enter+your+email+and+password');
  const client = await authClient();
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) redirect('/admin/login?error=Sign-in+failed');
  const ctx = await getAdminContext();
  if (!ctx) {
    await client.auth.signOut();
    redirect('/admin/login?error=This+account+does+not+have+admin+access');
  }
  redirect('/admin');
}

export async function signOut() {
  const client = await authClient();
  await client.auth.signOut();
  redirect('/admin/login');
}

export async function saveDocument(formData: FormData) {
  const id = String(formData.get('id') ?? '');
  const collection = String(formData.get('collection') ?? 'page');
  const slug = String(formData.get('slug') ?? '').trim().toLowerCase();
  const title = String(formData.get('title') ?? '').trim();
  const summary = String(formData.get('summary') ?? '').trim();
  let data: Record<string, unknown>;
  let seo: Record<string, unknown>;
  try { data = JSON.parse(String(formData.get('data') ?? '{}')); seo = JSON.parse(String(formData.get('seo') ?? '{}')); }
  catch { redirect('/admin/content?error=Content+and+SEO+must+be+valid+JSON'); }
  const validationError = validateContent(collection, data!);
  if (validationError) redirect(`/admin/content?error=${encodeURIComponent(validationError)}`);
  if (!slug || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) redirect('/admin/content?error=Enter+a+title+and+valid+slug');
  const ctx = await getAdminContext(['super_admin', 'content_admin', 'editor']);
  if (!ctx) redirect('/admin/login');
  const values = { collection, slug, title, summary, draft_data: data!, draft_seo: seo!, updated_by: ctx.userId };
  let docId = id;
  if (id) {
    const { error } = await ctx.db.from('cms_documents').update(values).eq('id', id);
    if (error) redirect('/admin/content?error=Could+not+save+content');
  } else {
    const { data: row, error } = await ctx.db.from('cms_documents').insert({ ...values, created_by: ctx.userId }).select('id').single();
    if (error || !row) redirect('/admin/content?error=Could+not+create+content');
    docId = row.id;
  }
  await ctx.db.from('cms_revisions').insert({ document_id: docId, actor_id: ctx.userId, action: id ? 'saved' : 'created', status: 'draft', data: data!, seo: seo! });
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: id ? 'save_draft' : 'create_draft', entity_type: 'cms_document', entity_id: docId });
  revalidatePath('/admin/content');
  redirect(`/admin/content?id=${docId}&saved=1`);
}

export async function changePublishState(formData: FormData) {
  const id = String(formData.get('id') ?? '');
  const action = String(formData.get('action') ?? '');
  const ctx = await getAdminContext(['super_admin', 'content_admin']);
  if (!ctx || !id) redirect('/admin/login');
  const { data: doc } = await ctx.db.from('cms_documents').select('*').eq('id', id).single();
  if (!doc) redirect('/admin/content?error=Content+not+found');
  const validationError = validateContent(doc.collection, doc.draft_data);
  if (action !== 'unpublish' && validationError) redirect(`/admin/content?id=${id}&error=${encodeURIComponent(validationError)}`);
  let update: Record<string, unknown>;
  let revisionAction: string;
  if (action === 'publish') {
    update = { status: 'published', published_data: doc.draft_data, published_seo: doc.draft_seo, published_at: new Date().toISOString(), scheduled_at: null, updated_by: ctx.userId };
    revisionAction = 'published';
  } else if (action === 'unpublish') {
    update = { status: 'unpublished', scheduled_at: null, updated_by: ctx.userId };
    revisionAction = 'unpublished';
  } else if (action === 'schedule') {
    const scheduledAt = String(formData.get('scheduled_at') ?? '');
    const parsed = new Date(scheduledAt);
    if (!scheduledAt || Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now()) redirect('/admin/content?error=Choose+a+future+publication+time');
    update = { status: 'scheduled', published_data: doc.draft_data, published_seo: doc.draft_seo, scheduled_at: parsed.toISOString(), updated_by: ctx.userId };
    revisionAction = 'scheduled';
  } else {
    redirect('/admin/content?error=Unknown+publishing+action');
  }
  await ctx.db.from('cms_documents').update(update).eq('id', id);
  await ctx.db.from('cms_revisions').insert({ document_id: id, actor_id: ctx.userId, action: revisionAction!, status: update.status, data: doc.draft_data, seo: doc.draft_seo });
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: revisionAction!, entity_type: 'cms_document', entity_id: id });
  revalidatePath('/', 'layout');
  revalidatePath('/admin/content');
  redirect('/admin/content?saved=1');
}

export async function bootstrapContent() {
  const ctx = await getAdminContext(['super_admin', 'content_admin']);
  if (!ctx) redirect('/admin/login');
  const { data } = await serviceClient().from('cms_documents').select('id,collection,slug');
  const existing = new Set((data ?? []).map((r) => `${r.collection}:${r.slug}`));
  const records = await import('@/lib/admin/seed');
  const missing = records.seedContent().filter((r) => !existing.has(`${r.collection}:${r.slug}`));
  if (missing.length) await ctx.db.from('cms_documents').insert(missing.map((row) => ({ ...row, created_by: ctx.userId, updated_by: ctx.userId })));
  await ctx.db.from('admin_audit_events').insert({ actor_id: ctx.userId, actor_email: ctx.email, action: 'import_current_content', entity_type: 'cms_document', details: { added: missing.length } });
  revalidatePath('/admin/content');
  redirect('/admin/content?imported=1');
}
