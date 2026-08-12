import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  pilgrimageIntro,
  pilgrimageQuote,
  pilgrimageStats,
  pilgrimageStops,
} from '../../data/pilgrimage';
import TiltedCard from '../ui/TiltedCard';
import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import './Pilgrimage.css';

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

const PilgrimageStat = ({ stat, index }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.55 });
  const { target, suffix } = parseStatValue(stat.value);
  const count = useCountUp(target, isInView, reduceMotion);

  return (
    <motion.li
      ref={ref}
      className="pilgrimage__stat"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.68, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <p className="pilgrimage__statValue" aria-label={`${stat.value} ${stat.label}`}>
        <span aria-hidden="true">
          {count}
          {suffix}
        </span>
      </p>
      <p className="pilgrimage__statLabel">{stat.label}</p>
    </motion.li>
  );
};

const PilgrimageStop = ({ stop, index }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const isLeft = index % 2 === 0;

  return (
    <article
      ref={ref}
      className={`pilgrimage__stop pilgrimage__stop--${isLeft ? 'left' : 'right'}`}
      aria-labelledby={`pilgrimage-stop-${stop.id}`}
    >
      <motion.div
        className="pilgrimage__markerWrap"
        variants={fadeUp(reduceMotion, 0.04)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <span className="pilgrimage__marker" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </motion.div>

      <motion.div
        className="pilgrimage__card"
        variants={fadeUp(reduceMotion, 0.12)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <p className="pilgrimage__stopMeta">Stop {String(index + 1).padStart(2, '0')}</p>
        <h3 id={`pilgrimage-stop-${stop.id}`} className="pilgrimage__stopTitle">
          {stop.name}
        </h3>
        <p className="pilgrimage__stopDescription">{stop.description}</p>

        {stop.image ? (
          <div className="pilgrimage__media">
            <TiltedCard
              imageSrc={stop.image}
              altText={stop.alt || stop.name}
              captionText={stop.name}
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={12}
              scaleOnHover={1.06}
              showMobileWarning={false}
              showTooltip
            />
          </div>
        ) : null}
      </motion.div>
    </article>
  );
};

const Pilgrimage = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const quoteRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.45 });
  const quoteInView = useInView(quoteRef, { once: true, amount: 0.6 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 65%', 'end 75%'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const lineScale = useTransform(lineProgress, [0, 1], [0.02, 1]);

  return (
    <section
      ref={sectionRef}
      className="pilgrimage"
      id="pilgrimage"
      aria-labelledby="pilgrimage-heading"
    >
      <motion.div
        ref={introRef}
        className="pilgrimage__intro"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={introInView ? 'visible' : 'hidden'}
      >
        <p className="pilgrimage__eyebrow">{pilgrimageIntro.eyebrow}</p>
        <h2 id="pilgrimage-heading" className="pilgrimage__heading">
          {pilgrimageIntro.title}
        </h2>
        <p className="pilgrimage__lead">{pilgrimageIntro.description}</p>
        <p className="pilgrimage__more">
          <Link className="quietLink" to="/destinations/ujjain">
            Ujjain
            <LuArrowUpRight aria-hidden="true" />
          </Link>
          <Link className="quietLink" to="/destinations/omkareshwar">
            Omkareshwar
            <LuArrowUpRight aria-hidden="true" />
          </Link>
        </p>
      </motion.div>

      <div className="pilgrimage__timeline">
        <div className="pilgrimage__line" aria-hidden="true">
          <motion.span
            className="pilgrimage__lineProgress"
            style={reduceMotion ? { scaleY: 1 } : { scaleY: lineScale }}
          />
        </div>

        <div className="pilgrimage__stops">
          {pilgrimageStops.map((stop, index) => (
            <PilgrimageStop key={stop.id} stop={stop} index={index} />
          ))}
        </div>
      </div>

      <ul className="pilgrimage__stats" aria-label="Pilgrimage travel experience in numbers">
        {pilgrimageStats.map((stat, index) => (
          <PilgrimageStat key={stat.label} stat={stat} index={index} />
        ))}
      </ul>

      <motion.blockquote
        ref={quoteRef}
        className="pilgrimage__quote"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={quoteInView ? 'visible' : 'hidden'}
      >
        <p>{pilgrimageQuote}</p>
      </motion.blockquote>
    </section>
  );
};

export default Pilgrimage;
