async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function fingerprintFromBookings(rows) {
  const sorted = [...rows].sort((left, right) => {
    if (left.id === right.id) return 0;
    return left.id < right.id ? -1 : 1;
  });
  const payload = sorted.map((row) => `${row.id}:${row.updated_at}`).join('\n');
  return {
    bookingCount: sorted.length,
    fingerprint: await sha256Hex(payload),
  };
}

export async function bookingFingerprint(db) {
  const { results } = await db.prepare('SELECT id, updated_at FROM bookings ORDER BY id ASC').run();
  return fingerprintFromBookings(results ?? []);
}

export async function latestBookingExport(db) {
  return db
    .prepare(
      `SELECT id, exported_by, exported_at, booking_count, fingerprint
       FROM staff_booking_exports
       ORDER BY exported_at DESC, id DESC
       LIMIT 1`,
    )
    .first();
}

export async function exportCoversCurrentBookings(db) {
  const current = await bookingFingerprint(db);
  const latest = await latestBookingExport(db);
  const covers =
    Boolean(latest) &&
    latest.fingerprint === current.fingerprint &&
    Number(latest.booking_count) === current.bookingCount;
  return { current, latest, covers };
}
