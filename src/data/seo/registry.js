import { contactPage } from './contact';
import { destinationPages } from './destinations';
import { locationPages } from './locations';
import { routePages } from './routes';
import { servicePages } from './services';

export const SEO_PAGES = {
  ...servicePages,
  ...locationPages,
  ...destinationPages,
  ...routePages,
  '/contact': contactPage,
};

export const getSeoPage = (path) => SEO_PAGES[path];
