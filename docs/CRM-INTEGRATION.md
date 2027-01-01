# CRM integration

**TASK-078.** How enquiries reach Taskive's CRM, and what the CRM has to
implement to receive them.

Decision D5 was settled on 2026-12-31: the CRM is being built in-house rather
than bought. This document is therefore a contract between two systems you
own, not an adapter for a vendor.

## The guarantee

An enquiry is never lost because the CRM is unavailable.

The order inside `lib/enquiry-handler.ts` is deliberate and should not be
rearranged:

1. the row is written to `public.enquiries`
2. the internal notification is sent
3. the visitor's confirmation is sent
4. the CRM is called

By the time step 4 runs, the enquiry is already durable and both humans have
been told. A CRM failure marks `crm_status = 'failed'` and records the reason;
it never changes what the visitor sees and never discards anything.

## Turning it on

Two variables. With `CRM_WEBHOOK_URL` unset, every enquiry is marked
`skipped` and the site behaves exactly as it does today, so this can be left
off until the CRM exists.

| Variable | Required | Meaning |
| --- | --- | --- |
| `CRM_WEBHOOK_URL` | to enable | Where to POST each enquiry |
| `CRM_WEBHOOK_SECRET` | yes, if the URL is set | HMAC key for the signature |
| `CRM_TIMEOUT_MS` | no | Defaults to 4000 |

If the URL is set and the secret is not, nothing is sent. An unsigned lead
feed is worse than no lead feed.

## The request

`POST <CRM_WEBHOOK_URL>`

| Header | Value |
| --- | --- |
| `content-type` | `application/json` |
| `x-taskive-signature` | `HMAC-SHA256(body, CRM_WEBHOOK_SECRET)`, hex |
| `x-taskive-reference` | The enquiry reference, for logging |

```json
{
  "reference": "ENQ-20261231-K4M2PQ",
  "type": "engagement",
  "submittedAt": "2026-12-31T15:04:05.000Z",
  "source": "taskive.tech",
  "sourcePath": "/start-an-engagement",
  "contact": {
    "fullName": "Ada Okafor",
    "email": "ada@example.com",
    "companyName": "Example Logistics"
  },
  "detail": { }
}
```

`type` is one of `engagement`, `product_team`, `contact`.

### Verifying the signature

Compute `HMAC-SHA256` over the **raw request body**, before any parsing, and
compare in constant time. `verify()` in `lib/crm.ts` is the reference
implementation and can be imported directly if the CRM is also TypeScript.

```ts
import { verify } from '@/lib/crm';
const ok = verify(rawBody, process.env.CRM_WEBHOOK_SECRET!, req.headers['x-taskive-signature']);
```

Reject anything that fails. Do not fall back to accepting unsigned requests.

## Field mapping

`contact` is identical for all three types. `detail` carries the rest, and is
exactly what the form collected, so it differs by type.

### `type: "engagement"`

| `detail` key | CRM concept | Notes |
| --- | --- | --- |
| `companySize` | Company size band | One of five fixed bands |
| `projectType` | Enquiry category | Use to route to the right lead |
| `timeline` | Urgency | Drives follow-up priority |
| `description` | Opportunity description | Free text, up to 4000 characters |
| `companyWebsite` | Company domain | May be empty |

There is no budget field. That was decision D8: budget is established in the
first conversation, not collected on the form.

### `type: "product_team"`

| `detail` key | CRM concept | Notes |
| --- | --- | --- |
| `productContext` | Opportunity description | Free text |
| `engagementLength` | Expected contract length | Four fixed bands |
| `startTimeline` | Desired start | Same five bands as `timeline` |
| `wantsRecommendation` | Boolean | When true, `roles` is usually empty and Taskive proposes the structure |
| `roles` | Array of `{capability, seniority, count}` | Up to ten rows |
| `notes` | Free text | May be empty |

### `type: "contact"`

| `detail` key | CRM concept | Notes |
| --- | --- | --- |
| `topic` | Enquiry category | Six fixed values, includes non-sales topics |
| `message` | Body | Free text |

Not every contact message is a lead. `topic` of `Careers` or `Press or media`
should not create an opportunity.

## Responses and retries

Any `2xx` marks the enquiry `sent`. Anything else, or a timeout, marks it
`failed` with the reason in `crm_last_error`.

The site does not currently retry: the request path must stay fast, and a
retry loop inside a serverless function is the wrong place for one. Failed
rows are left queryable so a sweep can pick them up:

```sql
select reference, type, submitted_at, crm_attempts, crm_last_error
from public.enquiries
where crm_status in ('pending', 'failed')
order by submitted_at;
```

When the CRM is live, the sweep belongs in a scheduled job that reads that
query, re-sends, and calls `recordCrmResult`. The outbox columns and the
index supporting that query already exist, so adding it requires no
migration and no change to the forms or the API.

**The CRM must treat `reference` as the idempotency key.** A retry will
deliver the same reference twice, and that must update rather than duplicate.

## Administrator access

Enquiries are managed in the authenticated Taskive admin portal at
`/admin/leads`. The list and detail APIs require a Supabase Auth session with
the `super_admin` or `sales_admin` role. They use same-site session cookies;
there is no standalone bearer token to distribute. The admin APIs are
`no-store` and excluded from indexing.
