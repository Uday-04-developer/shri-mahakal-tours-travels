import { splitDateTime } from './datetime.js';

export function serializeBooking(row) {
  const start = splitDateTime(row.start_at);
  const end = splitDateTime(row.end_at);
  return {
    id: row.id,
    vehicle_id: row.vehicle_id,
    start_at: start.at,
    start_date: start.date,
    start_time: start.time,
    end_at: end.at,
    end_date: end.date,
    end_time: end.time,
    customer_name: row.customer_name,
    customer_phone: row.customer_phone,
    pickup: row.pickup,
    destination: row.destination,
    notes: row.notes,
    driver_id: row.driver_id,
    driver_name: row.driver_name ?? null,
    driver_phone: row.driver_phone ?? null,
    status: row.status,
    created_by: row.created_by,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export async function findClashes(db, { vehicleId, startAt, endAt, excludeId = null }) {
  const stmt = excludeId
    ? db
        .prepare(
          `SELECT * FROM bookings
           WHERE vehicle_id = ?
             AND status = 'confirmed'
             AND id != ?
             AND start_at <= ?
             AND end_at >= ?
           ORDER BY created_at ASC`,
        )
        .bind(vehicleId, excludeId, endAt, startAt)
    : db
        .prepare(
          `SELECT * FROM bookings
           WHERE vehicle_id = ?
             AND status = 'confirmed'
             AND start_at <= ?
             AND end_at >= ?
           ORDER BY created_at ASC`,
        )
        .bind(vehicleId, endAt, startAt);

  const { results } = await stmt.run();
  return results ?? [];
}

export const BOOKING_WITH_DRIVER_SQL = `SELECT b.*, d.name AS driver_name, d.phone AS driver_phone
  FROM bookings b
  LEFT JOIN drivers d ON d.id = b.driver_id`;

export async function getBookingWithDriver(db, id) {
  return db.prepare(`${BOOKING_WITH_DRIVER_SQL} WHERE b.id = ?`).bind(id).first();
}

export function annotateClashes(bookings) {
  return bookings.map((booking) => {
    if (booking.status !== 'confirmed') {
      return { ...booking, clashes: [], clash_later: false };
    }

    const clashes = bookings.filter(
      (other) =>
        other.id !== booking.id &&
        other.vehicle_id === booking.vehicle_id &&
        other.status === 'confirmed' &&
        other.start_at <= booking.end_at &&
        other.end_at >= booking.start_at,
    );

    const clashLater = clashes.some((other) => other.created_at < booking.created_at);
    return {
      ...booking,
      clashes: clashes.map((other) => other.id),
      clash_later: clashLater,
    };
  });
}
