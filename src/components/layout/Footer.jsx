import { CONTACT } from '../../config/contact';
import {
  footerBottom,
  footerBrand,
  footerQuickLinks,
} from '../../data/footer';
import FooterMap from './FooterMap';
import './Footer.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollToSection = (event, href) => {
  if (!href.startsWith('#')) return;

  event.preventDefault();
  const target = href.slice(1);
  const section = document.getElementById(target);

  if (section) {
    section.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', href);
  }
};

const Footer = () => {
  const { address, email, instagram, phoneDisplay, phoneTel } = CONTACT;

  return (
    <footer className="footer" aria-labelledby="footer-brand">
      <div className="footer__inner">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <h2 id="footer-brand" className="footer__brand">
              {footerBrand.name}
            </h2>
            <p className="footer__tagline">
              {footerBrand.lines.map((line) => (
                <span key={line} className="footer__taglineLine">
                  {line}
                </span>
              ))}
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="footer__link"
                    href={link.href}
                    onClick={(event) => scrollToSection(event, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list footer__list--contact">
              <li>
                <span className="footer__label">Phone</span>
                <a className="footer__link" href={`tel:${phoneTel}`}>
                  {phoneDisplay}
                </a>
              </li>
              <li>
                <span className="footer__label">Email</span>
                <a className="footer__link" href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
              <li>
                <span className="footer__label">Office</span>
                <address className="footer__address">
                  {address.line1}
                  <br />
                  {address.line2}
                  <br />
                  {address.line3}
                  <br />
                  {address.postalCode}
                </address>
                <FooterMap />
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Follow Us</h3>
            <ul className="footer__list">
              <li>
                <a
                  className="footer__link"
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {instagram.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{footerBottom.copyright}</p>
          <p className="footer__note">{footerBottom.note}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
