import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { journey } from '../../data/journey';
import TiltedCard from '../ui/TiltedCard';
import CurvedLoop from '../ui/CurvedLoop';
import './Journey.css';

const fadeUp = (reduceMotion, delay = 0) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const JourneyChapter = ({ chapter, index }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <article
      ref={ref}
      className={`journey__chapter journey__chapter--${index % 2 === 0 ? 'left' : 'right'}`}
      aria-labelledby={`journey-year-${chapter.year}`}
    >
      <motion.p
        id={`journey-year-${chapter.year}`}
        className="journey__year"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {chapter.year}
      </motion.p>

      <div className="journey__copy">
        {chapter.lines.map((line, lineIndex) => (
          <motion.p
            key={`${chapter.id}-${line}`}
            className={`journey__text${lineIndex === 0 ? ' journey__text--lead' : ''}`}
            variants={fadeUp(reduceMotion, 0.12 + lineIndex * 0.12)}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {line}
          </motion.p>
        ))}
      </div>

      <motion.div
        className="journey__figure"
        variants={fadeUp(reduceMotion, 0.45)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <TiltedCard
          imageSrc={chapter.image}
          altText={chapter.imageAlt}
          captionText={String(chapter.year)}
          containerHeight="100%"
          containerWidth="100%"
          imageHeight="100%"
          imageWidth="100%"
          rotateAmplitude={12}
          scaleOnHover={1.06}
          showMobileWarning={false}
          showTooltip
        />
      </motion.div>
    </article>
  );
};

const Journey = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001,
  });
  const lineScale = useTransform(lineProgress, [0, 1], [0.08, 1]);

  return (
    <section
      ref={sectionRef}
      className="journey"
      id="journey"
      aria-labelledby="journey-heading"
    >
      <div className="journey__curvedLoop">
        <CurvedLoop
        marqueeText="Welcome ✦ To ✦ Shri Mahakal Tours & Travels ✦ Where Every Journey Becomes A Memory ✦ Since 2004 ✦ "
          speed={2}
          curveAmount={140}
          direction="left"
          interactive
          className="journey__curvedText"
        />
      </div>

      <div className="journey__intro">
        <h2 id="journey-heading" className="journey__eyebrow">
          Our Journey
        </h2>
      </div>

      <div className="journey__track">
        <div className="journey__spine" aria-hidden="true">
          <motion.span
            className="journey__spine-progress"
            style={reduceMotion ? { scaleY: 1 } : { scaleY: lineScale }}
          />
        </div>

        <div className="journey__chapters">
          {journey.map((chapter, index) => (
            <JourneyChapter key={chapter.id} chapter={chapter} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
