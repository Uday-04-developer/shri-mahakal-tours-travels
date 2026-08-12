import { Link } from 'react-router-dom';
import { CONTACT, getBookingWhatsAppUrl } from '../../config/contact';
import {
  footerBottom,
  footerBrand,
  footerExploreLinks,
  footerLocationLinks,
} from '../../data/footer';
import FooterMap from './FooterMap';
import './Footer.css';

const FooterLink = ({ href, children }) => {
  if (href.startsWith('http')) {
    return (
      <a className="footer__link" href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className="footer__link" to={href}>
      {children}
    </Link>
  );
};

const Footer = () => {
  const { address, email, instagram, phoneDisplay, phoneTel, whatsappDisplay } = CONTACT;
  const whatsappUrl = getBookingWhatsAppUrl();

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
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              {footerExploreLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Taxi in</h3>
            <ul className="footer__list">
              {footerLocationLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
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
                <span className="footer__label">WhatsApp</span>
                <a
                  className="footer__link"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {whatsappDisplay}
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
              <li>
                <span className="footer__label">Follow</span>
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
