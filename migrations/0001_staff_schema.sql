-- Staff car-booking calendar.
-- Booking start/end are India-local wall times stored as ISO-8601 TEXT:
--   YYYY-MM-DDTHH:MM:SS
-- Same-car overlapping confirmed bookings are allowed.

CREATE TABLE vehicles (
  id TEXT PRIMARY KEY,
  model TEXT NOT NULL,
  plate TEXT NOT NULL UNIQUE,
  seats_label TEXT NOT NULL,
  image_key TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE drivers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  created_at TEXT NOT NULL
);

CREATE TABLE staff_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner', 'staff')),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  created_at TEXT NOT NULL
);

CREATE TABLE staff_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES staff_users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles(id),
  start_at TEXT NOT NULL,
  end_at TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  pickup TEXT,
  destination TEXT,
  notes TEXT,
  driver_id TEXT REFERENCES drivers(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  created_by TEXT NOT NULL REFERENCES staff_users(id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (end_at >= start_at)
);

CREATE INDEX idx_vehicles_active_sort ON vehicles (active, sort_order);
CREATE INDEX idx_drivers_active_name ON drivers (active, name);
CREATE INDEX idx_staff_sessions_user ON staff_sessions (user_id);
CREATE INDEX idx_staff_sessions_expires ON staff_sessions (expires_at);
CREATE INDEX idx_bookings_vehicle_span ON bookings (vehicle_id, start_at, end_at);
CREATE INDEX idx_bookings_status ON bookings (status);
CREATE INDEX idx_bookings_driver ON bookings (driver_id);
