const INDIA_TZ = 'Asia/Kolkata';

export function indiaCalendarYear(date = new Date()) {
  const year = new Intl.DateTimeFormat('en-GB', {
    timeZone: INDIA_TZ,
    year: 'numeric',
  }).format(date);
  return Number(year);
}

export function indiaCalendarDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: INDIA_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${lookup.year}-${lookup.month}-${lookup.day}`;
}

export function previousYearWindow(currentYear = indiaCalendarYear()) {
  const previousYear = currentYear - 1;
  return {
    currentYear,
    previousYear,
    previousYearStart: `${previousYear}-01-01T00:00:00`,
    currentYearStart: `${currentYear}-01-01T00:00:00`,
  };
}

// Previous-year bookings are trips that start in the previous calendar year
// and finish before the current year begins. Trips that continue into the
// current year stay, so the current year calendar is left intact.
export const PREVIOUS_YEAR_BOOKING_SQL = `start_at >= ? AND start_at < ? AND end_at < ?`;

export function previousYearBinds(window) {
  return [window.previousYearStart, window.currentYearStart, window.currentYearStart];
}
