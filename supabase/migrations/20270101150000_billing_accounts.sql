-- Bank/payment instructions are stored independently for each invoice currency.
create table if not exists public.billing_accounts (
  currency char(3) primary key check (currency in ('USD', 'NGN')),
  account_name text not null default '',
  bank_name text not null default '',
  account_number text not null default '',
  bank_address text not null default '',
  routing_number text not null default '',
  swift_code text not null default '',
  iban text not null default '',
  payment_instructions text not null default '',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

drop trigger if exists billing_accounts_touch on public.billing_accounts;
create trigger billing_accounts_touch before update on public.billing_accounts
  for each row execute function public.touch_updated_at();

alter table public.billing_accounts enable row level security;
revoke all on public.billing_accounts from anon, authenticated;
comment on table public.billing_accounts is
  'Private payment instructions used for Taskive contract invoices; managed via server-side admin routes.';
