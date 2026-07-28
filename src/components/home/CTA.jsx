import { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { getBookingWhatsAppUrl, getPhoneHref } from '../../config/contact';
import { ctaContent } from '../../data/cta';
import './CTA.css';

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

const CTA = () => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const whatsappUrl = useMemo(
    () => getBookingWhatsAppUrl(ctaContent.primaryCta.message),
    []
  );
  const phoneHref = useMemo(() => getPhoneHref(), []);

  return (
    <section
      ref={ref}
      className="cta"
      id={ctaContent.id}
      aria-labelledby="cta-heading"
    >
      <div className="cta__inner">
        <motion.div
          className="cta__copy"
          variants={fadeUp(reduceMotion)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <h2 id="cta-heading" className="cta__heading">
            {ctaContent.title}
          </h2>
          <p className="cta__body">{ctaContent.body}</p>
        </motion.div>

        <motion.div
          className="cta__actions"
          variants={fadeUp(reduceMotion, 0.12)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <a
            className="cta__btn cta__btn--primary"
            href={whatsappUrl || phoneHref}
            target={whatsappUrl ? '_blank' : undefined}
            rel={whatsappUrl ? 'noopener noreferrer' : undefined}
          >
            {ctaContent.primaryCta.label}
          </a>
          <a className="cta__btn cta__btn--secondary" href={phoneHref}>
            {ctaContent.secondaryCta.label}
          </a>
        </motion.div>

        <motion.p
          className="cta__phone"
          variants={fadeUp(reduceMotion, 0.2)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="cta__phoneLabel">Phone</span>
          <a className="cta__phoneLink" href={phoneHref}>
            {ctaContent.phoneDisplay}
          </a>
        </motion.p>
      </div>
    </section>
  );
};

export default CTA;
