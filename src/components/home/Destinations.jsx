import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LuArrowUpRight } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { destinations, destinationsSection } from '../../data/destinations';
import { fleet } from '../../data/fleet';
import DestinationModal from '../ui/DestinationModal';
import VehicleModal from '../fleet/VehicleModal';
import './Destinations.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Layout switch — set to 'grid' to restore the editorial masonry layout.
 * 'strip' = GSAP infinite drift + drag (pauses on interact).
 */
export const DESTINATIONS_LAYOUT = 'strip';

const DRIFT_PX_PER_SEC = 52;
const RESUME_DELAY_MS = 1600;
const DRAG_CLICK_THRESHOLD = 8;

const DestinationCard = ({
  destination,
  selectedId,
  onOpen,
  duplicate = false,
}) => (
  <motion.button
    type="button"
    className={`destinations__card destinations__card--${destination.span}${
      selectedId === destination.id ? ' destinations__card--active' : ''
    }`}
    onClick={() => onOpen(destination)}
    tabIndex={duplicate ? -1 : undefined}
    aria-hidden={duplicate ? true : undefined}
  >
    <motion.div className="destinations__media">
      <img
        className="destinations__image"
        src={destination.image}
        alt={duplicate ? '' : destination.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </motion.div>

    <div className="destinations__overlay" aria-hidden="true" />

    <div className="destinations__copy">
      <p className="destinations__category">{destination.category}</p>
      <h3 className="destinations__title">{destination.title}</h3>
      <div className="destinations__meta">
        <span className="destinations__from">{destination.fromLabel}</span>
        <span className="destinations__arrow" aria-hidden="true">
          <LuArrowUpRight />
        </span>
      </div>
    </div>
  </motion.button>
);

const Destinations = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const leadRef = useRef(null);
  const moreRef = useRef(null);
  const hintRef = useRef(null);
  const stripRef = useRef(null);
  const trackRef = useRef(null);

  const xPosRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const pointerDownRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragOriginRef = useRef(0);
  const axisLockRef = useRef(null); // 'x' | 'y' | null
  const resumeTimerRef = useRef(null);
  const tickerFnRef = useRef(null);

  const [selected, setSelected] = useState(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const enquiryVehicle = fleet.find((vehicle) => vehicle.featured) ?? fleet[0];
  const useStrip = DESTINATIONS_LAYOUT === 'strip';

  const wrapX = useCallback((value) => {
    const loop = loopWidthRef.current;
    if (loop <= 0) return value;
    let next = value;
    while (next <= -loop) next += loop;
    while (next > 0) next -= loop;
    return next;
  }, []);

  const applyX = useCallback(
    (value) => {
      const next = wrapX(value);
      xPosRef.current = next;
      if (trackRef.current) {
        gsap.set(trackRef.current, { x: next });
      }
    },
    [wrapX],
  );

  const measureLoop = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    // Two identical halves → loop width is half the track
    const width = track.scrollWidth / 2;
    loopWidthRef.current = width;
    return width;
  }, []);

  const pauseAuto = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const scheduleResume = useCallback(() => {
    if (selected || draggingRef.current) return;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  }, [selected]);

  // Intro + section presence — GSAP ScrollTrigger
  useEffect(() => {
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      introTl
        .from(eyebrowRef.current, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
        })
        .from(
          headingRef.current?.querySelectorAll('.destinations__headingWord, .destinations__headingDot') ??
            [],
          {
            y: 42,
            opacity: 0,
            rotateX: -35,
            transformOrigin: '50% 100%',
            duration: 0.85,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.28',
        )
        .from(
          leadRef.current,
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.45',
        )
        .from(
          moreRef.current,
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '-=0.4',
        )
        .from(
          hintRef.current,
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '-=0.35',
        );

      if (useStrip && stripRef.current) {
        gsap.from(stripRef.current, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
          delay: 0.15,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion, useStrip]);

  // GSAP infinite drift + drag (transform-based — reliable)
  useEffect(() => {
    if (!useStrip || reduceMotion) return undefined;

    const track = trackRef.current;
    const strip = stripRef.current;
    if (!track || !strip) return undefined;

    const images = track.querySelectorAll('img');
    let cancelled = false;

    const stripVisibleRef = { current: true };

    const tick = () => {
      if (!stripVisibleRef.current || pausedRef.current || draggingRef.current) {
        return;
      }
      // deltaRatio(60) ≈ 1 at 60fps → move DRIFT_PX_PER_SEC pixels each second
      const dt = gsap.ticker.deltaRatio(60);
      applyX(xPosRef.current - (DRIFT_PX_PER_SEC / 60) * dt);
    };

    const attachTicker = () => {
      if (cancelled || tickerFnRef.current) return;
      tickerFnRef.current = tick;
      gsap.ticker.add(tick);
    };

    const detachTicker = () => {
      if (!tickerFnRef.current) return;
      gsap.ticker.remove(tickerFnRef.current);
      tickerFnRef.current = null;
    };

    const startEngine = () => {
      if (cancelled) return;
      measureLoop();
      applyX(xPosRef.current);
      if (stripVisibleRef.current) attachTicker();
    };

    // Measure after images load so loop width is accurate
    let pending = images.length;
    const maybeStart = () => {
      pending -= 1;
      if (pending <= 0) startEngine();
    };

    if (images.length === 0) {
      startEngine();
    } else {
      images.forEach((img) => {
        if (img.complete) maybeStart();
        else {
          img.addEventListener('load', maybeStart, { once: true });
          img.addEventListener('error', maybeStart, { once: true });
        }
      });
      // Fallback if some images hang
      window.setTimeout(() => {
        if (!tickerFnRef.current && !cancelled) startEngine();
      }, 800);
    }

    const onResize = () => {
      const progress =
        loopWidthRef.current > 0 ? xPosRef.current / -loopWidthRef.current : 0;
      measureLoop();
      applyX(-progress * loopWidthRef.current);
    };
    window.addEventListener('resize', onResize);

    const io =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              stripVisibleRef.current = entry.isIntersecting;
              if (entry.isIntersecting) attachTicker();
              else detachTicker();
            },
            { rootMargin: '160px 0px', threshold: 0 },
          );
    io?.observe(strip);

    return () => {
      cancelled = true;
      detachTicker();
      io?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [useStrip, reduceMotion, measureLoop, applyX]);

  // Keep pause in sync when modal opens/closes
  useEffect(() => {
    if (selected) {
      pauseAuto();
    } else if (!reduceMotion) {
      scheduleResume();
    }
  }, [selected, pauseAuto, scheduleResume, reduceMotion]);

  useEffect(
    () => () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
      if (tickerFnRef.current) gsap.ticker.remove(tickerFnRef.current);
    },
    [],
  );

  // Non-passive wheel so trackpad / shift+wheel can slide the strip
  useEffect(() => {
    if (!useStrip || reduceMotion) return undefined;
    const strip = stripRef.current;
    if (!strip) return undefined;

    const onWheel = (event) => {
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.shiftKey
            ? event.deltaY
            : 0;
      if (!delta) return;
      event.preventDefault();
      pauseAuto();
      applyX(xPosRef.current - delta);
      scheduleResume();
    };

    strip.addEventListener('wheel', onWheel, { passive: false });
    return () => strip.removeEventListener('wheel', onWheel);
  }, [useStrip, reduceMotion, pauseAuto, applyX, scheduleResume]);

  const onPointerDown = (event) => {
    if (!useStrip || reduceMotion || event.button === 2) return;
    // Record intent only — do NOT capture yet, so card clicks still work
    pointerDownRef.current = true;
    draggingRef.current = false;
    dragMovedRef.current = false;
    axisLockRef.current = null;
    dragStartXRef.current = event.clientX;
    dragStartYRef.current = event.clientY;
    dragOriginRef.current = xPosRef.current;
  };

  const onPointerMove = (event) => {
    if (!pointerDownRef.current) return;
    const dx = event.clientX - dragStartXRef.current;
    const dy = event.clientY - dragStartYRef.current;

    // Lock to horizontal slide only once movement is clear
    if (!axisLockRef.current) {
      if (Math.abs(dx) < DRAG_CLICK_THRESHOLD && Math.abs(dy) < DRAG_CLICK_THRESHOLD) {
        return;
      }
      axisLockRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (axisLockRef.current === 'y') {
        // Let the page scroll; abandon strip drag
        pointerDownRef.current = false;
        return;
      }
    }

    if (axisLockRef.current !== 'x') return;

    if (!draggingRef.current) {
      draggingRef.current = true;
      dragMovedRef.current = true;
      pauseAuto();
      stripRef.current?.setPointerCapture?.(event.pointerId);
    }

    event.preventDefault();
    applyX(dragOriginRef.current + dx);
  };

  const endPointer = (event) => {
    if (!pointerDownRef.current && !draggingRef.current) return;
    pointerDownRef.current = false;
    axisLockRef.current = null;

    if (draggingRef.current) {
      draggingRef.current = false;
      try {
        stripRef.current?.releasePointerCapture?.(event.pointerId);
      } catch {
        // ignore
      }
      scheduleResume();
    }
  };

  const openDestination = useCallback(
    (destination) => {
      // Ignore click that follows a drag gesture
      if (dragMovedRef.current) {
        dragMovedRef.current = false;
        return;
      }
      pauseAuto();
      setSelected(destination);
    },
    [pauseAuto],
  );

  const closeDestination = useCallback(() => {
    setSelected(null);
  }, []);

  const planJourney = useCallback(() => {
    setSelected(null);
    // Open existing Fleet enquiry modal after destination modal begins closing
    window.setTimeout(() => {
      setEnquiryOpen(true);
    }, reduceMotion ? 0 : 280);
  }, [reduceMotion]);

  const stripItems = useStrip
    ? [
        ...destinations.map((item) => ({ item, duplicate: false })),
        ...destinations.map((item) => ({ item, duplicate: true })),
      ]
    : destinations.map((item) => ({ item, duplicate: false }));

  const headingWords = destinationsSection.title.replace(/\.$/, '').split(' ');

  return (
    <section
      ref={sectionRef}
      className={`destinations${useStrip ? ' destinations--strip' : ' destinations--grid'}`}
      id="destinations"
      aria-labelledby="destinations-heading"
    >
      <div ref={introRef} className="destinations__intro">
        <p ref={eyebrowRef} className="destinations__eyebrow">
          {destinationsSection.eyebrow}
        </p>
        <h2 id="destinations-heading" className="destinations__heading" ref={headingRef}>
          {headingWords.map((word, index) => (
            <span key={`${word}-${index}`} className="destinations__headingWord">
              {word}
              {index < headingWords.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
          <span className="destinations__headingDot">.</span>
        </h2>
        <p ref={leadRef} className="destinations__lead">
          {destinationsSection.description}
        </p>
        <p ref={moreRef} className="destinations__more">
          <Link className="quietLink" to="/destinations">
            Browse destinations
            <LuArrowUpRight aria-hidden="true" />
          </Link>
        </p>
        {useStrip && !reduceMotion ? (
          <p ref={hintRef} className="destinations__hint">
            Slide to browse packages · click one to open
          </p>
        ) : (
          <span ref={hintRef} hidden />
        )}
      </div>

      {useStrip ? (
        <div
          ref={stripRef}
          className="destinations__strip"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onMouseEnter={reduceMotion ? undefined : pauseAuto}
          onMouseLeave={reduceMotion || selected ? undefined : scheduleResume}
          role="region"
          aria-label="Destination packages — slide to browse"
        >
          <div ref={trackRef} className="destinations__track">
            {stripItems.map(({ item, duplicate }, index) => (
              <DestinationCard
                key={`${item.id}-${duplicate ? 'dup' : 'main'}-${index}`}
                destination={item}
                selectedId={selected?.id}
                onOpen={openDestination}
                duplicate={duplicate}
              />
            ))}
          </div>
        </div>
      ) : (
        <div ref={stripRef} className="destinations__grid">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              selectedId={selected?.id}
              onOpen={openDestination}
            />
          ))}
        </div>
      )}

      <DestinationModal
        destination={selected}
        onClose={closeDestination}
        onPlanJourney={planJourney}
      />

      <VehicleModal
        isOpen={enquiryOpen}
        vehicle={enquiryVehicle}
        onClose={() => setEnquiryOpen(false)}
      />
    </section>
  );
};

export default Destinations;
