import { Helmet } from 'react-helmet-async';
import { DEFAULT_DESCRIPTION, LANGUAGE, SITE_NAME, SITE_URL, absoluteUrl } from '../../config/site';
import { isStaffPath } from '../../data/seo/paths';

const Seo = ({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  noindex = false,
  ogType = 'website',
}) => {
  const hideFromIndex = noindex || isStaffPath(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonical = !hideFromIndex && SITE_URL ? absoluteUrl(path) : undefined;
  const robots = hideFromIndex ? 'noindex, nofollow' : 'index, follow';

  return (
    <Helmet>
      <html lang={LANGUAGE} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="en_IN" />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default Seo;
