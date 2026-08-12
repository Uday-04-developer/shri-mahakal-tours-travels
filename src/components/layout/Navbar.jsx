import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/', section: 'home' },
  { label: 'Services', to: '/services', section: 'services' },
  { label: 'Destinations', to: '/destinations', section: 'destinations' },
  { label: 'Fleet', to: '/#fleet', section: 'fleet' },
  { label: 'Contact', to: '/contact', section: 'contact' },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHovering, setIsHovering] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const spotlightNavRef = useRef(null);
  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

  const currentNavKey = (() => {
    if (location.pathname === '/') return activeSection;
    const match = NAV_ITEMS.find((item) => {
      if (item.to === '/' || item.to.startsWith('/#')) return false;
      return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
    });
    return match?.section ?? '';
  })();

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.section === currentNavKey),
  );

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY >= 80);

      if (location.pathname !== '/') {
        return;
      }

      const sectionOffsets = NAV_ITEMS.map(({ section }) => {
        const node = document.getElementById(section);
        return node ? { target: section, top: node.offsetTop } : null;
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
  }, [location.pathname]);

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

  useEffect(() => {
    const nav = spotlightNavRef.current;
    if (!nav || prefersReducedMotion()) {
      return undefined;
    }

    const getActiveCenterX = () => {
      const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
      if (!activeItem) {
        return null;
      }

      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      return itemRect.left - navRect.left + itemRect.width / 2;
    };

    const handleMouseMove = (event) => {
      const rect = nav.getBoundingClientRect();
      const x = event.clientX - rect.left;
      setIsHovering(true);
      spotlightX.current = x;
      nav.style.setProperty('--spotlight-x', `${x}px`);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      const targetX = getActiveCenterX();
      if (targetX == null) {
        return;
      }

      animate(spotlightX.current, targetX, {
        type: 'spring',
        stiffness: 200,
        damping: 20,
        onUpdate: (value) => {
          spotlightX.current = value;
          nav.style.setProperty('--spotlight-x', `${value}px`);
        },
      });
    };

    nav.addEventListener('mousemove', handleMouseMove);
    nav.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      nav.removeEventListener('mousemove', handleMouseMove);
      nav.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [activeIndex]);

  useEffect(() => {
    const nav = spotlightNavRef.current;
    if (!nav) {
      return undefined;
    }

    const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
    if (!activeItem) {
      return undefined;
    }

    const navRect = nav.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    const targetX = itemRect.left - navRect.left + itemRect.width / 2;

    if (prefersReducedMotion()) {
      ambienceX.current = targetX;
      spotlightX.current = targetX;
      nav.style.setProperty('--ambience-x', `${targetX}px`);
      nav.style.setProperty('--spotlight-x', `${targetX}px`);
      return undefined;
    }

    const controls = animate(ambienceX.current, targetX, {
      type: 'spring',
      stiffness: 200,
      damping: 20,
      onUpdate: (value) => {
        ambienceX.current = value;
        nav.style.setProperty('--ambience-x', `${value}px`);
      },
    });

    return () => controls.stop();
  }, [activeIndex, isScrolled]);

  const scrollToSection = (target) => {
    const section = document.getElementById(target);
    if (!section) return;

    section.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', target === 'home' ? '/' : `#${target}`);
    setActiveSection(target);
  };

  const handleNavClick = (event, item) => {
    setIsMenuOpen(false);

    if (item.to.startsWith('/#')) {
      event.preventDefault();
      if (location.pathname === '/') {
        scrollToSection(item.section);
      } else {
        navigate(item.to);
      }
      return;
    }

    if (item.to === '/' && location.pathname === '/') {
      event.preventDefault();
      scrollToSection('home');
    }
  };

  const isItemActive = (item) => item.section === currentNavKey;

  return (
    <header
      className={`navbar${isScrolled ? ' navbar--scrolled' : ''}${
        isMenuOpen ? ' navbar--menu-open' : ''
      }`}
    >
      <div className="navbar__container">
        <Link
          className="navbar__brand"
          to="/"
          aria-label="Shri Mahakal Tours and Travels home"
          onClick={(event) => handleNavClick(event, NAV_ITEMS[0])}
        >
          <img
            className="navbar__logo"
            src="/logo.svg"
            alt=""
            width="620"
            height="100"
          />
        </Link>

        <nav
          ref={spotlightNavRef}
          className={`navbar__desktop-nav${isHovering ? ' navbar__desktop-nav--hover' : ''}`}
          aria-label="Primary navigation"
          style={{
            '--spotlight-x': '50%',
            '--ambience-x': '50%',
          }}
        >
          <ul className="navbar__links">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.to}>
                <Link
                  className={`navbar__link${isItemActive(item) ? ' navbar__link--active' : ''}`}
                  to={item.to}
                  data-index={index}
                  aria-current={isItemActive(item) ? 'page' : undefined}
                  onClick={(event) => handleNavClick(event, item)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="navbar__spotlight" aria-hidden="true" />
          <span className="navbar__ambience" aria-hidden="true" />
        </nav>

        <Link className="navbar__cta" to="/contact" onClick={() => setIsMenuOpen(false)}>
          Book Now
        </Link>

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
          <ul className="navbar__mobile-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  className={`navbar__link${isItemActive(item) ? ' navbar__link--active' : ''}`}
                  to={item.to}
                  aria-current={isItemActive(item) ? 'page' : undefined}
                  onClick={(event) => handleNavClick(event, item)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          className="navbar__mobile-cta"
          to="/contact"
          onClick={() => setIsMenuOpen(false)}
        >
          Book Now
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
