import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import '../components/seo/SeoPage.css';

const NotFound = () => (
  <>
    <Seo title="Page not found" description="This page does not exist." path="/404" noindex />
    <main className="seoPage" id="main-content">
      <header className="seoPage__hero">
        <p className="seoPage__eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="seoPage__intro">
          That address is not a page on this site. Use the links below to continue.
        </p>
      </header>
      <div className="seoPage__body">
        <ul className="seoPage__links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/services">Taxi and cab services</Link>
          </li>
          <li>
            <Link to="/locations/sehore">Taxi service in Sehore</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </main>
  </>
);

export default NotFound;
