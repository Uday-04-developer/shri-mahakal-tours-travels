import Seo from './Seo';

/**
 * SEO tags for staff routes. Always noindex/nofollow and never emits a
 * public canonical, even if a later page forgets to pass `noindex`.
 * Staff pages do not exist yet; import this when those routes are added.
 */
const StaffSeo = ({
  title = 'Staff',
  description = 'Staff area.',
  path = '/staff',
}) => (
  <Seo title={title} description={description} path={path} noindex />
);

export default StaffSeo;
