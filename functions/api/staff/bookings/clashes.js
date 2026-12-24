import { findClashes, serializeBooking } from '../../../_lib/bookings.js';
import { isEndOnOrAfterStart, resolveBookingInstant } from '../../../_lib/datetime.js';
import { error, json, trimString } from '../../../_lib/http.js';

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const vehicleId = trimString(url.searchParams.get('vehicle_id') || '');
  const excludeId = trimString(url.searchParams.get('exclude_id') || '') || null;
  const startAt = resolveBookingInstant(
    {
      start_at: url.searchParams.get('start_at'),
      start_date: url.searchParams.get('start_date'),
      start_time: url.searchParams.get('start_time'),
    },
    'start',
  );
  const endAt = resolveBookingInstant(
    {
      end_at: url.searchParams.get('end_at'),
      end_date: url.searchParams.get('end_date'),
      end_time: url.searchParams.get('end_time'),
    },
    'end',
  );

  if (!vehicleId) return error('vehicle_id is required');
  if (!startAt) return error('Start date and time are required');
  if (!endAt) return error('End date and time are required');
  if (!isEndOnOrAfterStart(startAt, endAt)) {
    return error('End datetime must be on or after start datetime');
  }

  const clashes = await findClashes(context.env.DB, {
    vehicleId,
    startAt,
    endAt,
    excludeId,
  });

  return json({ clashes: clashes.map(serializeBooking) });
}
