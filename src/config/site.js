import { CONTACT } from './contact';

/** Production origin. Leave empty until the live domain is confirmed. */
export const SITE_URL = String(import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '');

export const SITE_NAME = 'Shri Mahakal Tours & Travels';

export const SITE_TAGLINE = 'Taxi & cab service in Sehore, Madhya Pradesh';

export const DEFAULT_TITLE = `${SITE_NAME} | Taxi & Cab Service in Sehore`;

export const DEFAULT_DESCRIPTION =
  'Taxi and cab service in Sehore for local travel, outstation trips, airport and railway transfers, pilgrimage journeys, and family tours across Madhya Pradesh. Book by phone or WhatsApp.';

export const LANGUAGE = 'en-IN';

export const SOCIAL_PROFILES = [CONTACT.instagram.url];

export const AREA_SERVED = [
  'Sehore',
  'Bhopal',
  'Indore',
  'Ujjain',
  'Omkareshwar',
  'Madhya Pradesh',
];

export const absoluteUrl = (path = '/') => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!SITE_URL) return normalized;
  if (normalized === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${normalized}`;
};
