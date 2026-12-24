# CSV export and previous-year cleanup

Signed-in staff open `/staff/records` to download bookings. Unauthenticated visits go to `/staff/login`.

## CSV export

Any signed-in staff member can download **all** bookings as a CSV file on the local computer.

`GET /api/staff/bookings/export` returns `text/csv` with these columns:

- `id`, `plate`, `model`
- `start_date`, `start_time`, `end_date`, `end_time`
- `start_at`, `end_at`
- `customer_name`, `customer_phone`, `pickup`, `destination`, `notes`
- `driver_name`, `driver_phone`
- `status`, `created_by_email`, `created_at`, `updated_at`

Start and end are India-local wall times. Date columns are `YYYY-MM-DD`. Time columns are `HH:MM:SS`.

Each successful download is recorded so previous-year delete can require a current backup.

## Previous-year cleanup

Cleanup is **manual** and **owner-only**. There is no auto-delete.

The calendar year is India time (`Asia/Kolkata`). In the current year, the owner can delete only the previous year’s bookings. Current-year bookings stay.

A booking is a previous-year booking when it **starts** in the previous calendar year and **ends** before the current year begins. A trip that starts last year and continues into the current year stays, so the current-year calendar is unchanged.

Staff can still open old years on the calendar until the owner deletes those bookings.

Delete is refused until a CSV export covers the current booking set. If any booking is added, edited, or cancelled after that export, staff must download the CSV again.

APIs:

- `GET /api/staff/bookings/cleanup` — owner only, counts and whether export is required
- `POST /api/staff/bookings/cleanup` — owner only, body `{ "confirm": true, "year": 2025 }`

Staff accounts cannot call those endpoints. The records page hides the delete controls from staff.
