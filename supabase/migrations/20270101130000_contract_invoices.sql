-- Client email and durable invoice records for contract milestone billing.
alter table public.contracts
  add column if not exists client_email text;

create table if not exists public.contract_invoices (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid not null references public.contracts(id) on delete cascade,
  milestone_id uuid not null unique references public.contract_milestones(id) on delete restrict,
  invoice_number text not null unique,
  issue_date date not null default current_date,
  due_date date,
  amount numeric(14,2) not null check (amount > 0),
  currency char(3) not null check (currency = upper(currency) and currency ~ '^[A-Z]{3}$'),
  status text not null default 'draft' check (status in ('draft','sent','paid','void')),
  sent_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contract_invoices_contract_idx
  on public.contract_invoices(contract_id, issue_date desc);

drop trigger if exists contract_invoices_touch on public.contract_invoices;
create trigger contract_invoices_touch before update on public.contract_invoices
  for each row execute function public.touch_updated_at();

alter table public.contract_invoices enable row level security;
revoke all on public.contract_invoices from anon, authenticated;
comment on table public.contract_invoices is
  'Invoice records for manually tracked contract milestones. No payment processing.';
