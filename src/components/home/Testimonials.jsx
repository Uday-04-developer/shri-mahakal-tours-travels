import { useCallback, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  testimonials,
  testimonialStats,
  testimonialsSection,
} from '../../data/testimonials';
import './Testimonials.css';

const DRIFT_PX_PER_SEC = 38;
const RESUME_DELAY_MS = 900;
const DRAG_CLICK_THRESHOLD = 8;

const fadeUp = (reduceMotion, delay = 0) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const StarRow = ({ rating }) => (
  <span className="testimonials__stars" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: rating }, (_, index) => (
      <span key={index} className="testimonials__star" aria-hidden="true">
        ★
      </span>
    ))}
  </span>
);

const ReviewCard = ({ review, duplicate = false }) => (
  <article
    className="testimonials__card"
    tabIndex={duplicate ? -1 : undefined}
    aria-hidden={duplicate ? true : undefined}
  >
    <div className="testimonials__cardTop">
      <StarRow rating={review.rating} />
      <span className="testimonials__tag">{review.tag}</span>
    </div>
    <blockquote className="testimonials__quote">
      <p>“{review.quote}”</p>
    </blockquote>
    <footer className="testimonials__author">
      <cite className="testimonials__name">{review.name}</cite>
    </footer>
  </article>
);

const Testimonials = () => {
  const reduceMotion = useReducedMotion();
  const introRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.45 });
  const hintRef = useRef(null);
  const stripRef = useRef(null);
  const trackRef = useRef(null);

  const xPosRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const pointerDownRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragOriginRef = useRef(0);
  const axisLockRef = useRef(null); // 'x' | 'y' | null
  const resumeTimerRef = useRef(null);
  const tickerFnRef = useRef(null);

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
        trackRef.current.style.transform = `translate3d(${next}px, 0, 0)`;
      }
    },
    [wrapX],
  );

  const measureLoop = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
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
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  }, []);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const track = trackRef.current;
    if (!track) return undefined;

    let cancelled = false;
    let rafId = 0;
    let last = performance.now();

    const start = () => {
      if (cancelled || tickerFnRef.current) return;
      measureLoop();
      applyX(xPosRef.current);

      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!pausedRef.current && !draggingRef.current) {
          applyX(xPosRef.current - DRIFT_PX_PER_SEC * dt);
        }
        rafId = requestAnimationFrame(tick);
      };

      tickerFnRef.current = tick;
      rafId = requestAnimationFrame(tick);
    };

    const bootId = window.requestAnimationFrame(() => {
      start();
    });

    const onResize = () => {
      const progress =
        loopWidthRef.current > 0 ? xPosRef.current / -loopWidthRef.current : 0;
      measureLoop();
      applyX(-progress * loopWidthRef.current);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(bootId);
      window.cancelAnimationFrame(rafId);
      tickerFnRef.current = null;
      window.removeEventListener('resize', onResize);
    };
  }, [reduceMotion, measureLoop, applyX]);

  useEffect(
    () => () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    },
    [],
  );

  // Non-passive wheel so trackpad / shift+wheel can slide the strip
  useEffect(() => {
    if (reduceMotion) return undefined;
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
  }, [reduceMotion, pauseAuto, applyX, scheduleResume]);

  const onPointerDown = (event) => {
    if (reduceMotion || event.button === 2) return;
    pointerDownRef.current = true;
    draggingRef.current = false;
    axisLockRef.current = null;
    dragStartXRef.current = event.clientX;
    dragStartYRef.current = event.clientY;
    dragOriginRef.current = xPosRef.current;
  };

  const onPointerMove = (event) => {
    if (!pointerDownRef.current) return;
    const dx = event.clientX - dragStartXRef.current;
    const dy = event.clientY - dragStartYRef.current;

    if (!axisLockRef.current) {
      if (Math.abs(dx) < DRAG_CLICK_THRESHOLD && Math.abs(dy) < DRAG_CLICK_THRESHOLD) {
        return;
      }
      axisLockRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (axisLockRef.current === 'y') {
        pointerDownRef.current = false;
        return;
      }
    }

    if (axisLockRef.current !== 'x') return;

    if (!draggingRef.current) {
      draggingRef.current = true;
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

  const onStripLeave = () => {
    if (draggingRef.current) return;
    scheduleResume();
  };

  const stripItems = reduceMotion
    ? testimonials.map((item) => ({ item, duplicate: false }))
    : [
        ...testimonials.map((item) => ({ item, duplicate: false })),
        ...testimonials.map((item) => ({ item, duplicate: true })),
      ];

  return (
    <section
      className="testimonials"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <motion.div
        ref={introRef}
        className="testimonials__intro"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={introInView ? 'visible' : 'hidden'}
      >
        <p className="testimonials__eyebrow">{testimonialsSection.eyebrow}</p>
        <h2 id="testimonials-heading" className="testimonials__heading">
          {testimonialsSection.title}
        </h2>
        <p className="testimonials__lead">{testimonialsSection.description}</p>
        {!reduceMotion ? (
          <p ref={hintRef} className="testimonials__hint">
            Slide to browse reviews
          </p>
        ) : (
          <span ref={hintRef} hidden />
        )}
      </motion.div>

      <ul className="testimonials__stats" aria-label="Trust highlights">
        {testimonialStats.map((stat, index) => (
          <motion.li
            key={stat.label}
            className="testimonials__stat"
            variants={fadeUp(reduceMotion, 0.08 + index * 0.06)}
            initial="hidden"
            animate={introInView ? 'visible' : 'hidden'}
          >
            <p className="testimonials__statValue">
              {stat.value}
              {stat.suffix ? (
                <span className="testimonials__statStars" aria-hidden="true">
                  {stat.suffix}
                </span>
              ) : null}
            </p>
            <p className="testimonials__statLabel">{stat.label}</p>
          </motion.li>
        ))}
      </ul>

      <div
        ref={stripRef}
        className={`testimonials__strip${reduceMotion ? ' testimonials__strip--static' : ''}`}
        onPointerDown={reduceMotion ? undefined : onPointerDown}
        onPointerMove={reduceMotion ? undefined : onPointerMove}
        onPointerUp={reduceMotion ? undefined : endPointer}
        onPointerCancel={reduceMotion ? undefined : endPointer}
        onMouseEnter={reduceMotion ? undefined : pauseAuto}
        onMouseLeave={reduceMotion ? undefined : onStripLeave}
        onFocusCapture={reduceMotion ? undefined : pauseAuto}
        onBlurCapture={reduceMotion ? undefined : scheduleResume}
        role="region"
        aria-label="Traveller reviews — slide to browse"
      >
        <div ref={trackRef} className="testimonials__track">
          {stripItems.map(({ item, duplicate }, index) => (
            <ReviewCard
              key={`${item.id}-${duplicate ? 'dup' : 'main'}-${index}`}
              review={item}
              duplicate={duplicate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
