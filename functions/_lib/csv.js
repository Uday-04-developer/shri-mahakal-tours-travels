import { splitDateTime } from './datetime.js';

export const BOOKING_CSV_HEADERS = [
  'id',
  'plate',
  'model',
  'start_date',
  'start_time',
  'end_date',
  'end_time',
  'start_at',
  'end_at',
  'customer_name',
  'customer_phone',
  'pickup',
  'destination',
  'notes',
  'driver_name',
  'driver_phone',
  'status',
  'created_by_email',
  'created_at',
  'updated_at',
];

export function csvCell(value) {
  if (value === null || value === undefined) return '';
  const text = String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

export function bookingCsvRow(row) {
  const start = splitDateTime(row.start_at);
  const end = splitDateTime(row.end_at);
  return [
    row.id,
    row.plate,
    row.model,
    start.date,
    start.time,
    end.date,
    end.time,
    start.at,
    end.at,
    row.customer_name,
    row.customer_phone,
    row.pickup,
    row.destination,
    row.notes,
    row.driver_name,
    row.driver_phone,
    row.status,
    row.created_by_email,
    row.created_at,
    row.updated_at,
  ]
    .map(csvCell)
    .join(',');
}

export function bookingsToCsv(rows) {
  const lines = [BOOKING_CSV_HEADERS.join(','), ...rows.map(bookingCsvRow)];
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

export const EXPORT_BOOKINGS_SQL = `SELECT
    b.id,
    b.start_at,
    b.end_at,
    b.customer_name,
    b.customer_phone,
    b.pickup,
    b.destination,
    b.notes,
    b.status,
    b.created_at,
    b.updated_at,
    v.plate,
    v.model,
    d.name AS driver_name,
    d.phone AS driver_phone,
    u.email AS created_by_email
  FROM bookings b
  JOIN vehicles v ON v.id = b.vehicle_id
  LEFT JOIN drivers d ON d.id = b.driver_id
  LEFT JOIN staff_users u ON u.id = b.created_by
  ORDER BY b.start_at ASC, b.created_at ASC, b.id ASC`;
