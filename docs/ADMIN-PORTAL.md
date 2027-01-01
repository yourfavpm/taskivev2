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
3. In Supabase Auth, invite the first admin account and set its password. Set
   `ADMIN_INITIAL_ADMIN_EMAIL` to that exact email, sign in at `/admin`, and
   then remove the bootstrap variable. The first successful matching sign-in
   receives `super_admin` only while the membership table is empty.
4. Add the deployed `/admin/login` URL to Supabase Auth's allowed redirect
   URLs. Later administrators can be invited from **Access** in the portal.

No public sign-up route exists. Admin roles are `super_admin`,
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

Lead statuses follow the PRD: new, under review, qualified, discovery
scheduled/completed, assessment, proposal issued, negotiation, won, lost and
archived. The portal adds priority, qualification score, assignment, notes,
lost reason and contact activity. A won lead can be linked to a contract.

Contracts store the entered value and ISO 4217 currency. A payment schedule
can contain up to twelve named milestones; amounts must add up to the contract
value and the final milestone is identified. Finance admins record invoice and
payment dates and an optional reference by hand. This portal does not invoice,
charge a client, connect to a bank or mark an external transaction as verified.

Revenue views keep currencies separate. Signed active/completed contract
values are reported as booked contract value; paid milestone amounts are
reported as recorded payments. The monthly view separates these two measures
and can be filtered by year. Unsigned drafts do not count as booked value.
These records are operational tracking, not accounting or tax reports.

## Decisions and implementation limits

The CMS decision is recorded in [`IMPLEMENTATION-PLAN.md`](./IMPLEMENTATION-PLAN.md).
The named content approver in D12 is still unassigned; publication is therefore
restricted by role but no individual approver is hard-coded. The migration and
Auth setup are deployment steps and have not been applied to a remote Supabase
project from this workspace.
