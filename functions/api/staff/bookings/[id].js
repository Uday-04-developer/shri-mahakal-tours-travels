import { findClashes, serializeBooking } from '../../../_lib/bookings.js';
import { isEndOnOrAfterStart, resolveBookingInstant } from '../../../_lib/datetime.js';
import { error, json, nowIso, optionalText, readJson, trimString } from '../../../_lib/http.js';

async function getBooking(db, id) {
  return db.prepare('SELECT * FROM bookings WHERE id = ?').bind(id).first();
}

export async function onRequestGet(context) {
  const booking = await getBooking(context.env.DB, context.params.id);
  if (!booking) return error('Booking not found', 404);

  const clashes =
    booking.status === 'confirmed'
      ? await findClashes(context.env.DB, {
          vehicleId: booking.vehicle_id,
          startAt: booking.start_at,
          endAt: booking.end_at,
          excludeId: booking.id,
        })
      : [];

  return json({
    booking: serializeBooking(booking),
    clashes: clashes.map(serializeBooking),
  });
}

export async function onRequestPatch(context) {
  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const current = await getBooking(context.env.DB, context.params.id);
  if (!current) return error('Booking not found', 404);

  const body = parsed.body;
  const vehicleId = body.vehicle_id === undefined ? current.vehicle_id : trimString(body.vehicle_id);
  const customerName =
    body.customer_name === undefined ? current.customer_name : trimString(body.customer_name);
  const customerPhone =
    body.customer_phone === undefined ? current.customer_phone : trimString(body.customer_phone);

  const startProvided =
    body.start_at !== undefined || body.start_date !== undefined || body.start_time !== undefined;
  const endProvided =
    body.end_at !== undefined || body.end_date !== undefined || body.end_time !== undefined;

  const startAt = startProvided
    ? resolveBookingInstant(body, 'start', current.start_at)
    : current.start_at;
  const endAt = endProvided ? resolveBookingInstant(body, 'end', current.end_at) : current.end_at;

  const status = body.status === undefined ? current.status : trimString(body.status);
  const driverId = body.driver_id === undefined ? current.driver_id : optionalText(body.driver_id);

  if (!vehicleId) return error('vehicle_id is required');
  if (!customerName) return error('customer_name is required');
  if (!customerPhone) return error('customer_phone is required');
  if (!startAt) return error('Start date and time are required');
  if (!endAt) return error('End date and time are required');
  if (!isEndOnOrAfterStart(startAt, endAt)) {
    return error('End datetime must be on or after start datetime');
  }
  if (status !== 'confirmed' && status !== 'cancelled') {
    return error('status must be confirmed or cancelled');
  }

  const vehicle = await context.env.DB.prepare('SELECT id FROM vehicles WHERE id = ?')
    .bind(vehicleId)
    .first();
  if (!vehicle) return error('Vehicle not found', 404);

  if (driverId) {
    const driver = await context.env.DB.prepare('SELECT id FROM drivers WHERE id = ?')
      .bind(driverId)
      .first();
    if (!driver) return error('Driver not found', 404);
  }

  const clashes =
    status === 'confirmed'
      ? await findClashes(context.env.DB, {
          vehicleId,
          startAt,
          endAt,
          excludeId: current.id,
        })
      : [];
  if (clashes.length && body.acknowledge_clash !== true) {
    return error('This booking clashes with another confirmed booking on the same car', 409, {
      clashes: clashes.map(serializeBooking),
    });
  }

  const updatedAt = nowIso();
  await context.env.DB.prepare(
    `UPDATE bookings SET
      vehicle_id = ?, start_at = ?, end_at = ?, customer_name = ?, customer_phone = ?,
      pickup = ?, destination = ?, notes = ?, driver_id = ?, status = ?, updated_at = ?
     WHERE id = ?`,
  )
    .bind(
      vehicleId,
      startAt,
      endAt,
      customerName,
      customerPhone,
      body.pickup === undefined ? current.pickup : optionalText(body.pickup),
      body.destination === undefined ? current.destination : optionalText(body.destination),
      body.notes === undefined ? current.notes : optionalText(body.notes),
      driverId,
      status,
      updatedAt,
      current.id,
    )
    .run();

  const booking = await getBooking(context.env.DB, current.id);

  return json({
    booking: serializeBooking(booking),
    clashes: clashes.map(serializeBooking),
  });
}
