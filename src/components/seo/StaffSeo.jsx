import Seo from './Seo';

/**
 * SEO tags for staff routes. Always noindex/nofollow and never emits a
 * public canonical, even if a later page forgets to pass `noindex`.
 */
const StaffSeo = ({
  title = 'Staff',
  description = 'Staff area.',
  path = '/staff',
}) => (
  <Seo title={title} description={description} path={path} noindex />
);

export default StaffSeo;
