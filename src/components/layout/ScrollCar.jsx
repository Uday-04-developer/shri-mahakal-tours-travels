import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import fleetCarImage from '../../assets/fleet/scrollCar.png';
import CircularText from '../ui/CircularText';
import './ScrollCar.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop scroll journey marker — GSAP ScrollTrigger scrub + drag-to-scroll.
 * Drag the car (or click the rail) up/down to scroll the page.
 * Hidden on mobile / reduced motion. Native scrollbar is CSS-hidden.
 */
const ScrollCar = () => {
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const markerRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    const fill = fillRef.current;
    const marker = markerRef.current;
    const glow = glowRef.current;
    if (!root || !rail || !fill || !marker || !glow) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 960px)',
        motionOk: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { desktop, motionOk } = context.conditions;

        if (!desktop || !motionOk) {
          gsap.set(root, { autoAlpha: 0 });
          return undefined;
        }

        gsap.set(root, { autoAlpha: 1 });
        gsap.set(fill, { scaleY: 0, transformOrigin: 'top center' });
        gsap.set(marker, {
          left: '50%',
          xPercent: -50,
          top: 0,
          yPercent: -50,
          rotate: 0,
        });
        gsap.set(glow, { opacity: 0.35, scale: 0.85 });

        const travel = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'max',
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const velocity = self.getVelocity();
              const lean = gsap.utils.clamp(-6, 6, velocity / 240);
              // Direct sets — avoid spawning tweens on every scrub tick
              gsap.set(marker, { rotate: lean });
              gsap.set(glow, {
                opacity: 0.28 + Math.min(0.4, Math.abs(velocity) / 2800),
                scale: 0.85 + Math.min(0.3, Math.abs(velocity) / 4000),
              });
              const nextAria = String(Math.round(self.progress * 100));
              if (marker.getAttribute('aria-valuenow') !== nextAria) {
                marker.setAttribute('aria-valuenow', nextAria);
              }
            },
          },
        });

        travel
          .to(fill, { scaleY: 1 }, 0)
          .to(marker, { top: '100%' }, 0);

        gsap.from(root, {
          autoAlpha: 0,
          x: 12,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.35,
        });

        // Light ring over dark hero; maroon again once past #home
        const hero = document.getElementById('home');
        if (hero) {
          ScrollTrigger.create({
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            onToggle: (self) => {
              root.classList.toggle('scrollCar--onHero', self.isActive);
            },
            onRefresh: (self) => {
              root.classList.toggle('scrollCar--onHero', self.isActive);
            },
          });
          // Initial state (often already in hero on load)
          if (hero.getBoundingClientRect().bottom > 0) {
            root.classList.add('scrollCar--onHero');
          }
        }

        // Drag / click the rail → page scroll (car stays locked via scrub)
        let dragging = false;
        let lastClientY = 0;

        const scrollToProgress = (progress) => {
          const maxScroll = ScrollTrigger.maxScroll(window);
          window.scrollTo(0, gsap.utils.clamp(0, 1, progress) * maxScroll);
        };

        const progressFromClientY = (clientY) => {
          const rect = rail.getBoundingClientRect();
          if (rect.height <= 0) return 0;
          return gsap.utils.clamp(0, 1, (clientY - rect.top) / rect.height);
        };

        const onPointerDown = (event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          dragging = true;
          lastClientY = event.clientY;
          root.classList.add('scrollCar--dragging');
          rail.setPointerCapture?.(event.pointerId);
          scrollToProgress(progressFromClientY(event.clientY));
        };

        const onPointerMove = (event) => {
          if (!dragging) return;
          const dy = event.clientY - lastClientY;
          lastClientY = event.clientY;
          scrollToProgress(progressFromClientY(event.clientY));

          gsap.to(marker, {
            rotate: gsap.utils.clamp(-8, 8, dy * 1.4),
            duration: 0.2,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };

        const endDrag = (event) => {
          if (!dragging) return;
          dragging = false;
          root.classList.remove('scrollCar--dragging');
          try {
            rail.releasePointerCapture?.(event.pointerId);
          } catch {
            // ignore
          }
          gsap.to(marker, {
            rotate: 0,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };

        const onKeyDown = (event) => {
          const step = 0.06;
          const current =
            ScrollTrigger.maxScroll(window) > 0
              ? window.scrollY / ScrollTrigger.maxScroll(window)
              : 0;

          if (event.key === 'ArrowDown' || event.key === 'PageDown') {
            event.preventDefault();
            scrollToProgress(current + step);
          } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
            event.preventDefault();
            scrollToProgress(current - step);
          } else if (event.key === 'Home') {
            event.preventDefault();
            scrollToProgress(0);
          } else if (event.key === 'End') {
            event.preventDefault();
            scrollToProgress(1);
          }
        };

        rail.addEventListener('pointerdown', onPointerDown);
        rail.addEventListener('pointermove', onPointerMove);
        rail.addEventListener('pointerup', endDrag);
        rail.addEventListener('pointercancel', endDrag);
        marker.addEventListener('keydown', onKeyDown);

        return () => {
          rail.removeEventListener('pointerdown', onPointerDown);
          rail.removeEventListener('pointermove', onPointerMove);
          rail.removeEventListener('pointerup', endDrag);
          rail.removeEventListener('pointercancel', endDrag);
          marker.removeEventListener('keydown', onKeyDown);
          root.classList.remove('scrollCar--dragging');
          root.classList.remove('scrollCar--onHero');
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <aside ref={rootRef} className="scrollCar" aria-label="Page scroll position">
      <div ref={railRef} className="scrollCar__rail">
        <div className="scrollCar__road" />
        <div ref={fillRef} className="scrollCar__roadFill" />

        <div
          ref={markerRef}
          className="scrollCar__marker"
          role="slider"
          aria-label="Drag to scroll the page"
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          tabIndex={0}
        >
          <CircularText
            text="Shree * MAHAKAL * TOURS & TRAVELS * "
            spinDuration={18}
            onHover="speedUp"
            radius={40}
            className="scrollCar__ring"
          />
          <span ref={glowRef} className="scrollCar__glow" />
          <span className="scrollCar__badge">
            <img
              className="scrollCar__photo"
              src={fleetCarImage}
              alt=""
              draggable={false}
            />
          </span>
        </div>
      </div>
    </aside>
  );
};

export default ScrollCar;
