const normalizeToWaNumber = (value) => {
  const raw = String(value ?? '').trim();
  if (!raw) return '';

  // WhatsApp `wa.me` expects digits only (country code + number).
  let digits = raw.replace(/[^0-9]/g, '');

  // Strip a leading trunk 0 (e.g. 06264648711).
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  // Indian 10-digit mobiles (start with 6–9) need country code 91.
  // Without it, WhatsApp can misread numbers like 6264… as Indonesia (+62).
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    digits = `91${digits}`;
  }

  return digits;
};

const rawNumbers =
  (import.meta.env.VITE_WHATSAPP_NUMBERS ?? '').trim() ||
  (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').trim();

const split = rawNumbers
  ? rawNumbers.split(',').map((s) => s.trim()).filter(Boolean)
  : [];

export const WHATSAPP_NUMBERS = split.map(normalizeToWaNumber).filter(Boolean);

const fallbackWhatsApp = '919713454546';

export const CONTACT = {
  whatsapp: normalizeToWaNumber(
    import.meta.env.VITE_WHATSAPP_NUMBER ??
      import.meta.env.VITE_WHATSAPP_NUMBERS?.split(',')[0]?.trim() ??
      fallbackWhatsApp
  ),
  whatsappDisplay: '+91 97134 54546',
  phoneDisplay: '9039312210',
  phoneTel: '9039312210',
  email: 'mahakaltourandtravels4@gmail.com',
  address: {
    line1: 'Opposite to Sehore Bus Stand',
    line2: 'Sehore',
    line3: 'Madhya Pradesh',
    postalCode: '466001',
  },
  /** Google Maps short link — opens directions in a new tab */
  mapsUrl: 'https://maps.app.goo.gl/Uungs5cgnxctBfjK9',
  /** Approximate office pin for the footer map preview */
  mapsCoords: {
    lat: 23.2004,
    lng: 77.0878,
  },
  instagram: {
    label: 'Instagram',
    url: 'https://www.instagram.com/mahakal_tour_and_travel_sehore',
  },
};

export const getPrimaryWhatsAppNumber = () =>
  normalizeToWaNumber(
    WHATSAPP_NUMBERS[0] || CONTACT.whatsapp || fallbackWhatsApp
  );

export const getBookingWhatsAppNumber = () => getPrimaryWhatsAppNumber();

export const getBookingWhatsAppUrl = (message = '') => {
  const number = getBookingWhatsAppNumber();
  if (!number) return '';

  const text = String(message ?? '').trim();
  return text
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${number}`;
};

export const getPhoneHref = () => `tel:${CONTACT.phoneTel}`;
