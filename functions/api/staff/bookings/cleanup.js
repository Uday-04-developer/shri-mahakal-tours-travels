import { requireOwner } from '../../../_lib/auth.js';
import { exportCoversCurrentBookings } from '../../../_lib/exports.js';
import { error, json, readJson } from '../../../_lib/http.js';
import {
  PREVIOUS_YEAR_BOOKING_SQL,
  previousYearBinds,
  previousYearWindow,
} from '../../../_lib/year.js';

async function previousYearCount(db, window) {
  const row = await db
    .prepare(`SELECT COUNT(*) AS count FROM bookings WHERE ${PREVIOUS_YEAR_BOOKING_SQL}`)
    .bind(...previousYearBinds(window))
    .first();
  return Number(row?.count ?? 0);
}

async function spanningCount(db, window) {
  const row = await db
    .prepare(
      `SELECT COUNT(*) AS count FROM bookings
       WHERE start_at >= ? AND start_at < ? AND end_at >= ?`,
    )
    .bind(window.previousYearStart, window.currentYearStart, window.currentYearStart)
    .first();
  return Number(row?.count ?? 0);
}

async function cleanupStatus(db) {
  const window = previousYearWindow();
  const [{ covers, latest, current }, previousYearBookings, spanningBookings] = await Promise.all([
    exportCoversCurrentBookings(db),
    previousYearCount(db, window),
    spanningCount(db, window),
  ]);

  return {
    current_year: window.currentYear,
    previous_year: window.previousYear,
    previous_year_bookings: previousYearBookings,
    spanning_into_current_year: spanningBookings,
    total_bookings: current.bookingCount,
    export_required: !covers,
    last_export_at: latest?.exported_at ?? null,
    last_export_booking_count: latest ? Number(latest.booking_count) : null,
  };
}

export async function onRequestGet(context) {
  const denied = requireOwner(context.data.user);
  if (denied) return denied;
  return json(await cleanupStatus(context.env.DB));
}

export async function onRequestPost(context) {
  const denied = requireOwner(context.data.user);
  if (denied) return denied;

  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const window = previousYearWindow();
  const requestedYear = Number(parsed.body.year);
  if (parsed.body.confirm !== true) {
    return error('Confirm that you want to delete previous-year bookings');
  }
  if (requestedYear !== window.previousYear) {
    return error(`Only ${window.previousYear} bookings can be deleted in ${window.currentYear}`);
  }

  const status = await cleanupStatus(context.env.DB);
  if (status.export_required) {
    return error('Export all bookings as CSV before deleting previous-year bookings', 409, status);
  }

  const result = await context.env.DB.prepare(
    `DELETE FROM bookings WHERE ${PREVIOUS_YEAR_BOOKING_SQL}`,
  )
    .bind(...previousYearBinds(window))
    .run();

  const deleted = Number(result?.meta?.changes ?? 0);
  return json({
    ...(await cleanupStatus(context.env.DB)),
    deleted,
    deleted_year: window.previousYear,
  });
}
