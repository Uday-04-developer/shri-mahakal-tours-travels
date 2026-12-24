import {
  BOOKING_WITH_DRIVER_SQL,
  annotateClashes,
  findClashes,
  getBookingWithDriver,
  serializeBooking,
} from '../../../_lib/bookings.js';
import { isEndOnOrAfterStart, resolveBookingInstant } from '../../../_lib/datetime.js';
import {
  error,
  json,
  newId,
  nowIso,
  optionalText,
  readJson,
  trimString,
} from '../../../_lib/http.js';

async function loadDriver(db, driverId) {
  if (!driverId) return null;
  return db.prepare('SELECT id, active FROM drivers WHERE id = ?').bind(driverId).first();
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const vehicleId = url.searchParams.get('vehicle_id');
  const status = url.searchParams.get('status');
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');

  let sql = `${BOOKING_WITH_DRIVER_SQL} WHERE 1 = 1`;
  const binds = [];

  if (vehicleId) {
    sql += ' AND b.vehicle_id = ?';
    binds.push(vehicleId);
  }
  if (status) {
    if (status !== 'confirmed' && status !== 'cancelled') {
      return error('status must be confirmed or cancelled');
    }
    sql += ' AND b.status = ?';
    binds.push(status);
  }
  if (from) {
    sql += ' AND b.end_at >= ?';
    binds.push(from.length === 10 ? `${from}T00:00:00` : from);
  }
  if (to) {
    sql += ' AND b.start_at <= ?';
    binds.push(to.length === 10 ? `${to}T23:59:59` : to);
  }

  sql += ' ORDER BY b.start_at ASC, b.created_at ASC';
  const { results } = await context.env.DB.prepare(sql).bind(...binds).run();
  const bookings = annotateClashes((results ?? []).map(serializeBooking));
  return json({ bookings });
}

export async function onRequestPost(context) {
  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const body = parsed.body;
  const vehicleId = trimString(body.vehicle_id);
  const customerName = trimString(body.customer_name);
  const customerPhone = trimString(body.customer_phone);
  const startAt = resolveBookingInstant(body, 'start');
  const endAt = resolveBookingInstant(body, 'end');
  const driverId = optionalText(body.driver_id);

  if (!vehicleId) return error('vehicle_id is required');
  if (!customerName) return error('customer_name is required');
  if (!customerPhone) return error('customer_phone is required');
  if (!startAt) return error('Start date and time are required');
  if (!endAt) return error('End date and time are required');
  if (!isEndOnOrAfterStart(startAt, endAt)) {
    return error('End datetime must be on or after start datetime');
  }

  const vehicle = await context.env.DB.prepare('SELECT id, active FROM vehicles WHERE id = ?')
    .bind(vehicleId)
    .first();
  if (!vehicle) return error('Vehicle not found', 404);
  if (vehicle.active !== 1) return error('Vehicle is not active');

  if (driverId) {
    const driver = await loadDriver(context.env.DB, driverId);
    if (!driver) return error('Driver not found', 404);
    if (driver.active !== 1) return error('Driver is not active');
  }

  const clashes = await findClashes(context.env.DB, {
    vehicleId,
    startAt,
    endAt,
  });
  if (clashes.length && body.acknowledge_clash !== true) {
    return error('This booking clashes with another confirmed booking on the same car', 409, {
      clashes: clashes.map(serializeBooking),
    });
  }

  const timestamp = nowIso();
  const booking = {
    id: newId(),
    vehicle_id: vehicleId,
    start_at: startAt,
    end_at: endAt,
    customer_name: customerName,
    customer_phone: customerPhone,
    pickup: optionalText(body.pickup),
    destination: optionalText(body.destination),
    notes: optionalText(body.notes),
    driver_id: driverId,
    status: 'confirmed',
    created_by: context.data.user.id,
    created_at: timestamp,
    updated_at: timestamp,
  };

  await context.env.DB.prepare(
    `INSERT INTO bookings (
      id, vehicle_id, start_at, end_at, customer_name, customer_phone,
      pickup, destination, notes, driver_id, status, created_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?)`,
  )
    .bind(
      booking.id,
      booking.vehicle_id,
      booking.start_at,
      booking.end_at,
      booking.customer_name,
      booking.customer_phone,
      booking.pickup,
      booking.destination,
      booking.notes,
      booking.driver_id,
      booking.created_by,
      booking.created_at,
      booking.updated_at,
    )
    .run();

  const saved = await getBookingWithDriver(context.env.DB, booking.id);

  return json(
    {
      booking: serializeBooking(saved ?? booking),
      clashes: clashes.map(serializeBooking),
    },
    201,
  );
}
