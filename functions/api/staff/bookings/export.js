import { EXPORT_BOOKINGS_SQL, bookingsToCsv } from '../../../_lib/csv.js';
import { fingerprintFromBookings } from '../../../_lib/exports.js';
import { newId, nowIso } from '../../../_lib/http.js';
import { indiaCalendarDate } from '../../../_lib/year.js';

export async function onRequestGet(context) {
  const { results } = await context.env.DB.prepare(EXPORT_BOOKINGS_SQL).run();
  const rows = results ?? [];
  const csv = bookingsToCsv(rows);
  const snapshot = await fingerprintFromBookings(rows);

  await context.env.DB.prepare(
    `INSERT INTO staff_booking_exports (id, exported_by, exported_at, booking_count, fingerprint)
     VALUES (?, ?, ?, ?, ?)`,
  )
    .bind(newId(), context.data.user.id, nowIso(), snapshot.bookingCount, snapshot.fingerprint)
    .run();

  const filename = `staff-bookings-${indiaCalendarDate()}.csv`;
  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
