# Staff month calendar

Signed-in staff open `/staff` and see a read-only month calendar. Unauthenticated visits still go to `/staff/login`. This screen does not add, edit, or cancel bookings.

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

Tap a span to open a read-only booking panel (`#booking-open-panel`, `data-open-booking`). A later task can use that panel for add, edit, and cancel.

## Clashes and cancelled bookings

Same-car overlapping **confirmed** bookings are allowed. The calendar highlights every booking in a clash. If one of those bookings was created later, it is marked **Later booking**.

Cancelled bookings stay on the calendar as history. They do not count as booked and they do not take part in clash highlighting.

## Out of scope here

Add, edit, and cancel booking form; driver phone book; export; previous-year cleanup; public robots and sitemap changes.
