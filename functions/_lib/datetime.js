const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{2}):(\d{2})(?::(\d{2}))?$/;
const LOCAL_DATETIME_RE =
  /^(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/;
const OFFSET_DATETIME_RE =
  /^(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

function pad(value) {
  return String(value).padStart(2, '0');
}

function isValidDateParts(year, month, day) {
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isValidTime(hour, minute, second) {
  return hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59 && second >= 0 && second <= 59;
}

function formatIndiaLocal(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${lookup.year}-${lookup.month}-${lookup.day}T${lookup.hour}:${lookup.minute}:${lookup.second}`;
}

export function normalizeDateTime(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (!text) return null;

  const offsetMatch = text.match(OFFSET_DATETIME_RE);
  if (offsetMatch) {
    const parsed = new Date(text.includes('T') ? text : text.replace(' ', 'T'));
    if (Number.isNaN(parsed.getTime())) return null;
    return formatIndiaLocal(parsed);
  }

  const localMatch = text.match(LOCAL_DATETIME_RE);
  if (localMatch) {
    const [, date, hour, minute, second = '00'] = localMatch;
    return normalizeDateAndTime(date, `${hour}:${minute}:${second}`);
  }

  return null;
}

export function normalizeDateAndTime(dateValue, timeValue) {
  if (typeof dateValue !== 'string' || typeof timeValue !== 'string') return null;
  const dateMatch = dateValue.trim().match(DATE_RE);
  const timeMatch = timeValue.trim().match(TIME_RE);
  if (!dateMatch || !timeMatch) return null;

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  const second = Number(timeMatch[3] ?? '0');

  if (!isValidDateParts(year, month, day) || !isValidTime(hour, minute, second)) {
    return null;
  }

  return `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}T${pad(hour)}:${pad(minute)}:${pad(second)}`;
}

export function resolveBookingInstant(body, prefix, fallbackAt = null) {
  const combined = body[`${prefix}_at`];
  if (combined !== undefined && combined !== null && combined !== '') {
    return normalizeDateTime(String(combined));
  }

  const date = body[`${prefix}_date`];
  const time = body[`${prefix}_time`];
  if (date !== undefined || time !== undefined) {
    const fallback = fallbackAt ? splitDateTime(fallbackAt) : { date: '', time: '' };
    return normalizeDateAndTime(String(date ?? fallback.date ?? ''), String(time ?? fallback.time ?? ''));
  }

  return fallbackAt ? normalizeDateTime(fallbackAt) : null;
}

export function splitDateTime(value) {
  const normalized = normalizeDateTime(value);
  if (!normalized) {
    return { at: value, date: null, time: null };
  }
  return {
    at: normalized,
    date: normalized.slice(0, 10),
    time: normalized.slice(11, 19),
  };
}

export function isEndOnOrAfterStart(startAt, endAt) {
  return typeof startAt === 'string' && typeof endAt === 'string' && endAt >= startAt;
}
