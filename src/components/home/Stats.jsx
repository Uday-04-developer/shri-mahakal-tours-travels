import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { stats } from '../../data/stats';
import './Stats.css';

const parseStatValue = (value) => {
  const match = String(value).match(/^(\d+)(.*)$/);
  if (!match) {
    return { target: 0, suffix: value };
  }

  return {
    target: Number(match[1]),
    suffix: match[2] ?? '',
  };
};

const useCountUp = (target, isInView, reduceMotion, duration = 1400) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) {
      return undefined;
    }

    let frameId = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [duration, isInView, reduceMotion, target]);

  if (reduceMotion) {
    return target;
  }

  return count;
};

const StatItem = ({ value, label, index }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const { target, suffix } = parseStatValue(value);
  const count = useCountUp(target, isInView, reduceMotion);

  return (
    <motion.li
      ref={ref}
      className="stats__item"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <p className="stats__value" aria-label={`${value} ${label}`}>
        <span aria-hidden="true">
          {count}
          {suffix}
        </span>
      </p>
      <p className="stats__label">{label}</p>
    </motion.li>
  );
};

const Stats = () => {
  const reduceMotion = useReducedMotion();
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.8 });

  return (
    <section className="stats" id="numbers" aria-labelledby="stats-heading">
      <motion.div
        ref={headingRef}
        className="stats__intro"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 id="stats-heading" className="stats__eyebrow">
          Journey in Numbers
        </h2>
      </motion.div>

      <ul className="stats__grid">
        {stats.map((stat, index) => (
          <StatItem
            key={stat.label}
            value={stat.value}
            label={stat.label}
            index={index}
          />
        ))}
      </ul>
    </section>
  );
};

export default Stats;
