const IST = 'Asia/Kolkata';

export function indiaDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: IST,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: Number(lookup.year),
    month: Number(lookup.month),
    day: Number(lookup.day),
    iso: `${lookup.year}-${lookup.month}-${lookup.day}`,
  };
}

export function monthKey(year, month) {
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function parseMonthParam(value, fallback) {
  const match = typeof value === 'string' ? value.match(/^(\d{4})-(\d{2})$/) : null;
  if (!match) return fallback;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (!Number.isInteger(year) || month < 1 || month > 12) return fallback;
  return { year, month };
}

export function shiftMonth(year, month, delta) {
  const date = new Date(Date.UTC(year, month - 1 + delta, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

export function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function monthBounds(year, month) {
  const last = daysInMonth(year, month);
  const mm = String(month).padStart(2, '0');
  const from = `${year}-${mm}-01`;
  const to = `${year}-${mm}-${String(last).padStart(2, '0')}`;
  return {
    from,
    to,
    days: Array.from({ length: last }, (_, index) => `${year}-${mm}-${String(index + 1).padStart(2, '0')}`),
  };
}

export function formatMonthTitle(year, month) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function weekdayLabel(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function dayNumber(isoDate) {
  return String(Number(isoDate.slice(8, 10)));
}

function formatDateLabel(date) {
  if (!date) return '';
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function formatTimeLabel(time) {
  if (!time) return '';
  const hhmm = time.slice(0, 5);
  const seconds = time.slice(6, 8);
  return seconds && seconds !== '00' ? time.slice(0, 8) : hhmm;
}

export function formatBookingInstant(date, time) {
  const dateLabel = formatDateLabel(date);
  const timeLabel = formatTimeLabel(time);
  if (!dateLabel) return timeLabel;
  return timeLabel ? `${dateLabel}, ${timeLabel}` : dateLabel;
}

export function formatBookingRange(booking) {
  return `${formatBookingInstant(booking.start_date, booking.start_time)} – ${formatBookingInstant(booking.end_date, booking.end_time)}`;
}

export function clipBookingToMonth(booking, from, to) {
  if (!booking?.start_date || !booking?.end_date) return null;
  const start = booking.start_date < from ? from : booking.start_date;
  const end = booking.end_date > to ? to : booking.end_date;
  if (start > to || end < from) return null;
  return { start, end };
}

export function assignLanes(bookings, from, to) {
  const items = bookings
    .map((booking) => {
      const clip = clipBookingToMonth(booking, from, to);
      return clip ? { booking, ...clip } : null;
    })
    .filter(Boolean)
    .sort((left, right) => {
      if (left.start !== right.start) return left.start < right.start ? -1 : 1;
      if (left.booking.start_at !== right.booking.start_at) {
        return left.booking.start_at < right.booking.start_at ? -1 : 1;
      }
      if (left.booking.created_at !== right.booking.created_at) {
        return left.booking.created_at < right.booking.created_at ? -1 : 1;
      }
      return left.booking.id < right.booking.id ? -1 : 1;
    });

  const laneEnds = [];
  return items.map((item) => {
    let lane = laneEnds.findIndex((laneEnd) => laneEnd < item.start);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(item.end);
    } else {
      laneEnds[lane] = item.end;
    }
    return { ...item, lane };
  });
}

export function timeInputValue(time) {
  return typeof time === 'string' && time.length >= 5 ? time.slice(0, 5) : '';
}

export function combineDateAndTime(date, time) {
  if (!date || !time) return '';
  const hhmmss = time.length === 5 ? `${time}:00` : time;
  return `${date}T${hhmmss}`;
}

export function isEndOnOrAfterStart(startDate, startTime, endDate, endTime) {
  const startAt = combineDateAndTime(startDate, startTime);
  const endAt = combineDateAndTime(endDate, endTime);
  return Boolean(startAt && endAt && endAt >= startAt);
}

export function dayIndex(isoDate, from) {
  const start = Date.UTC(
    Number(from.slice(0, 4)),
    Number(from.slice(5, 7)) - 1,
    Number(from.slice(8, 10)),
  );
  const current = Date.UTC(
    Number(isoDate.slice(0, 4)),
    Number(isoDate.slice(5, 7)) - 1,
    Number(isoDate.slice(8, 10)),
  );
  return Math.round((current - start) / 86400000);
}
