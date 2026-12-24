import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { staffApi } from './api';
import {
  assignLanes,
  dayIndex,
  dayNumber,
  formatBookingInstant,
  formatBookingRange,
  formatMonthTitle,
  indiaDateParts,
  monthBounds,
  monthKey,
  parseMonthParam,
  shiftMonth,
  weekdayLabel,
} from './calendar';
import { vehicleImage } from './vehicleImages';

const BookingPanel = ({ booking, vehicle, clashes, onClose }) => {
  useEffect(() => {
    if (!booking) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  return (
    <div className="staffBookingPanel" role="dialog" aria-modal="true" aria-labelledby="booking-open-title">
      <button className="staffBookingPanel__backdrop" type="button" onClick={onClose} aria-label="Close booking" />
      <section className="staffBookingPanel__card" id="booking-open-panel" data-open-booking={booking.id}>
        <p className="staffCard__eyebrow">Booking</p>
        <h2 id="booking-open-title">{booking.customer_name}</h2>
        <dl className="staffBookingPanel__meta">
          <div>
            <dt>Car</dt>
            <dd>
              {vehicle ? `${vehicle.model} · ${vehicle.plate}` : booking.vehicle_id}
            </dd>
          </div>
          <div>
            <dt>Starts</dt>
            <dd>{formatBookingInstant(booking.start_date, booking.start_time)}</dd>
          </div>
          <div>
            <dt>Ends</dt>
            <dd>{formatBookingInstant(booking.end_date, booking.end_time)}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</dd>
          </div>
          {booking.customer_phone ? (
            <div>
              <dt>Phone</dt>
              <dd>{booking.customer_phone}</dd>
            </div>
          ) : null}
        </dl>
        {booking.status === 'confirmed' && booking.clashes?.length ? (
          <p className="staffCalendar__clashNote">
            This booking clashes with {booking.clashes.length} other confirmed booking
            {booking.clashes.length === 1 ? '' : 's'} on the same car
            {booking.clash_later ? '. It was created later.' : '.'}
          </p>
        ) : null}
        {clashes.length ? (
          <ul className="staffBookingPanel__clashes">
            {clashes.map((other) => (
              <li key={other.id}>
                {other.customer_name}: {formatBookingRange(other)}
              </li>
            ))}
          </ul>
        ) : null}
        <p className="staffBookingPanel__later">
          Adding, editing, and cancelling a booking from this panel comes in a later task. This
          calendar is read-only for now.
        </p>
        <button className="staffButton" type="button" onClick={onClose}>
          Close
        </button>
      </section>
    </div>
  );
};

const StaffHome = () => {
  const today = useMemo(() => indiaDateParts(), []);
  const [searchParams, setSearchParams] = useSearchParams();
  const month = parseMonthParam(searchParams.get('month'), { year: today.year, month: today.month });
  const bounds = monthBounds(month.year, month.month);
  const requestKey = `${bounds.from}:${bounds.to}`;
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [loadedKey, setLoadedKey] = useState('');
  const [openId, setOpenId] = useState(null);
  const loading = loadedKey !== requestKey;
  const scrollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      staffApi.listVehicles(),
      staffApi.listBookings({ from: bounds.from, to: bounds.to }),
    ])
      .then(([vehicleData, bookingData]) => {
        if (cancelled) return;
        setVehicles(vehicleData.vehicles ?? []);
        setBookings(bookingData.bookings ?? []);
        setError('');
        setLoadedKey(requestKey);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401) {
          window.location.assign('/staff/login');
          return;
        }
        setError(err.message || 'Could not load the calendar');
        setLoadedKey(requestKey);
      });

    return () => {
      cancelled = true;
    };
  }, [bounds.from, bounds.to, requestKey]);

  useEffect(() => {
    if (loading || error) return;
    const scroller = scrollRef.current;
    if (!scroller) return;
    const todayHead = scroller.querySelector('.staffCalendar__dayHead.is-today');
    if (!todayHead) {
      scroller.scrollLeft = 0;
      return;
    }
    const carCol = scroller.querySelector('.staffCalendar__corner');
    const offset = (carCol?.offsetWidth ?? 0) + 8;
    scroller.scrollLeft = Math.max(0, todayHead.offsetLeft - offset);
  }, [loading, error, month.year, month.month, today.iso]);

  const bookingsByVehicle = useMemo(() => {
    const grouped = new Map();
    for (const booking of bookings) {
      const list = grouped.get(booking.vehicle_id) ?? [];
      list.push(booking);
      grouped.set(booking.vehicle_id, list);
    }
    return grouped;
  }, [bookings]);

  const confirmedCount = bookings.filter((booking) => booking.status === 'confirmed').length;
  const cancelledCount = bookings.filter((booking) => booking.status === 'cancelled').length;
  const clashCount = bookings.filter(
    (booking) => booking.status === 'confirmed' && booking.clashes?.length,
  ).length;

  const openBooking = bookings.find((booking) => booking.id === openId) ?? null;
  const openVehicle = vehicles.find((vehicle) => vehicle.id === openBooking?.vehicle_id) ?? null;
  const openClashes = openBooking
    ? bookings.filter((booking) => openBooking.clashes?.includes(booking.id))
    : [];

  const goToMonth = (next) => {
    setOpenId(null);
    setSearchParams({ month: monthKey(next.year, next.month) });
  };

  return (
    <div className="staffCalendar">
      <header className="staffCalendar__intro">
        <p className="staffCard__eyebrow">Staff calendar</p>
        <div className="staffCalendar__titleRow">
          <h1>{formatMonthTitle(month.year, month.month)}</h1>
          <div className="staffCalendar__nav">
            <button
              className="staffButton staffButton--ghost"
              type="button"
              onClick={() => goToMonth(shiftMonth(month.year, month.month, -1))}
            >
              Previous month
            </button>
            <button
              className="staffButton staffButton--ghost"
              type="button"
              onClick={() => goToMonth({ year: today.year, month: today.month })}
            >
              This month
            </button>
            <button
              className="staffButton staffButton--ghost"
              type="button"
              onClick={() => goToMonth(shiftMonth(month.year, month.month, 1))}
            >
              Next month
            </button>
          </div>
        </div>
        <p className="staffCard__lead">
          Each row is one car. Booked spans show the customer and the start and end date and time.
          Clashing bookings on the same car are highlighted, and the later-created booking is marked.
        </p>
        <ul className="staffCalendar__legend">
          <li>
            <span className="staffCalendar__swatch staffCalendar__swatch--booked" /> Booked
          </li>
          <li>
            <span className="staffCalendar__swatch staffCalendar__swatch--clash" /> Clash
          </li>
          <li>
            <span className="staffCalendar__swatch staffCalendar__swatch--later" /> Later booking
          </li>
          <li>
            <span className="staffCalendar__swatch staffCalendar__swatch--cancelled" /> Cancelled
            history
          </li>
        </ul>
        <p className="staffCalendar__counts">
          {confirmedCount} booked
          {cancelledCount ? ` · ${cancelledCount} cancelled in history` : ''}
          {clashCount ? ` · ${clashCount} clashing` : ''}
        </p>
      </header>

      {!loading && error ? <p className="staffError">{error}</p> : null}
      {loading ? <p className="staffPage__status">Loading calendar…</p> : null}

      {!loading && !error ? (
        <div className="staffCalendar__scroll" ref={scrollRef}>
          <div
            className="staffCalendar__grid"
            style={{ '--staff-day-count': String(bounds.days.length) }}
          >
            <div className="staffCalendar__corner">Cars</div>
            {bounds.days.map((day) => (
              <div
                key={day}
                className={`staffCalendar__dayHead${day === today.iso ? ' is-today' : ''}`}
              >
                <span>{weekdayLabel(day)}</span>
                <strong>{dayNumber(day)}</strong>
              </div>
            ))}

            {vehicles.map((vehicle) => {
              const image = vehicleImage(vehicle.image_key, vehicle.model);
              const vehicleBookings = bookingsByVehicle.get(vehicle.id) ?? [];
              const lanes = assignLanes(vehicleBookings, bounds.from, bounds.to);
              const laneCount = Math.max(1, ...lanes.map((item) => item.lane + 1), 1);

              return (
                <div className="staffCalendar__row" key={vehicle.id}>
                  <div className="staffCalendar__car">
                    <img src={image.src} alt={image.alt} />
                    <p className="staffCalendar__model">
                      {vehicle.model}
                      <span>{vehicle.seats_label}</span>
                    </p>
                    <p className="staffCalendar__plate">{vehicle.plate}</p>
                  </div>
                  <div
                    className="staffCalendar__track"
                    style={{ '--staff-lane-count': String(laneCount) }}
                  >
                    <div className="staffCalendar__days" aria-hidden="true">
                      {bounds.days.map((day) => (
                        <span
                          key={day}
                          className={`staffCalendar__dayCell${day === today.iso ? ' is-today' : ''}`}
                        />
                      ))}
                    </div>
                    {lanes.length === 0 ? (
                      <p className="staffCalendar__free">Free this month</p>
                    ) : (
                      lanes.map(({ booking, start, end, lane }) => {
                        const startCol = dayIndex(start, bounds.from) + 1;
                        const endCol = dayIndex(end, bounds.from) + 2;
                        const cancelled = booking.status === 'cancelled';
                        const clashing = !cancelled && booking.clashes?.length > 0;
                        const later = clashing && booking.clash_later;
                        const className = [
                          'staffCalendar__span',
                          cancelled ? 'is-cancelled' : 'is-booked',
                          clashing ? 'is-clash' : '',
                          later ? 'is-later' : '',
                        ]
                          .filter(Boolean)
                          .join(' ');

                        return (
                          <button
                            key={booking.id}
                            type="button"
                            className={className}
                            style={{
                              gridColumn: `${startCol} / ${endCol}`,
                              gridRow: String(lane + 1),
                            }}
                            data-booking-id={booking.id}
                            data-open-booking={booking.id}
                            onClick={() => setOpenId(booking.id)}
                          >
                            <span className="staffCalendar__customer">
                              {booking.customer_name}
                              {cancelled ? ' · Cancelled' : ''}
                              {later ? ' · Later booking' : clashing ? ' · Clash' : ''}
                            </span>
                            <span className="staffCalendar__when">
                              Starts {formatBookingInstant(booking.start_date, booking.start_time)}
                            </span>
                            <span className="staffCalendar__when">
                              Ends {formatBookingInstant(booking.end_date, booking.end_time)}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <BookingPanel
        booking={openBooking}
        vehicle={openVehicle}
        clashes={openClashes}
        onClose={() => setOpenId(null)}
      />
    </div>
  );
};

export default StaffHome;
