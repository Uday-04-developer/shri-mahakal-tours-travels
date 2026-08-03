import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LuX } from 'react-icons/lu';
import PlanJourneyCta from './PlanJourneyCta';
import './DestinationModal.css';

const DestinationModal = ({ destination, onClose, onPlanJourney }) => {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!destination) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    document.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus?.(), 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [destination, onClose]);

  return createPortal(
    <AnimatePresence mode="wait">
      {destination ? (
        <motion.div
          key={destination.id}
          className="destinationModal"
          role="presentation"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.28 }}
        >
          <motion.div
            className="destinationModal__backdrop"
            role="presentation"
            aria-hidden="true"
            initial={false}
            animate={{ opacity: 1 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            className="destinationModal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`destination-modal-${destination.id}`}
            layoutId={reduceMotion ? undefined : `destination-card-${destination.id}`}
            initial={
              reduceMotion
                ? false
                : { opacity: 0.85, scale: 0.92, rotateX: 18, y: 28 }
            }
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, rotateX: 8, y: 12 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 22, mass: 0.85 }
            }
            style={{ transformPerspective: 900 }}
          >
            <motion.div
              className="destinationModal__media"
              layoutId={
                reduceMotion ? undefined : `destination-image-${destination.id}`
              }
            >
              <img
                src={destination.image}
                alt={destination.alt}
                className="destinationModal__image"
              />
              <div className="destinationModal__mediaShade" aria-hidden="true" />
            </motion.div>

            <div className="destinationModal__body">
              <button
                ref={closeRef}
                type="button"
                className="destinationModal__close"
                onClick={onClose}
                aria-label="Close"
              >
                <LuX aria-hidden="true" />
              </button>

              <p className="destinationModal__category">{destination.category}</p>
              <h2
                id={`destination-modal-${destination.id}`}
                className="destinationModal__title"
              >
                {destination.title}
              </h2>
              <p className="destinationModal__description">{destination.description}</p>

              <div className="destinationModal__meta">
                <div className="destinationModal__metaItem">
                  <span className="destinationModal__metaLabel">Best time</span>
                  <span className="destinationModal__metaValue">{destination.bestTime}</span>
                </div>
                <div className="destinationModal__metaItem">
                  <span className="destinationModal__metaLabel">Duration</span>
                  <span className="destinationModal__metaValue">{destination.duration}</span>
                </div>
              </div>

              <div className="destinationModal__block">
                <h3 className="destinationModal__blockTitle">Popular stopovers</h3>
                <ol className="destinationModal__route">
                  {destination.route.map((stop, index) => (
                    <li key={stop} className="destinationModal__stop">
                      <span className="destinationModal__stopName">{stop}</span>
                      {index < destination.route.length - 1 ? (
                        <span className="destinationModal__stopArrow" aria-hidden="true">
                          ↓
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>

              {destination.attractions?.length ? (
                <div className="destinationModal__block">
                  <h3 className="destinationModal__blockTitle">Key attractions</h3>
                  <ul className="destinationModal__chips">
                    {destination.attractions.map((place) => (
                      <li
                        key={place}
                        className="destinationModal__chip destinationModal__chip--soft"
                      >
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="destinationModal__block">
                <h3 className="destinationModal__blockTitle">Suitable vehicles</h3>
                <ul className="destinationModal__chips">
                  {destination.vehicles.map((vehicle) => (
                    <li key={vehicle} className="destinationModal__chip">
                      {vehicle}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="destinationModal__block">
                <h3 className="destinationModal__blockTitle">Ideal for</h3>
                <ul className="destinationModal__chips">
                  {destination.idealFor.map((item) => (
                    <li key={item} className="destinationModal__chip destinationModal__chip--soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <PlanJourneyCta
                className="destinationModal__cta"
                onClick={() => onPlanJourney?.(destination)}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
};

export default DestinationModal;
