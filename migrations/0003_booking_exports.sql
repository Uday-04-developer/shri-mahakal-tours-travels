-- Record each full booking CSV export so previous-year delete can require a backup.
-- Nothing in this table deletes bookings automatically.

CREATE TABLE staff_booking_exports (
  id TEXT PRIMARY KEY,
  exported_by TEXT NOT NULL REFERENCES staff_users(id),
  exported_at TEXT NOT NULL,
  booking_count INTEGER NOT NULL,
  fingerprint TEXT NOT NULL
);

CREATE INDEX idx_staff_booking_exports_exported_at ON staff_booking_exports (exported_at);
