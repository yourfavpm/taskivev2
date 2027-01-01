-- TASK-074. One table for every enquiry the site takes.
--
-- Before this, engagement and product-team leads lived in two tables with
-- different column names and neither carried a reference anyone could quote
-- back to a client. This unifies them, gives every enquiry a human-readable
-- reference, records its type and timestamp, and carries the outbox columns
-- TASK-078 needs so a CRM can be attached later without another migration.

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id                uuid primary key default gen_random_uuid(),

  -- Quoted to the client in the confirmation email and used by the team to
  -- find the record. Generated in the application, unique here.
  reference         text        not null unique,

  type              text        not null
                    check (type in ('engagement', 'product_team', 'contact')),

  status            text        not null default 'new'
                    check (status in ('new', 'in_review', 'qualified', 'closed', 'spam')),

  submitted_at      timestamptz not null default now(),

  -- Denormalised so an administrator can scan the list without opening the
  -- payload of every row.
  full_name         text        not null,
  email             text        not null,
  company_name      text,

  -- Everything the form collected, including the fields that differ by type.
  payload           jsonb       not null default '{}'::jsonb,

  -- Which page it came from, for attribution.
  source_path       text,

  -- TASK-076. A hash of type + email + the meaningful answers. Never the raw
  -- values, so this column leaks nothing if the table is exported.
  dedupe_hash       text        not null,

  -- TASK-078. The outbox. An enquiry is persisted before any CRM call, so a
  -- CRM outage can never lose one; a failed push stays pending and is retried.
  crm_status        text        not null default 'pending'
                    check (crm_status in ('pending', 'sent', 'failed', 'skipped')),
  crm_attempts      integer     not null default 0,
  crm_last_error    text,
  crm_synced_at     timestamptz
);

comment on table public.enquiries is
  'All public enquiries. Written only by the service role; see TASK-074.';

create index if not exists enquiries_submitted_at_idx on public.enquiries (submitted_at desc);
create index if not exists enquiries_type_status_idx  on public.enquiries (type, status);
create index if not exists enquiries_dedupe_idx       on public.enquiries (dedupe_hash, submitted_at desc);
create index if not exists enquiries_crm_pending_idx  on public.enquiries (crm_status, submitted_at)
  where crm_status in ('pending', 'failed');

-- Row level security on, and no policy for anon or authenticated. Postgres
-- denies by default, so the anon key cannot read or write this table at all.
-- The API routes use the service role key, which bypasses RLS, and that key
-- is server-only. Administrator access goes through GET /api/enquiries,
-- administrator retrieval goes through role-checked server routes in the admin portal.
alter table public.enquiries enable row level security;

revoke all on public.enquiries from anon, authenticated;

-- Carry the existing leads across so history is not split across three
-- tables. Both source tables keep their rows; nothing is deleted here.
insert into public.enquiries
  (reference, type, submitted_at, full_name, email, company_name, payload, dedupe_hash, crm_status)
select
  'ENQ-LEGACY-' || upper(substr(replace(e.id::text, '-', ''), 1, 8)),
  'engagement',
  coalesce(e.created_at, now()),
  e.full_name,
  e.work_email,
  e.company_name,
  jsonb_strip_nulls(jsonb_build_object(
    'companySize',  e.company_size,
    'projectType',  e.project_type,
    'timeline',     e.timeline,
    'budgetRange',  e.budget_range,
    'description',  e.description,
    'legacyTable',  'engagements'
  )),
  encode(digest('legacy:engagement:' || e.id::text, 'sha256'), 'hex'),
  'skipped'
from public.engagements e
where not exists (
  select 1 from public.enquiries q
  where q.reference = 'ENQ-LEGACY-' || upper(substr(replace(e.id::text, '-', ''), 1, 8))
);

insert into public.enquiries
  (reference, type, submitted_at, full_name, email, company_name, payload, dedupe_hash, crm_status)
select
  'ENQ-LEGACY-' || upper(substr(replace(t.id::text, '-', ''), 1, 8)),
  'product_team',
  coalesce(t.created_at, now()),
  t.full_name,
  t.work_email,
  t.company_name,
  jsonb_strip_nulls(jsonb_build_object(
    'rolesNeeded',       to_jsonb(t.roles_needed),
    'estimatedTeamSize', t.estimated_team_size,
    'engagementLength',  t.engagement_length,
    'productContext',    t.project_description,
    'legacyTable',       'outsourced_teams'
  )),
  encode(digest('legacy:product_team:' || t.id::text, 'sha256'), 'hex'),
  'skipped'
from public.outsourced_teams t
where not exists (
  select 1 from public.enquiries q
  where q.reference = 'ENQ-LEGACY-' || upper(substr(replace(t.id::text, '-', ''), 1, 8))
);

