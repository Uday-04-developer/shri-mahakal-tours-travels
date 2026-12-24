# Staff login and accounts

The staff area lives at `/staff`. It sits outside the public site layout and is not linked from the public navbar or footer.

Passwords are hashed on the server with PBKDF2. A successful login sets an httpOnly `staff_session` cookie. The browser never stores the password hash and never talks to D1.

## First owner account (once)

The first owner is created **once**, while `staff_users` is empty. After that, this setup path is closed.

Do **not** commit the real owner email or password. Choose them at setup time.

### Browser

1. Apply D1 migrations and start Pages locally, or open the deployed site.
2. Visit `/staff/setup`.
3. Enter the owner email and a password of at least 8 characters.
4. If `SETUP_TOKEN` is set on the Pages project, also enter that token.

Successful setup signs the owner in.

### API (optional)

```bash
curl -s -X POST http://localhost:8788/api/staff/auth/setup \
  -H 'Content-Type: application/json' \
  -d '{"email":"owner@example.com","password":"choose-a-strong-password"}'
```

If `SETUP_TOKEN` is set, add `-H "X-Setup-Token: $SETUP_TOKEN"`. Copy [`.dev.vars.example`](../.dev.vars.example) to `.dev.vars` for local tokens. Production tokens belong in the Cloudflare Pages dashboard, not in git.

A second setup attempt returns `409 Owner account already exists`.

## After setup

1. Owner signs in at `/staff/login`.
2. Owner opens **Staff accounts** (`/staff/accounts`) to add or remove staff.
3. Staff sign in at `/staff/login` and can use the staff area.

There is no Cloudflare dashboard step for creating staff users.

Removing a staff account deactivates it and ends that person's sessions. The row stays so existing bookings can still point at `created_by`. Adding the same email again reactivates that staff account with a new password.

## Roles

| Role | Staff area | Add or remove staff | Delete previous-year bookings |
| --- | --- | --- | --- |
| Owner | Yes | Yes | Yes |
| Staff | Yes | No | No |

Owner accounts cannot be removed from the staff screen.

## Staff routes

- `/staff/setup` — first owner only
- `/staff/login` — sign in
- `/staff` — signed-in staff month calendar, with add, edit, and cancel
- `/staff/drivers` — signed-in driver phone book
- `/staff/records` — signed-in CSV export; owner previous-year cleanup
- `/staff/accounts` — owner staff list, add, and remove

Calendar details: [staff-calendar.md](staff-calendar.md). Driver phone book: [staff-drivers.md](staff-drivers.md). CSV export and previous-year cleanup: [staff-export.md](staff-export.md).

Unauthenticated visits to `/staff`, `/staff/drivers`, `/staff/records`, or `/staff/accounts` go to `/staff/login`.
