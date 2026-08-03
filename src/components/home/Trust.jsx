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
import { fleetEvolution } from '../../data/fleetEvolution';
import AnimatedVehicleStack from '../ui/AnimatedVehicleStack';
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

const Trust = () => {
  const reduceMotion = useReducedMotion();
  const introRef = useRef(null);
  const artRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.45 });
  const artInView = useInView(artRef, { once: true, amount: 0.35 });

  return (
    <section className="trust" id="trust" aria-labelledby="trust-heading">
      <div className="trust__layout">
        <motion.div
          ref={artRef}
          className="trust__art"
          variants={fadeUp(reduceMotion, 0.08)}
          initial="hidden"
          animate={artInView ? 'visible' : 'hidden'}
        >
          <div className="trust__artFrame trust__artFrame--vehicles">
            <p className="trust__artEyebrow">From 2004 to today</p>
            <AnimatedVehicleStack
              vehicles={fleetEvolution}
              className="trust__vehicleStack"
            />
          </div>
        </motion.div>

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
