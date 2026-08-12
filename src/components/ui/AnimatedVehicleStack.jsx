import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import './AnimatedVehicleStack.css';

/**
 * Fleet evolution stack — Aceternity “Animated Testimonials” image pattern
 * (framer-motion), adapted for vehicles. Manual prev/next only (no autoplay).
 * Image fills the stage (object-fit: cover); model / brand / year sit below.
 */
const AnimatedVehicleStack = ({ vehicles = [], className = '' }) => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );
  const count = vehicles.length;

  // Stable tilts — same every render (not Math.random)
  const rotations = useMemo(
    () => vehicles.map((_, i) => ((i * 9) % 17) - 8),
    [vehicles],
  );

  const handleNext = useCallback(() => {
    if (count < 2) return;
    setActive((prev) => (prev + 1) % count);
  }, [count]);

  const handlePrev = useCallback(() => {
    if (count < 2) return;
    setActive((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsVisible((prev) =>
          prev === entry.isIntersecting ? prev : entry.isIntersecting,
        );
      },
      { rootMargin: '80px 0px', threshold: 0 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  if (count === 0) return null;

  const canFloat = isVisible && !reduceMotion;
  const current = vehicles[active];

  return (
    <div
      ref={rootRef}
      className={`vehicleStack${className ? ` ${className}` : ''}`}
      aria-roledescription="carousel"
      aria-label="Our fleet from the first car to today"
    >
      <div className="vehicleStack__stage">
        {vehicles.map((vehicle, index) => {
          const isActive = index === active;
          const tilt = reduceMotion ? 0 : rotations[index];

          return (
            <motion.div
              key={vehicle.id}
              className={`vehicleStack__card${isActive ? ' vehicleStack__card--active' : ''}`}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0.7,
                scale: isActive ? 1 : 0.95,
                rotate: isActive ? 0 : tilt,
                zIndex: isActive ? 40 : count + 2 - index,
                y: canFloat && isActive ? [0, -12, 0] : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                ease: 'easeInOut',
                y: {
                  duration: reduceMotion ? 0 : 6,
                  repeat: canFloat && isActive ? Infinity : 0,
                  ease: 'easeInOut',
                },
              }}
              style={{ transformOrigin: 'center bottom' }}
              aria-hidden={!isActive}
            >
              <img
                className="vehicleStack__image"
                src={vehicle.src}
                alt=""
                draggable={false}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </motion.div>
          );
        })}
      </div>

      <div className="vehicleStack__meta">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="vehicleStack__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeInOut' }}
          >
            <p className="vehicleStack__year">{current.year}</p>
            <h3 className="vehicleStack__model">{current.modelName}</h3>
            <p className="vehicleStack__brand">{current.brandName}</p>
            {current.note ? (
              <p className="vehicleStack__note">
                {current.note.split(' ').map((word, index) => (
                  <motion.span
                    key={`${current.id}-${index}`}
                    className="vehicleStack__word"
                    initial={
                      reduceMotion
                        ? false
                        : { filter: 'blur(8px)', opacity: 0, y: 4 }
                    }
                    animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                      delay: reduceMotion ? 0 : 0.02 * index,
                      ease: 'easeInOut',
                    }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </p>
            ) : null}
          </motion.div>
        </AnimatePresence>

        {count > 1 ? (
          <div className="vehicleStack__controls">
            <button
              type="button"
              className="vehicleStack__btn"
              aria-label="Previous vehicle"
              onClick={handlePrev}
            >
              <LuChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="vehicleStack__btn"
              aria-label="Next vehicle"
              onClick={handleNext}
            >
              <LuChevronRight aria-hidden="true" />
            </button>
            <p className="vehicleStack__count" aria-live="polite">
              {active + 1} / {count}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AnimatedVehicleStack;
