import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import EnquiryForm from './EnquiryForm';
import './VehicleModal.css';

const focusableSelector =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const VehicleModal = ({ isOpen, vehicle, onClose }) => {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  const modalTitle = useMemo(() => {
    const cat = vehicle?.category ? String(vehicle.category) : '';
    const t = vehicle?.title ? String(vehicle.title) : '';
    const line = [cat, t].filter(Boolean).join(' — ');
    return line || 'Vehicle Enquiry';
  }, [vehicle]);

  useEffect(() => {
    if (!isOpen) return undefined;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    const handleTabTrap = (event) => {
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusables = Array.from(panel.querySelectorAll(focusableSelector));
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('keydown', handleTabTrap);

    const t = window.setTimeout(() => closeButtonRef.current?.focus?.(), 0);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('keydown', handleTabTrap);
      previouslyFocusedRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !vehicle) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="vehicleModal__overlay"
        role="presentation"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose?.();
        }}
      >
        <motion.div
          ref={panelRef}
          className="vehicleModal__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-heading"
          initial={reduceMotion ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: 16, opacity: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="vehicleModal__header">
            <div className="vehicleModal__headerText">
              <h2 id="vehicle-modal-heading" className="vehicleModal__heading">
                New Vehicle Enquiry
              </h2>
              <p className="vehicleModal__subheading">{modalTitle}</p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="vehicleModal__close"
              onClick={onClose}
              aria-label="Close enquiry modal"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="vehicleModal__pricing" aria-label="Pricing notes">
            <p className="vehicleModal__pricingTitle">
              {vehicle.rate ? 'Indicative rate' : 'Transparent Pricing'}
            </p>
            {vehicle.rate ? (
              <>
                <p className="vehicleModal__rate">{vehicle.rate.label}</p>
                <p className="vehicleModal__pricingLine">{vehicle.rate.note}.</p>
                <p className="vehicleModal__pricingLine">
                  Final quotation still depends on route, dates, and journey type.
                </p>
              </>
            ) : (
              <>
                <p className="vehicleModal__pricingLine">Every journey is different.</p>
                <p className="vehicleModal__pricingLine">Your quotation is prepared based on:</p>
                <ul className="vehicleModal__pricingList">
                  <li>Route</li>
                  <li>Vehicle</li>
                  <li>Travel Dates</li>
                  <li>Journey Type</li>
                </ul>
              </>
            )}
          </div>

          <EnquiryForm vehicle={vehicle} onRequestClose={onClose} />
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

export default VehicleModal;
