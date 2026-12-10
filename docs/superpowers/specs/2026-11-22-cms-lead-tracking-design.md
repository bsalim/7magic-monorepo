# CMS lead tracking: status, product and notes

Date: 2026-11-22
Status: design, awaiting approval

## Why

Every website form already saves to `contact_leads`, and the CMS Leads page lists
and exports them. It cannot answer the questions the 3x lead goal depends on:
which leads have been answered, which got a price, and which became bookings, per
product. Today Bali, prenup and sangjit enquiries are all `source = contact_form`,
told apart only by a `LEAD:` first line some forms write and others do not.

## Who uses it

One person follows up every lead, on WhatsApp. So there is no owner or assignment
field. The page has to be quick to work through, including on a phone.

## What changes for the user

- The Leads page opens on **New** leads, with tabs for each status and a count on
  each: New, Contacted, Quoted, Won, Lost, All.
- A **Product** column and filter: Bali, Prenup, Sangjit, Venue, Tools, Other.
- Clicking a row opens a **side panel** (a full-screen sheet on a phone) with:
  - the full message and every stored detail
  - a **WhatsApp** button that opens a chat with the lead's number
  - a **status** picker and a **product** picker
  - a **notes** box, saved with the status
  - a **history**: each status change with its date and who made it
- The CSV export gains Status, Product, Status changed and Notes columns.

## Data

Four columns on `contact_leads`:

| Column | Type | Notes |
|---|---|---|
| `status` | `String(20)`, not null, default `new`, indexed | `new`, `contacted`, `quoted`, `won`, `lost` |
| `product` | `String(20)`, not null, default `other`, indexed | `bali`, `prenup`, `sangjit`, `venue`, `tools`, `other` |
| `notes` | `Text`, nullable | free text, the follow-up log |
| `status_changed_at` | timezone-aware datetime, nullable | set on each status change; powers "waiting N days" |

Allowed values live as constants in the API, not as a DB enum, so adding a
product later is a code change, not a migration.

History reuses the existing, so far unused, `audit_events` table:
`entity_type = "contact_lead"`, `entity_id = lead.id`, `action = "lead.update"`,
`actor_id` = the CMS user, `before_json` / `after_json` holding only the fields
that changed. No new table.

## Working out the product

Set once when the lead is created; the user can override it in the panel.

1. `source = venue_pricing` -> **venue**
2. `source` starts with `tool_` -> **tools**
3. The `LEAD:` label mentions "sangjit" -> **sangjit**; "pranikah" or
   "prenuptial" -> **prenup**
4. Otherwise from `source_path`, with a leading `/en` stripped:
   - `/paket-sangjit` -> **sangjit**
   - `/perjanjian-pranikah`, `/perjanjian-pranikah-bali` -> **prenup**
   - `/bali-*`, `/legally-married-in-bali`, `/wedding-tools/bali-*` -> **bali**
5. Anything else -> **other** (general contact form, Singapore planning, etc.)

The migration backfills existing rows with the same rules, so the history is
filterable from day one. Existing rows start as **new**; the user can bulk-mark
old ones later (see "Out of scope").

## API

- `GET /api/v1/admin/leads` gains `status` and `product` query filters, returns
  the four new fields, and returns per-status counts for the tabs (counts honour
  the other filters, not the status one).
- `GET /api/v1/admin/leads/{id}` returns one lead plus its history.
- `PATCH /api/v1/admin/leads/{id}` takes any of `status`, `product`, `notes`.
  Invalid values are a 422. Writes the audit row in the same transaction.
- New permission `lead:write`, org-wide only like `lead:read`. It joins
  `ALL_PERMISSIONS`, so owner and admin get it; branch staff do not.
- All queries stay in `services/leads.py`; the router stays HTTP-only.

## CMS

- `/leads` keeps its URL-based GET filters and adds `status` (default `new`)
  and `product`.
- The side panel uses the existing sheet/dialog component, loads
  `/leads/{id}` data through the server-side proxy, and saves with a SvelteKit
  form action, so it works without client-side token handling.
- WhatsApp link built with the existing `whatsappHref`-style helper from the
  lead's `mobile`, normalising a leading `0` to `62`.

## Testing

- API: product derivation table test; backfill rules; PATCH validation,
  permission (403 without `lead:write`), audit row written, filters and counts.
- CMS: vitest for the filter/query helpers and the panel's save action.

## Out of scope (later, separately)

- Recording WhatsApp button clicks as leads (item C).
- A weekly leads-by-product summary (item D). The status and product columns
  are what it will read.
- Bulk actions, reminders, email replies from the CMS.
