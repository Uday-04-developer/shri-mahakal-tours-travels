export const INDEXABLE_PATHS = [
  '/',
  '/services',
  '/services/local-taxi',
  '/services/outstation-taxi',
  '/services/one-way-cab',
  '/services/airport-transfer',
  '/locations/sehore',
  '/locations/bhopal',
  '/locations/indore',
  '/locations/ujjain',
  '/destinations',
  '/destinations/ujjain',
  '/destinations/omkareshwar',
  '/destinations/bhopal',
  '/destinations/indore',
  '/routes',
  '/routes/sehore-to-bhopal',
  '/routes/sehore-to-indore',
  '/routes/sehore-to-ujjain',
  '/routes/sehore-to-omkareshwar',
  '/contact',
];

/** Staff area lives under this prefix and must stay out of public indexes. */
export const STAFF_PATH_PREFIX = '/staff';

export const isStaffPath = (pathname = '') => {
  const path = String(pathname).split('?')[0].split('#')[0];
  return path === STAFF_PATH_PREFIX || path.startsWith(`${STAFF_PATH_PREFIX}/`);
};

if (INDEXABLE_PATHS.some((path) => isStaffPath(path))) {
  throw new Error('/staff must stay out of INDEXABLE_PATHS');
}

