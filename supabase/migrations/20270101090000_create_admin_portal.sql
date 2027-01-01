-- EPIC 13: Supabase-backed content administration, lead qualification and
-- internal contract / milestone tracking. No payment processor is connected.

create extension if not exists pgcrypto;

create table if not exists public.admin_memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null check (role in ('super_admin','content_admin','editor','sales_admin','finance_admin','viewer')),
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists admin_memberships_role_idx on public.admin_memberships(role);

create or replace function public.admin_has_role(allowed text[])
returns boolean
language sql stable security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.admin_memberships m
    where m.user_id = auth.uid() and m.role = any(allowed)
  );
$$;
revoke all on function public.admin_has_role(text[]) from public, anon;
grant execute on function public.admin_has_role(text[]) to authenticated;

create table if not exists public.cms_documents (
  id uuid primary key default gen_random_uuid(),
  collection text not null check (collection in (
    'page','service','industry','case_study','testimonial','team_member','insight','faq','navigation','global_config','homepage'
  )),
  slug text not null,
  title text not null,
  summary text,
  status text not null default 'draft' check (status in ('draft','published','scheduled','unpublished')),
  draft_data jsonb not null default '{}'::jsonb,
  published_data jsonb,
  draft_seo jsonb not null default '{}'::jsonb,
  published_seo jsonb,
  featured boolean not null default false,
  scheduled_at timestamptz,
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(collection, slug),
  check ((status <> 'scheduled') or scheduled_at is not null)
);
create index if not exists cms_documents_collection_status_idx on public.cms_documents(collection, status, updated_at desc);
create index if not exists cms_documents_public_idx on public.cms_documents(collection, slug) where status = 'published';

create table if not exists public.cms_revisions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.cms_documents(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (action in ('created','saved','published','scheduled','unpublished','restored')),
  status text not null,
  data jsonb not null,
  seo jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists cms_revisions_document_idx on public.cms_revisions(document_id, created_at desc);

create table if not exists public.admin_preview_tokens (
  token_hash text primary key,
  document_id uuid not null references public.cms_documents(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists admin_preview_tokens_expiry_idx on public.admin_preview_tokens(expires_at);

alter table public.enquiries drop constraint if exists enquiries_status_check;
alter table public.enquiries add constraint enquiries_status_check check (status in (
  'new','under_review','qualified','discovery_scheduled','discovery_completed',
  'assessment','proposal_issued','negotiation','won','lost','archived','spam','closed','in_review'
));
alter table public.enquiries add column if not exists qualification_score smallint check (qualification_score between 0 and 100);
alter table public.enquiries add column if not exists priority text not null default 'normal' check (priority in ('low','normal','high'));
alter table public.enquiries add column if not exists assigned_to uuid references auth.users(id) on delete set null;
alter table public.enquiries add column if not exists admin_notes text not null default '';
alter table public.enquiries add column if not exists lost_reason text;
alter table public.enquiries add column if not exists last_contacted_at timestamptz;
create index if not exists enquiries_admin_pipeline_idx on public.enquiries(status, submitted_at desc);
create index if not exists enquiries_assigned_idx on public.enquiries(assigned_to, submitted_at desc);

create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries(id) on delete set null,
  client_name text not null,
  title text not null,
  currency char(3) not null check (currency = upper(currency) and currency ~ '^[A-Z]{3}$'),
  contract_value numeric(14,2) not null check (contract_value >= 0),
  status text not null default 'draft' check (status in ('draft','active','completed','cancelled')),
  signed_at date,
  starts_at date,
  ends_at date,
  notes text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at >= starts_at)
);
create index if not exists contracts_signed_idx on public.contracts(signed_at desc);
create index if not exists contracts_status_idx on public.contracts(status, currency);

create table if not exists public.contract_milestones (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid not null references public.contracts(id) on delete cascade,
  sequence integer not null check (sequence > 0),
  name text not null,
  description text not null default '',
  amount numeric(14,2) not null check (amount > 0),
  due_at date,
  status text not null default 'planned' check (status in ('planned','invoiced','paid','overdue','cancelled')),
  invoiced_at date,
  paid_at date,
  payment_reference text,
  notes text not null default '',
  is_final boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(contract_id, sequence),
  check ((status <> 'paid') or paid_at is not null),
  check ((status <> 'invoiced') or invoiced_at is not null)
);
create index if not exists contract_milestones_due_idx on public.contract_milestones(due_at, status);
create index if not exists contract_milestones_paid_idx on public.contract_milestones(paid_at) where status = 'paid';

create table if not exists public.admin_audit_events (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_events_created_idx on public.admin_audit_events(created_at desc);
create index if not exists admin_audit_events_entity_idx on public.admin_audit_events(entity_type, entity_id, created_at desc);

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;
drop trigger if exists admin_memberships_touch on public.admin_memberships;
create trigger admin_memberships_touch before update on public.admin_memberships for each row execute function public.touch_updated_at();
drop trigger if exists cms_documents_touch on public.cms_documents;
create trigger cms_documents_touch before update on public.cms_documents for each row execute function public.touch_updated_at();
drop trigger if exists contracts_touch on public.contracts;
create trigger contracts_touch before update on public.contracts for each row execute function public.touch_updated_at();
drop trigger if exists contract_milestones_touch on public.contract_milestones;
create trigger contract_milestones_touch before update on public.contract_milestones for each row execute function public.touch_updated_at();

alter table public.admin_memberships enable row level security;
alter table public.cms_documents enable row level security;
alter table public.cms_revisions enable row level security;
alter table public.admin_preview_tokens enable row level security;
alter table public.contracts enable row level security;
alter table public.contract_milestones enable row level security;
alter table public.admin_audit_events enable row level security;
alter table public.enquiries enable row level security;

revoke all on public.admin_memberships, public.cms_documents, public.cms_revisions,
  public.admin_preview_tokens, public.contracts, public.contract_milestones,
  public.admin_audit_events, public.enquiries from anon, authenticated;

comment on table public.cms_documents is 'CMS records. Mutations run only through role-checked server APIs.';
comment on table public.contracts is 'Internal contract value tracking; no payment processing.';
comment on table public.contract_milestones is 'Manual invoice/payment milestone ledger; no bank or processor integration.';
