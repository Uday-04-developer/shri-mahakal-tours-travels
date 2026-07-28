import { useEffect, useMemo, useState } from 'react';
import { buildWhatsAppMessage } from '../../utils/buildWhatsAppMessage';
import { getPrimaryWhatsAppNumber } from '../../config/contact';
import LocationCombobox from './LocationCombobox';
import './EnquiryForm.css';

const PURPOSE_OPTIONS = ['Family', 'Wedding', 'Pilgrimage', 'Corporate', 'Other'];
const AC_OPTIONS = ['Yes', 'No'];

const phoneLooksValid = (value) => {
  const cleaned = String(value ?? '').trim().replace(/\s+/g, '');
  // India-friendly: allow optional leading +, digits only, length range.
  return /^\+?\d{8,15}$/.test(cleaned);
};

/** Local calendar date as YYYY-MM-DD (for <input type="date" min/max). */
const todayDateValue = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const fieldOrder = [
  'pickup-location',
  'destination',
  'departure-date',
  'return-date',
  'passengers',
  'ac-preference',
  'customer-name',
  'customer-phone',
];

const EnquiryForm = ({ vehicle, onRequestClose }) => {
  const vehicleLine = `${vehicle?.category ?? ''}${vehicle?.title ? `: ${vehicle.title}` : ''}`.trim();

  const [journeyType, setJourneyType] = useState('One Way');
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('');
  const [acPreference, setAcPreference] = useState('Yes');
  const [purpose, setPurpose] = useState('');
  const [notes, setNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!formError) return;
    const t = window.setTimeout(() => setFormError(''), 5500);
    return () => window.clearTimeout(t);
  }, [formError]);

  const shouldRequireReturn = journeyType === 'Round Trip';
  const minDeparture = todayDateValue();
  const minReturn = departureDate || minDeparture;

  const whatsappNumber = useMemo(() => getPrimaryWhatsAppNumber(), []);

  const onDepartureChange = (value) => {
    setDepartureDate(value);
    // Keep return coherent when departure moves forward past it.
    if (returnDate && value && returnDate < value) {
      setReturnDate('');
    }
  };

  const validate = () => {
    const nextErrors = {};
    const today = todayDateValue();

    if (!pickupLocation.trim()) nextErrors['pickup-location'] = 'Pickup location is required.';
    if (!destination.trim()) nextErrors['destination'] = 'Destination is required.';

    if (!departureDate) {
      nextErrors['departure-date'] = 'Departure date is required.';
    } else if (departureDate < today) {
      nextErrors['departure-date'] = 'Departure date cannot be in the past.';
    }

    if (shouldRequireReturn) {
      if (!returnDate) {
        nextErrors['return-date'] = 'Return date is required.';
      } else if (departureDate && returnDate < departureDate) {
        nextErrors['return-date'] = 'Return date must be on or after departure.';
      }
    }

    const paxNum = Number(passengers);
    if (!passengers || Number.isNaN(paxNum) || paxNum < 1) {
      nextErrors['passengers'] = 'Enter number of passengers.';
    }

    if (!acPreference) nextErrors['ac-preference'] = 'AC preference is required.';

    if (!customerName.trim()) nextErrors['customer-name'] = 'Your name is required.';
    if (!customerPhone.trim() || !phoneLooksValid(customerPhone)) {
      nextErrors['customer-phone'] = 'Enter a valid phone number.';
    }

    return nextErrors;
  };

  const focusFirstInvalid = (errObj) => {
    const firstId = fieldOrder.find((id) => errObj[id]);
    if (!firstId) return;
    const el = document.getElementById(firstId);
    el?.focus?.();
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(nextErrors);
      return;
    }

    if (!whatsappNumber) {
      setFormError('WhatsApp number is not configured. Please try again later.');
      return;
    }

    const message = buildWhatsAppMessage({
      vehicle: { category: vehicle?.category, title: vehicle?.title },
      journeyType,
      pickupLocation,
      destination,
      departureDate,
      returnDate: shouldRequireReturn ? returnDate : undefined,
      passengers: Number(passengers),
      acPreference,
      purpose,
      customerName,
      customerPhone,
      notes,
      useEmoji: true,
    });

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onRequestClose?.();
  };

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      <div className="enquiry__vehicle">
        <label className="enquiry__label" htmlFor="selected-vehicle">
          Selected Vehicle
        </label>
        <input
          id="selected-vehicle"
          className="enquiry__input"
          type="text"
          value={vehicleLine}
          readOnly
          aria-readonly="true"
        />
      </div>

      <div className="enquiry__fieldset">
        <h3 className="enquiry__legend">Trip Information</h3>

        <div className="enquiry__row">
          <div className="enquiry__field">
            <LocationCombobox
              id="pickup-location"
              label="Pickup Location"
              value={pickupLocation}
              onChange={setPickupLocation}
              placeholder="Enter your pickup location..."
              required
              error={errors['pickup-location']}
              errorId="err-pickup-location"
            />
          </div>

          <div className="enquiry__field">
            <LocationCombobox
              id="destination"
              label="Destination"
              value={destination}
              onChange={setDestination}
              placeholder="Enter your destination..."
              required
              error={errors.destination}
              errorId="err-destination"
            />
          </div>
        </div>

        <div className="enquiry__row">
          <div className="enquiry__field">
            <span className="enquiry__label">Journey Type</span>
            <div className="enquiry__choiceGroup" role="radiogroup" aria-label="Journey Type">
              <label className={`enquiry__radio ${journeyType === 'One Way' ? 'enquiry__radio--active' : ''}`}>
                <input
                  className="enquiry__radioInput"
                  type="radio"
                  name="journey-type"
                  value="One Way"
                  checked={journeyType === 'One Way'}
                  onChange={(e) => setJourneyType(e.target.value)}
                />
                <span>One Way</span>
              </label>
              <label
                className={`enquiry__radio ${journeyType === 'Round Trip' ? 'enquiry__radio--active' : ''}`}
              >
                <input
                  className="enquiry__radioInput"
                  type="radio"
                  name="journey-type"
                  value="Round Trip"
                  checked={journeyType === 'Round Trip'}
                  onChange={(e) => setJourneyType(e.target.value)}
                />
                <span>Round Trip</span>
              </label>
            </div>
          </div>

          <div className="enquiry__field">
            <label className="enquiry__label" htmlFor="departure-date">
              Departure Date
            </label>
            <input
              id="departure-date"
              className="enquiry__input"
              type="date"
              min={minDeparture}
              value={departureDate}
              onChange={(e) => onDepartureChange(e.target.value)}
              aria-invalid={Boolean(errors['departure-date'])}
              required
            />
            {errors['departure-date'] ? (
              <p className="enquiry__error" role="alert">
                {errors['departure-date']}
              </p>
            ) : null}
          </div>
        </div>

        {shouldRequireReturn ? (
          <div className="enquiry__row">
            <div className="enquiry__field">
              <label className="enquiry__label" htmlFor="return-date">
                Return Date
              </label>
              <input
                id="return-date"
                className="enquiry__input"
                type="date"
                min={minReturn}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                aria-invalid={Boolean(errors['return-date'])}
                required
              />
              {errors['return-date'] ? (
                <p className="enquiry__error" role="alert">
                  {errors['return-date']}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="enquiry__row">
          <div className="enquiry__field">
            <label className="enquiry__label" htmlFor="passengers">
              Number of Passengers
            </label>
            <input
              id="passengers"
              className="enquiry__input"
              type="number"
              min={1}
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              aria-invalid={Boolean(errors.passengers)}
              required
            />
            {errors.passengers ? (
              <p className="enquiry__error" role="alert">
                {errors.passengers}
              </p>
            ) : null}
          </div>

          <div className="enquiry__field">
            <span className="enquiry__label" id="ac-preference-label">
              AC Preference
            </span>
            <div
              className="enquiry__choiceGroup"
              role="radiogroup"
              aria-labelledby="ac-preference-label"
            >
              {AC_OPTIONS.map((option) => (
                <label
                  key={option}
                  className={`enquiry__radio ${acPreference === option ? 'enquiry__radio--active' : ''}`}
                >
                  <input
                    id={option === 'Yes' ? 'ac-preference' : undefined}
                    className="enquiry__radioInput"
                    type="radio"
                    name="ac-preference"
                    value={option}
                    checked={acPreference === option}
                    onChange={(e) => setAcPreference(e.target.value)}
                    aria-invalid={Boolean(errors['ac-preference'])}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {errors['ac-preference'] ? (
              <p className="enquiry__error" role="alert">
                {errors['ac-preference']}
              </p>
            ) : null}
          </div>
        </div>

        <div className="enquiry__row">
          <div className="enquiry__field">
            <span className="enquiry__label">Purpose (optional)</span>
            <div className="enquiry__chips" role="group" aria-label="Purpose">
              {PURPOSE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`enquiry__chip${purpose === option ? ' enquiry__chip--active' : ''}`}
                  onClick={() => setPurpose((current) => (current === option ? '' : option))}
                  aria-pressed={purpose === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="enquiry__row">
          <div className="enquiry__field">
            <label className="enquiry__label" htmlFor="additional-notes">
              Additional Notes (optional)
            </label>
            <textarea
              id="additional-notes"
              className="enquiry__textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter your additional notes..."
            />
          </div>
        </div>
      </div>

      <div className="enquiry__fieldset">
        <h3 className="enquiry__legend">Customer</h3>

        <div className="enquiry__row">
          <div className="enquiry__field">
            <label className="enquiry__label" htmlFor="customer-name">
              Name
            </label>
            <input
              id="customer-name"
              className="enquiry__input"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your name..."
              aria-invalid={Boolean(errors['customer-name'])}
              required
            />
            {errors['customer-name'] ? (
              <p className="enquiry__error" role="alert">
                {errors['customer-name']}
              </p>
            ) : null}
          </div>

          <div className="enquiry__field">
            <label className="enquiry__label" htmlFor="customer-phone">
              Phone
            </label>
            <input
              id="customer-phone"
              className="enquiry__input"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              aria-invalid={Boolean(errors['customer-phone'])}
              aria-describedby={errors['customer-phone'] ? 'err-customer-phone' : undefined}
              placeholder="Enter your phone number..."
              required
            />
            {errors['customer-phone'] ? (
              <p className="enquiry__error" id="err-customer-phone" role="alert">
                {errors['customer-phone']}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {formError ? (
        <p className="enquiry__form-error" role="alert">
          {formError}
        </p>
      ) : null}

      <button type="submit" className="enquiry__submit">
        Get My Quote on WhatsApp
      </button>
    </form>
  );
};

export default EnquiryForm;

