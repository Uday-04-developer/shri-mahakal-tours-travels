import { CONTACT } from '../config/contact';
import {
  AREA_SERVED,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  absoluteUrl,
} from '../config/site';

const telephoneE164 = () => {
  const digits = String(CONTACT.phoneTel ?? '').replace(/[^0-9]/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.startsWith('91') && digits.length === 12) return `+${digits}`;
  return digits ? `+${digits}` : undefined;
};

export const buildLocalBusinessJsonLd = () => {
  const data = {
    '@type': 'TravelAgency',
    '@id': SITE_URL ? `${SITE_URL}/#business` : undefined,
    name: SITE_NAME,
    url: SITE_URL || undefined,
    telephone: telephoneE164(),
    email: CONTACT.email,
    image: SITE_URL ? `${SITE_URL}/favicon.svg` : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.address.line1,
      addressLocality: CONTACT.address.line2,
      addressRegion: CONTACT.address.line3,
      postalCode: CONTACT.address.postalCode,
      addressCountry: 'IN',
    },
    areaServed: AREA_SERVED.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    sameAs: SOCIAL_PROFILES,
    hasMap: CONTACT.mapsUrl,
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'TaxiService', name: 'Local taxi service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TaxiService', name: 'Outstation taxi service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TaxiService', name: 'One-way cab service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TaxiService', name: 'Airport transfer' } },
      { '@type': 'Offer', itemOffered: { '@type': 'TaxiService', name: 'Railway station transfer' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Pilgrimage travel' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tour packages' } },
    ],
  };

  return stripUndefined(data);
};

export const buildWebSiteJsonLd = () =>
  stripUndefined({
    '@type': 'WebSite',
    '@id': SITE_URL ? `${SITE_URL}/#website` : undefined,
    name: SITE_NAME,
    url: SITE_URL || undefined,
    inLanguage: 'en-IN',
    publisher: SITE_URL ? { '@id': `${SITE_URL}/#business` } : undefined,
  });

export const buildBreadcrumbJsonLd = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) =>
    stripUndefined({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    }),
  ),
});

export const buildFaqJsonLd = (faqs) => {
  if (!faqs?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
};

export const buildPageGraph = ({ breadcrumbs, faqs } = {}) => {
  const graph = [buildLocalBusinessJsonLd(), buildWebSiteJsonLd()];
  if (breadcrumbs?.length) graph.push(buildBreadcrumbJsonLd(breadcrumbs));
  const faq = buildFaqJsonLd(faqs);
  if (faq) graph.push(faq);
  return {
    '@context': 'https://schema.org',
    '@graph': graph.filter(Boolean),
  };
};

const stripUndefined = (value) => {
  if (Array.isArray(value)) {
    return value.map(stripUndefined).filter((item) => item !== undefined);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, nested]) => nested !== undefined && nested !== '')
        .map(([key, nested]) => [key, stripUndefined(nested)]),
    );
  }
  return value;
};
