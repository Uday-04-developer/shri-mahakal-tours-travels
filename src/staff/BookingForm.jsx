import { useEffect, useId, useMemo, useState } from 'react';
import { staffApi } from './api';
import {
  formatBookingInstant,
  formatBookingRange,
  indiaDateParts,
  isEndOnOrAfterStart,
  timeInputValue,
} from './calendar';
import DriverPicker from './DriverPicker';
import { driverLabel } from './phone';

const emptyValues = (vehicleId, isoDate) => ({
  vehicle_id: vehicleId || '',
  start_date: isoDate,
  start_time: '09:00',
  end_date: isoDate,
  end_time: '18:00',
  customer_name: '',
  customer_phone: '',
  pickup: '',
  destination: '',
  notes: '',
  driver_id: '',
});

const valuesFromBooking = (booking) => ({
  vehicle_id: booking.vehicle_id,
  start_date: booking.start_date,
  start_time: timeInputValue(booking.start_time),
  end_date: booking.end_date,
  end_time: timeInputValue(booking.end_time),
  customer_name: booking.customer_name ?? '',
  customer_phone: booking.customer_phone ?? '',
  pickup: booking.pickup ?? '',
  destination: booking.destination ?? '',
  notes: booking.notes ?? '',
  driver_id: booking.driver_id ?? '',
});

const payloadFromValues = (values, acknowledgeClash) => ({
  vehicle_id: values.vehicle_id,
  start_date: values.start_date,
  start_time: values.start_time,
  end_date: values.end_date,
  end_time: values.end_time,
  customer_name: values.customer_name.trim(),
  customer_phone: values.customer_phone.trim(),
  pickup: values.pickup.trim(),
  destination: values.destination.trim(),
  notes: values.notes.trim(),
  driver_id: values.driver_id || null,
  ...(acknowledgeClash ? { acknowledge_clash: true } : {}),
});

