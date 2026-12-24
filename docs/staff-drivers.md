# Driver phone book

Signed-in staff open `/staff/drivers` for the driver phone book. Unauthenticated visits go to `/staff/login`.

Each row shows the driver name and phone, plus **Call** and **WhatsApp**. Staff can add a driver from this page and edit an existing driver’s name or phone.

`Call` uses a `tel:` link. `WhatsApp` opens `https://wa.me/` with the digits from the stored number. A 10-digit Indian number is sent with country code `91`.

## Booking driver picker

The booking form keeps car, start date and time, end date and time, customer name and phone, and optional pickup, destination, and notes. Trip end time can still be edited on an existing booking.

The form also has an optional searchable driver field:

1. Open **Add booking** or tap a confirmed booking.
2. Type a driver name or phone in **Search by name or phone**.
3. Pick a driver from the list, or choose **No driver**.
4. If the driver is missing, tap **Add a new driver**, enter name and phone, then **Save driver and select**.
5. Save the booking.

The new driver is stored in the phone book and selected on that booking.

APIs: `GET|POST /api/staff/drivers` and `GET|PATCH /api/staff/drivers/:id`. Bookings store the chosen driver as `driver_id`.
