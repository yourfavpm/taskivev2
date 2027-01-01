-- The original policies on public.outsourced_teams carried no `to` clause, so
-- both of them applied to every role, anon included. The select policy in
-- particular meant that anyone holding the anon key could read every lead's
-- name, work email and company.
--
-- service_role bypasses RLS entirely, so the correct shape is: anon may insert
-- (the public form), and nobody may select through the API.
--
-- Safe to run more than once.

-- Old, over-broad policies.
drop policy if exists "Enable insert for authenticated users only" on public.outsourced_teams;
drop policy if exists "Enable read access for service role only" on public.outsourced_teams;

-- Replacements, dropped first so re-running is a no-op rather than an error.
drop policy if exists "outsourced_teams_anon_insert" on public.outsourced_teams;
drop policy if exists "outsourced_teams_service_insert" on public.outsourced_teams;

alter table public.outsourced_teams enable row level security;

-- Public form submissions only.
create policy "outsourced_teams_anon_insert"
  on public.outsourced_teams
  for insert
  to anon
  with check (true);

create policy "outsourced_teams_service_insert"
  on public.outsourced_teams
  for insert
  to service_role
  with check (true);

-- No select, update or delete policy is defined on purpose. Reads happen
-- through service_role (which bypasses RLS) or the Supabase dashboard.

-- Belt and braces: take the table-level read grant away from the public roles
-- as well, so a future policy cannot accidentally expose these rows.
revoke select on public.engagements from anon;
revoke select on public.outsourced_teams from anon;