const BookingForm = ({ mode, booking, vehicles, initialVehicleId, onClose, onSaved }) => {
  const titleId = useId();
  const today = indiaDateParts();
  const readOnly = mode === 'view';
  const [values, setValues] = useState(() =>
    booking ? valuesFromBooking(booking) : emptyValues(initialVehicleId, today.iso),
  );
  const [clashResult, setClashResult] = useState({ key: '', clashes: [] });
  const [acknowledgeClash, setAcknowledgeClash] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    if (readOnly) return undefined;
    let cancelled = false;
    staffApi
      .listDrivers({ includeInactive: true })
      .then((data) => {
        if (!cancelled) setDrivers(data.drivers ?? []);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401) {
          window.location.assign('/staff/login');
          return;
        }
        setError(err.message || 'Could not load drivers');
      });
    return () => {
      cancelled = true;
    };
  }, [readOnly]);

  const pickerDrivers = useMemo(() => {
    const selectedId = values.driver_id;
    return drivers.filter((driver) => driver.active === 1 || driver.id === selectedId);
  }, [drivers, values.driver_id]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const rangeReady =
    Boolean(values.vehicle_id && values.start_date && values.start_time && values.end_date && values.end_time);
  const rangeValid = isEndOnOrAfterStart(
    values.start_date,
    values.start_time,
    values.end_date,
    values.end_time,
  );
  const clashQueryKey =
    !readOnly && rangeReady && rangeValid
      ? [
          values.vehicle_id,
          values.start_date,
          values.start_time,
          values.end_date,
          values.end_time,
          booking?.id || '',
        ].join('|')
      : '';
  const clashes = clashQueryKey && clashResult.key === clashQueryKey ? clashResult.clashes : [];
  const checkingClashes = Boolean(clashQueryKey) && clashResult.key !== clashQueryKey;

  useEffect(() => {
    if (!clashQueryKey) return undefined;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      staffApi
        .listClashes({
          vehicleId: values.vehicle_id,
          startDate: values.start_date,
          startTime: values.start_time,
          endDate: values.end_date,
          endTime: values.end_time,
          excludeId: booking?.id,
        })
        .then((data) => {
          if (cancelled) return;
          setClashResult({ key: clashQueryKey, clashes: data.clashes ?? [] });
        })
        .catch((err) => {
          if (cancelled) return;
          if (err.status === 401) {
            window.location.assign('/staff/login');
            return;
          }
          setClashResult({ key: clashQueryKey, clashes: [] });
          setError(err.message || 'Could not check for clashes');
        });
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    clashQueryKey,
    values.vehicle_id,
    values.start_date,
    values.start_time,
    values.end_date,
    values.end_time,
    booking?.id,
  ]);

  const setField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (['vehicle_id', 'start_date', 'start_time', 'end_date', 'end_time'].includes(name)) {
      setAcknowledgeClash(false);
    }
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (readOnly) return;

    if (!values.vehicle_id) {
      setError('Choose a car');
      return;
    }
    if (!values.customer_name.trim() || !values.customer_phone.trim()) {
      setError('Customer name and phone are required');
      return;
    }
    if (!rangeReady) {
      setError('Start and end each need a date and a time');
      return;
    }
    if (!rangeValid) {
      return;
    }
    if (clashes.length && !acknowledgeClash) {
      setError('This booking clashes. Tick “I understand this clashes” to save it.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const body = payloadFromValues(values, clashes.length > 0 && acknowledgeClash);
      const data =
        mode === 'edit'
          ? await staffApi.updateBooking(booking.id, body)
          : await staffApi.createBooking(body);
      onSaved(data.booking);
    } catch (err) {
      if (err.status === 401) {
        window.location.assign('/staff/login');
        return;
      }
      if (err.status === 409 && err.data?.clashes) {
        setClashResult({ key: clashQueryKey, clashes: err.data.clashes });
        setAcknowledgeClash(false);
      }
      setError(err.message || 'Could not save the booking');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!booking?.id) return;
    setSubmitting(true);
    setError('');
    try {
      const data = await staffApi.updateBooking(booking.id, { status: 'cancelled' });
      onSaved(data.booking);
    } catch (err) {
      if (err.status === 401) {
        window.location.assign('/staff/login');
        return;
      }
      setError(err.message || 'Could not cancel the booking');
    } finally {
      setSubmitting(false);
    }
  };

  const title =
    mode === 'create' ? 'Add booking' : mode === 'edit' ? 'Edit booking' : booking?.customer_name || 'Booking';
  const vehicle = vehicles.find((item) => item.id === (booking?.vehicle_id || values.vehicle_id));

  return (
    <div className="staffBookingPanel" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button className="staffBookingPanel__backdrop" type="button" onClick={onClose} aria-label="Close booking" />
      <section
        className="staffBookingPanel__card"
        id="booking-open-panel"
        data-open-booking={booking?.id || 'new'}
        data-booking-mode={mode}
      >
        <p className="staffCard__eyebrow">{mode === 'create' ? 'New booking' : 'Booking'}</p>
        <h2 id={titleId}>{title}</h2>

        {readOnly ? (
          <>
            <dl className="staffBookingPanel__meta">
              <div>
                <dt>Car</dt>
                <dd>{vehicle ? `${vehicle.model} · ${vehicle.plate}` : booking.vehicle_id}</dd>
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
                <dd>Cancelled</dd>
              </div>
              <div>
                <dt>Customer</dt>
                <dd>
                  {booking.customer_name}
                  {booking.customer_phone ? ` · ${booking.customer_phone}` : ''}
                </dd>
              </div>
              {booking.pickup ? (
                <div>
                  <dt>Pickup</dt>
                  <dd>{booking.pickup}</dd>
                </div>
              ) : null}
              {booking.destination ? (
                <div>
                  <dt>Destination</dt>
                  <dd>{booking.destination}</dd>
                </div>
              ) : null}
              {booking.notes ? (
                <div>
                  <dt>Notes</dt>
                  <dd>{booking.notes}</dd>
                </div>
              ) : null}
              <div>
                <dt>Driver</dt>
                <dd>
                  {booking.driver_name
                    ? driverLabel({ name: booking.driver_name, phone: booking.driver_phone })
                    : 'No driver'}
                </dd>
              </div>
            </dl>
            <p className="staffBookingPanel__later">
              This cancelled booking stays in history and no longer counts as booked.
            </p>
            <button className="staffButton" type="button" onClick={onClose}>
              Close
            </button>
          </>
        ) : (
          <form className="staffForm staffBookingForm" onSubmit={handleSubmit}>
            <label>
              Car
              <select
                name="vehicle_id"
                value={values.vehicle_id}
                onChange={(event) => setField('vehicle_id', event.target.value)}
                required
              >
                <option value="">Choose a car</option>
                {vehicles.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.model} · {item.plate}
                  </option>
                ))}
              </select>
            </label>

            <div className="staffBookingForm__pair">
              <label>
                Start date
                <input
                  type="date"
                  name="start_date"
                  value={values.start_date}
                  onChange={(event) => setField('start_date', event.target.value)}
                  required
                />
              </label>
              <label>
                Start time
                <input
                  type="time"
                  name="start_time"
                  value={values.start_time}
                  onChange={(event) => setField('start_time', event.target.value)}
                  required
                />
              </label>
            </div>

            <div className="staffBookingForm__pair">
              <label>
                End date
                <input
                  type="date"
                  name="end_date"
                  value={values.end_date}
                  onChange={(event) => setField('end_date', event.target.value)}
                  required
                />
              </label>
              <label>
                End time
                <input
                  type="time"
                  name="end_time"
                  value={values.end_time}
                  onChange={(event) => setField('end_time', event.target.value)}
                  required
                />
              </label>
            </div>
            <p className="staffBookingForm__hint">
              Trip start and trip end each include a date and a time. You can change the end time on an
              existing booking.
            </p>

            {rangeReady && !rangeValid ? (
              <p className="staffError">End datetime must be on or after start datetime.</p>
            ) : null}

            <label>
              Customer name
              <input
                type="text"
                name="customer_name"
                autoComplete="name"
                value={values.customer_name}
                onChange={(event) => setField('customer_name', event.target.value)}
                required
              />
            </label>
            <label>
              Customer phone
              <input
                type="tel"
                name="customer_phone"
                autoComplete="tel"
                value={values.customer_phone}
                onChange={(event) => setField('customer_phone', event.target.value)}
                required
              />
            </label>
            <label>
              Pickup <span className="staffBookingForm__optional">optional</span>
              <input
                type="text"
                name="pickup"
                value={values.pickup}
                onChange={(event) => setField('pickup', event.target.value)}
              />
            </label>
            <label>
              Destination <span className="staffBookingForm__optional">optional</span>
              <input
                type="text"
                name="destination"
                value={values.destination}
                onChange={(event) => setField('destination', event.target.value)}
              />
            </label>
            <label>
              Notes <span className="staffBookingForm__optional">optional</span>
              <textarea
                name="notes"
                rows={3}
                value={values.notes}
                onChange={(event) => setField('notes', event.target.value)}
              />
            </label>

            <DriverPicker
              drivers={pickerDrivers}
              value={values.driver_id}
              onChange={(driverId) => setField('driver_id', driverId)}
              onAddDriver={async ({ name, phone }) => {
                try {
                  const data = await staffApi.createDriver({ name, phone });
                  setDrivers((current) => {
                    const next = current.filter((driver) => driver.id !== data.driver.id);
                    return [...next, data.driver].sort((a, b) => a.name.localeCompare(b.name));
                  });
                  return data.driver;
                } catch (err) {
                  if (err.status === 401) {
                    window.location.assign('/staff/login');
                  }
                  throw err;
                }
              }}
            />

            {checkingClashes ? <p className="staffBookingForm__hint">Checking this car for clashes…</p> : null}

            {clashes.length ? (
              <div className="staffClashBox" role="status">
                <p className="staffCalendar__clashNote">
                  This car already has {clashes.length} overlapping confirmed booking
                  {clashes.length === 1 ? '' : 's'}. Overlaps are allowed, but staff must confirm the clash.
                </p>
                <ul className="staffBookingPanel__clashes">
                  {clashes.map((other) => (
                    <li key={other.id}>
                      {other.customer_name}: {formatBookingRange(other)}
                    </li>
                  ))}
                </ul>
                <label className="staffBookingForm__check">
                  <input
                    type="checkbox"
                    name="acknowledge_clash"
                    checked={acknowledgeClash}
                    onChange={(event) => setAcknowledgeClash(event.target.checked)}
                  />
                  I understand this clashes
                </label>
              </div>
            ) : null}

            {error ? <p className="staffError">{error}</p> : null}

            <div className="staffBookingForm__actions">
              <button
                className="staffButton"
                type="submit"
                disabled={
                  submitting ||
                  checkingClashes ||
                  !rangeValid ||
                  (clashes.length > 0 && !acknowledgeClash)
                }
              >
                {submitting ? 'Saving…' : mode === 'edit' ? 'Save changes' : 'Save booking'}
              </button>
              <button className="staffButton staffButton--ghost" type="button" onClick={onClose} disabled={submitting}>
                Close
              </button>
            </div>

            {mode === 'edit' ? (
              <div className="staffBookingForm__cancel">
                {confirmCancel ? (
                  <>
                    <p>
                      Cancel this booking? It stays on the calendar as history and no longer counts as
                      booked.
                    </p>
                    <div className="staffBookingForm__actions">
                      <button
                        className="staffButton"
                        type="button"
                        onClick={handleCancelBooking}
                        disabled={submitting}
                      >
                        {submitting ? 'Cancelling…' : 'Confirm cancel'}
                      </button>
                      <button
                        className="staffButton staffButton--ghost"
                        type="button"
                        onClick={() => setConfirmCancel(false)}
                        disabled={submitting}
                      >
                        Keep booking
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    className="staffButton staffButton--ghost"
                    type="button"
                    onClick={() => setConfirmCancel(true)}
                    disabled={submitting}
                  >
                    Cancel booking
                  </button>
                )}
              </div>
            ) : null}
          </form>
        )}
      </section>
    </div>
  );
};

export default BookingForm;
