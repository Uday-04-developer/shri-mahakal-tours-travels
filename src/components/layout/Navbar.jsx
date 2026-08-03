import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', target: 'home' },
  { label: 'Our Journey', target: 'journey' },
  { label: 'Services', target: 'services' },
  { label: 'Fleet', target: 'fleet' },
  { label: 'Pilgrimage', target: 'pilgrimage' },
  { label: 'Contact', target: 'contact' },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHovering, setIsHovering] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const spotlightNavRef = useRef(null);
  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.target === activeSection),
  );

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

  return (
    <header
      className={`navbar${isScrolled ? ' navbar--scrolled' : ''}${
        isMenuOpen ? ' navbar--menu-open' : ''
      }`}
    >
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
            {NAV_ITEMS.map(({ label, target }, index) => (
              <li key={target}>
                <a
                  className={`navbar__link${activeSection === target ? ' navbar__link--active' : ''}`}
                  href={`#${target}`}
                  data-index={index}
                  aria-current={activeSection === target ? 'page' : undefined}
                  onClick={(event) => scrollToSection(event, target)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <span className="navbar__spotlight" aria-hidden="true" />
          <span className="navbar__ambience" aria-hidden="true" />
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
          <ul className="navbar__mobile-links">
            {NAV_ITEMS.map(({ label, target }) => (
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
            ))}
          </ul>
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
