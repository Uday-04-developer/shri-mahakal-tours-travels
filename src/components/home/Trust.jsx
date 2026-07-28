import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  LuBadgeCheck,
  LuBus,
  LuClock3,
  LuMapPinned,
  LuShieldCheck,
  LuWallet,
} from 'react-icons/lu';
import { trustPoints, trustSection } from '../../data/trust';
import './Trust.css';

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

const iconMap = {
  history: LuClock3,
  driver: LuBadgeCheck,
  shield: LuShieldCheck,
  seat: LuBus,
  route: LuMapPinned,
  pricing: LuWallet,
};

const TrustPoint = ({ point, index }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const Icon = iconMap[point.icon] ?? LuBadgeCheck;

  return (
    <motion.li
      ref={ref}
      className="trust__item"
      variants={fadeUp(reduceMotion, index * 0.08)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      <span className="trust__icon" aria-hidden="true">
        <Icon />
      </span>
      <div className="trust__itemCopy">
        <h3 className="trust__itemTitle">{point.title}</h3>
        <p className="trust__itemDescription">{point.description}</p>
      </div>
    </motion.li>
  );
};

const TrustIllustration = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="trust__art"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="trust__artFrame"
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <svg
          className="trust__artSvg"
          viewBox="0 0 520 520"
          role="img"
          aria-label="Abstract illustration of a trusted family travel journey"
        >
          <rect x="66" y="76" width="388" height="368" rx="32" className="trust__artPanel" />
          <path
            d="M140 370C170 332 213 312 256 312C302 312 345 335 378 372"
            className="trust__artRoute"
          />
          <path
            d="M170 228C197 196 228 180 260 180C292 180 323 196 350 228"
            className="trust__artRoute trust__artRoute--soft"
          />
          <circle cx="170" cy="228" r="12" className="trust__artDot" />
          <circle cx="350" cy="228" r="12" className="trust__artDot" />
          <circle cx="256" cy="312" r="14" className="trust__artDot trust__artDot--active" />
          <path
            d="M158 300H362C378 300 390 312 390 328V352C390 369 378 382 362 382H158C142 382 130 369 130 352V328C130 312 142 300 158 300Z"
            className="trust__artVehicle"
          />
          <path
            d="M178 272H342C355 272 366 281 370 294L374 300H146L150 294C154 281 165 272 178 272Z"
            className="trust__artVehicle"
          />
          <rect x="172" y="314" width="66" height="28" rx="10" className="trust__artWindow" />
          <rect x="246" y="314" width="66" height="28" rx="10" className="trust__artWindow" />
          <rect x="320" y="314" width="36" height="28" rx="10" className="trust__artWindow" />
          <circle cx="186" cy="382" r="18" className="trust__artWheel" />
          <circle cx="334" cy="382" r="18" className="trust__artWheel" />
          <path
            d="M238 146L256 120L274 146H304L280 172L290 206L256 186L222 206L232 172L208 146H238Z"
            className="trust__artStar"
          />
        </svg>

        <div className="trust__artBadge trust__artBadge--top">Since 2004</div>
        <div className="trust__artBadge trust__artBadge--bottom">Family journeys with care</div>
      </motion.div>
    </motion.div>
  );
};

const Trust = () => {
  const reduceMotion = useReducedMotion();
  const introRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.45 });

  return (
    <section className="trust" id="trust" aria-labelledby="trust-heading">
      <div className="trust__layout">
        <TrustIllustration />

        <div className="trust__content">
          <motion.div
            ref={introRef}
            className="trust__intro"
            variants={fadeUp(reduceMotion)}
            initial="hidden"
            animate={introInView ? 'visible' : 'hidden'}
          >
            <p className="trust__eyebrow">{trustSection.eyebrow}</p>
            <h2 id="trust-heading" className="trust__heading">
              {trustSection.title}
            </h2>
            <p className="trust__lead">{trustSection.description}</p>
          </motion.div>

          <ul className="trust__list">
            {trustPoints.map((point, index) => (
              <TrustPoint key={point.id} point={point} index={index} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Trust;
