import { LOCATIONS } from '../data/locations';

/**
 * Search locations by query. Swap this implementation for Google Places / Mapbox later.
 * @param {string} query
 * @param {{ limit?: number }} [options]
 * @returns {Array<{ id: string, label: string }>}
 */
export const searchLocations = (query, { limit = 8 } = {}) => {
  const normalized = String(query ?? '').trim().toLowerCase();
  if (!normalized) return LOCATIONS.slice(0, limit);

  return LOCATIONS.filter((location) =>
    location.label.toLowerCase().includes(normalized)
  ).slice(0, limit);
};
