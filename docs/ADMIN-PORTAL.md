# Taskive admin portal

Epic 13 uses the existing Supabase project for CMS records, admin authentication,
lead qualification, contract tracking and payment milestone records. It adds no
CMS vendor or payment processor.

## Initial setup

1. Apply `supabase/migrations/20270101090000_create_admin_portal.sql` after the
   enquiry migration. The migration creates CMS collections and revisions,
   role memberships, audit records, lead qualification fields, contracts and
   payment milestones. It revokes direct `anon` and `authenticated` table
   access; server routes use the service role only after checking a Supabase
   Auth session and its admin role.
2. Configure `SUPABASE_URL`, `SUPABASE_ANON_KEY` and
   `SUPABASE_SERVICE_ROLE_KEY` in the server environment. Keep the service role
   key server-only. The enquiry forms still require the variables documented
   in [`DEPLOYMENT.md`](./DEPLOYMENT.md).
3. Set `ADMIN_INITIAL_ADMIN_EMAIL=info@taskive.tech` and
   `ADMIN_SITE_URL=https://taskive.tech` in the deployed environment. The
   one-time form at `/admin/setup` only accepts `info@taskive.tech` and only
   appears while the membership table is empty. It assigns `super_admin`
   immediately and emails the account confirmation link to that mailbox.
4. Add `https://taskive.tech/admin/auth/callback` to Supabase Auth's allowed
   redirect URLs. Open `https://taskive.tech/admin/setup`, create the password,
   and follow the confirmation link. Then remove `ADMIN_INITIAL_ADMIN_EMAIL`.
   Later administrators can be invited from **Access** in the portal; their
   links also use `ADMIN_SITE_URL`, never the request's localhost origin.

The public setup route is one-time, exact-email restricted, and closes after
the first membership is created. No general public sign-up exists. Admin roles are `super_admin`,
`content_admin`, `editor`, `sales_admin`, `finance_admin` and `viewer`.
Publishing and user/role management require `super_admin` or `content_admin`;
editors can save drafts and preview; lead PII requires `sales_admin` or
`super_admin`; contract values and payment records require finance or sales
access, with payment updates restricted to finance admins and super admins.

## Content workflow

The content library stores services, industries, case studies, insights and
global configuration as collection-specific structured records. The current
website content can be imported once from the typed data in `lib/`. Editors
can change common fields in the field editor, edit nested lists/objects as
JSON, save drafts and create a one-use preview link. Content admins can publish,
unpublish or schedule a publish. Scheduled content is read publicly only after
its scheduled time. Each save and publishing action creates a revision and an
audit event.

Public routes read published snapshots. The public site configuration endpoint
returns only navigation and CTA fields. Draft data, lead details, contracts,
payment references and audit details are not exposed to anonymous requests.
Missing CMS records fall back to the site's existing content data.

## Leads and revenue records

The admin overview includes a rolling 12-month lead trend, current pipeline
distribution, qualification score, contract and payment summaries by currency,
a monthly signed-value versus received-payment chart, upcoming and overdue
milestones, content status totals and recent admin activity. Lead PII remains
visible only to sales admins and super admins; financial figures remain visible
only to finance admins and super admins.

Lead statuses follow the PRD: new, under review, qualified, discovery
scheduled/completed, assessment, proposal issued, negotiation, won, lost and
archived. The portal adds priority, qualification score, assignment, notes,
lost reason and contact activity. A won lead can be linked to a contract.

Contracts store the entered value, client email and either USD or NGN currency. A
payment schedule can contain up to twelve named milestones; amounts must add
up to the contract value and the final milestone is identified. Finance admins
record payment dates and an optional reference by hand. An unpaid milestone
can have a branded Taskive PDF invoice generated for download or emailed to the
client using the configured Resend mail service. Invoice records capture the
milestone amount and currency; recording a milestone payment marks its invoice
paid. This portal does not charge a client, connect to a bank or mark an
external transaction as verified. A contract can be completed only after its
recorded milestone payments reach the full contract value.

Revenue views keep currencies separate. A contract with a signature date (or
an active/completed status) is reported as booked contract value unless it is
cancelled; paid milestone amounts are reported as recorded payments. The
outstanding balance is booked value less recorded payments, floored at zero.
The monthly view separates these two measures and can be filtered by year.
Unsigned drafts do not count as booked value.
These records are operational tracking, not accounting or tax reports.

## Decisions and implementation limits

The CMS decision is recorded in [`IMPLEMENTATION-PLAN.md`](./IMPLEMENTATION-PLAN.md).
The named content approver in D12 is still unassigned; publication is therefore
restricted by role but no individual approver is hard-coded. The migration and
Auth setup are deployment steps and have not been applied to a remote Supabase
project from this workspace.

Invoice and billing settings require applying
[`20270101130000_contract_invoices.sql`](../supabase/migrations/20270101130000_contract_invoices.sql)
and [`20270101150000_billing_accounts.sql`](../supabase/migrations/20270101150000_billing_accounts.sql)
to the target Supabase project. Finance admins can then save separate USD and
NGN bank details; an invoice uses the details matching its contract currency.
Invoice email delivery also requires the
server-side `RESEND_API_KEY` and a verified sender configured through
`LEAD_FROM_EMAIL` (or the project’s existing default sender).
