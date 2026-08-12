import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const HashScroller = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        block: 'start',
      });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

const Layout = () => (
  <>
    <a className="skip-link" href="#main-content">
      Skip to content
    </a>
    <HashScroller />
    <Navbar />
    <Outlet />
    <Footer />
  </>
);

export default Layout;
