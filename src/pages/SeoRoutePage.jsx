import { useLocation } from 'react-router-dom';
import SeoPage from '../components/seo/SeoPage';
import { getSeoPage } from '../data/seo/registry';
import NotFound from './NotFound';

const SeoRoutePage = () => {
  const { pathname } = useLocation();
  const page = getSeoPage(pathname);

  if (!page) {
    return <NotFound />;
  }

  return <SeoPage page={page} />;
};

export default SeoRoutePage;
