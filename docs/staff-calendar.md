# Staff month calendar and bookings

Signed-in staff open `/staff` and see a month calendar. Unauthenticated visits still go to `/staff/login`. Staff can add, edit, and cancel bookings from this screen.

## Layout

- One row per active car from `GET /api/staff/vehicles`
- Each row shows the model image and a large number plate
- Day columns cover the selected month in India (`Asia/Kolkata`)
- Use Previous month, This month, and Next month, or `?month=YYYY-MM`

The calendar loads bookings with `GET /api/staff/bookings?from=YYYY-MM-DD&to=YYYY-MM-DD`. That range includes trips that start before the month or end after it.

## Booked spans

Each confirmed booking is a span on its car. The span shows:

- customer name
- start date and time from `start_at`
- end date and time from `end_at`

Times are India-local wall times stored as `YYYY-MM-DDTHH:MM:SS`. The calendar prints the date and `HH:MM`, for example `24 Dec 2026, 09:00`.

## Add, edit, and cancel

- **Add booking** on the calendar header, or **Book this car** on a car row, opens the booking form.
- Tap a confirmed span to edit that booking. The form includes car, start date and time, end date and time, customer name and phone, optional pickup, destination, and notes, and an optional driver.
- To change when a trip finishes, open the booking, edit **End date** and **End time**, then **Save changes**.
- End datetime must be on or after start datetime.
- Choose a driver from the searchable phone-book list, or add a new driver from the booking form. See [staff-drivers.md](staff-drivers.md).
- Tap **Cancel booking** on an existing confirmed booking, then **Confirm cancel**. The booking stays on the calendar as cancelled history.

Cancelled bookings stay in history and no longer count as booked. They open as a read-only history panel.

## Clashes and cancelled bookings

Same-car overlapping **confirmed** bookings are allowed. The calendar highlights every booking in a clash. If one of those bookings was created later, it is marked **Later booking**.

When a new or edited confirmed booking overlaps another confirmed booking on the same car, the form shows a warning and lists the other bookings. Staff must tick **I understand this clashes** before save. The API returns `409` if that confirmation is missing.

Cancelled bookings do not count as booked and they do not take part in clash highlighting.

## Records

CSV export and owner-only previous-year cleanup are on `/staff/records`. See [staff-export.md](staff-export.md). Public robots and sitemap changes stay out of this calendar task.

