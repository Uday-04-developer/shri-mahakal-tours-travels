import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CONTACT } from '../../config/contact';
import './FooterMap.css';

/**
 * Compact office map preview for the footer.
 * Click anywhere → Google Maps directions (new tab).
 * Iframe loads only when the card is near the viewport.
 */
const FooterMap = () => {
  const rootRef = useRef(null);
  const pinRef = useRef(null);
  const [mapSrc, setMapSrc] = useState('');
  const { mapsUrl, mapsCoords, address } = CONTACT;
  const { lat, lng } = mapsCoords;

  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=15&hl=en&output=embed`;
  const label = `${address.line1}, ${address.line2}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') {
      setMapSrc(embedSrc);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapSrc(embedSrc);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px', threshold: 0 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [embedSrc]);

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    if (!root || !pin) return undefined;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduceMotion) {
      gsap.set(pin, { y: 0, scale: 1 });
      return undefined;
    }

    const bob = gsap.to(pin, {
      y: -5,
      duration: 1.35,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    const onEnter = () => {
      bob.pause();
      gsap.to(pin, {
        y: -10,
        scale: 1.08,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      gsap.to(pin, {
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => bob.restart(),
      });
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);

    return () => {
      bob.kill();
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <a
      ref={rootRef}
      className="footerMap"
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open office location on Google Maps — ${label}`}
    >
      <div className="footerMap__frame" aria-hidden="true">
        {mapSrc ? (
          <iframe
            className="footerMap__embed"
            src={mapSrc}
            title=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            tabIndex={-1}
          />
        ) : (
          <span className="footerMap__placeholder" />
        )}
        <span className="footerMap__veil" />
        <span ref={pinRef} className="footerMap__pin">
          <span className="footerMap__pinHead" />
          <span className="footerMap__pinStem" />
        </span>
      </div>
      <span className="footerMap__meta">
        <span className="footerMap__eyebrow">Find us</span>
        <span className="footerMap__cta">Get directions</span>
      </span>
    </a>
  );
};

export default FooterMap;
