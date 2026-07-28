import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', target: 'home' },
  { label: 'Our Journey', target: 'journey' },
  { label: 'Services', target: 'services' },
  { label: 'Fleet', target: 'fleet' },
  { label: 'Pilgrimage', target: 'pilgrimage' },
  { label: 'Contact', target: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY >= 80);

      const sectionOffsets = NAV_ITEMS.map(({ target }) => {
        const section = document.getElementById(target);
        return section ? { target, top: section.offsetTop } : null;
      }).filter(Boolean);

      const currentPosition = window.scrollY + 160;
      let currentSection = 'home';

      for (const section of sectionOffsets) {
        if (currentPosition >= section.top) {
          currentSection = section.target;
        }
      }

      setActiveSection(currentSection);
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });

    return () => window.removeEventListener('scroll', updateNavigation);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector('a')?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableElements = menuRef.current?.querySelectorAll('a, button');
      if (!focusableElements?.length) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollToSection = (event, target) => {
  event.preventDefault();
  const section = document.getElementById(target);

  if (section) {
    section.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${target}`);
    setActiveSection(target);
  }

  setIsMenuOpen(false);
};

  const navLinks = NAV_ITEMS.map(({ label, target }) => (
    <li key={target}>
      <a
        className={`navbar__link${activeSection === target ? ' navbar__link--active' : ''}`}
        href={`#${target}`}
        aria-current={activeSection === target ? 'page' : undefined}
        onClick={(event) => scrollToSection(event, target)}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header className={`navbar${isScrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <a
          className="navbar__brand"
          href="#home"
          aria-label="Shri Mahakal Tours and Travels home"
          onClick={(event) => scrollToSection(event, 'home')}
        >
          <span className="navbar__logo" aria-hidden="true">
            SM
          </span>
          <span className="navbar__brand-name">Shri Mahakal Tours &amp; Travels</span>
        </a>

        <nav className="navbar__desktop-nav" aria-label="Primary navigation">
          <ul className="navbar__links">{navLinks}</ul>
        </nav>

        <a
          className="navbar__cta"
          href="#contact"
          onClick={(event) => scrollToSection(event, 'contact')}
        >
          Book Now
        </a>

        <button
          ref={menuButtonRef}
          className="navbar__menu-button"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`navbar__mobile-menu${isMenuOpen ? ' navbar__mobile-menu--open' : ''}`}
        id="mobile-navigation"
        ref={menuRef}
        role="dialog"
        aria-modal={isMenuOpen ? 'true' : undefined}
        aria-hidden={!isMenuOpen}
      >
        <div className="navbar__mobile-header">
          <span className="navbar__mobile-title">Navigation</span>
          <button
            className="navbar__close-button"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setIsMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          <ul className="navbar__mobile-links">{navLinks}</ul>
        </nav>

        <a
          className="navbar__mobile-cta"
          href="#contact"
          onClick={(event) => scrollToSection(event, 'contact')}
        >
          Book Now
        </a>
      </div>
    </header>
  );
};

export default Navbar;
