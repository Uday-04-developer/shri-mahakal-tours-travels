# Cloudflare Pages Functions and D1

Staff booking data lives in Cloudflare D1. The browser never talks to D1. Pages Functions under `/api/*` are the only API.

Public marketing pages stay static. The signed-in staff month calendar and booking form are at `/staff` ([staff-calendar.md](staff-calendar.md)). The driver phone book is at `/staff/drivers` ([staff-drivers.md](staff-drivers.md)). CSV export and previous-year cleanup are at `/staff/records` ([staff-export.md](staff-export.md)). Public SEO hiding is a later task. Staff login and owner-created accounts: [staff-login.md](staff-login.md). This document covers the database, local bindings, and the Functions those later screens call.

## Bindings

| Name | Kind | Purpose |
| --- | --- | --- |
| `DB` | D1 | Staff vehicles, bookings, drivers, users, sessions |

Configured in [`wrangler.jsonc`](../wrangler.jsonc). `database_id` is a local placeholder until a real D1 database exists. `preview_database_id` is `DB` so `wrangler pages dev` can attach the local database.

No secrets belong in the repo. Optional local values go in `.dev.vars` (gitignored). Copy [`.dev.vars.example`](../.dev.vars.example) if you want a setup token.

## Local setup

```bash
npm install
npx wrangler d1 migrations apply staff-bookings --local
npm run build
npx wrangler pages dev
```

`wrangler pages dev` serves `./dist` plus Functions, usually at `http://localhost:8788`. Vite (`npm run dev`) does not run Functions or D1. To keep Vite HMR while calling the API, run Vite on port 5173 and `npx wrangler pages dev --proxy 5173`.

Apply migrations again after pulling schema changes. Local D1 state is stored under `.wrangler/state`.

First owner account (once, while `staff_users` is empty): open `/staff/setup`, or use the API in [staff-login.md](staff-login.md). Do not commit the real password.

Login sets an httpOnly `staff_session` cookie. Staff screens call `/api/staff/*` with credentials included.

## Create the remote database (after Cloudflare login)

```bash
npx wrangler login
npx wrangler d1 create staff-bookings
```

Copy the printed `database_id` into `wrangler.jsonc`, then:

```bash
npx wrangler d1 migrations apply staff-bookings --remote
```

Bind `DB` on the Pages project if you are not deploying with this Wrangler file as source of truth.

## Booking datetimes

Each booking stores trip start and trip end as date **and** time.

- Columns: `start_at`, `end_at`
- Format: `YYYY-MM-DDTHH:MM:SS` (Asia/Kolkata wall time, no offset)
- Rule: `end_at >= start_at` (enforced in SQL and in the Functions)
- The API also accepts `start_date` + `start_time` and `end_date` + `end_time`
- Responses include the combined values and the split date/time fields

The same car may have overlapping **confirmed** bookings. Create/update succeed only after the caller sends `acknowledge_clash: true` when `clashes` would be non-empty; otherwise the API returns `409` with those clashes. The staff booking form shows that warning and requires **I understand this clashes**. Cancelled bookings stay in history and do not count as booked.

## API (Functions only)

Unauthenticated:

- `GET /api/health` — D1 reachable
- `GET /api/staff/auth/setup` — whether first-owner setup is still open
- `POST /api/staff/auth/setup` — first owner, only when no staff users exist
- `POST /api/staff/auth/login`
- `POST /api/staff/auth/logout`
- `GET /api/staff/auth/me` — current session or 401

Authenticated staff:

- `GET /api/staff/vehicles` · `PATCH /api/staff/vehicles/:id` (plate and active)
- `GET|POST /api/staff/drivers` · `GET|PATCH /api/staff/drivers/:id`
- `GET|POST /api/staff/bookings` · `GET|PATCH /api/staff/bookings/:id`
- `GET /api/staff/bookings/clashes?vehicle_id=&start_at=&end_at=`
- `GET /api/staff/bookings/export` — download all bookings as CSV

Owner only:

- `GET|POST /api/staff/users` — list accounts, add or reactivate staff
- `DELETE /api/staff/users/:id` — deactivate a staff account
- `GET|POST /api/staff/bookings/cleanup` — previous-year delete after a current CSV export

`password_hash` is never returned.

## Seeded fleet

12 cars: 2 Swift Dzire, 1 Hyundai Aura, 3 Ertiga, 4 Force Trax Cruiser, 1 Traveller 17-seater, 1 Traveller 26-seater. Placeholder plates look like `TBD-DZIRE-01`. `image_key` values: `aura`, `ertiga`, `tempo-traveller`, `bus`.
