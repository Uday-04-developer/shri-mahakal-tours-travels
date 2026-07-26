import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { experiences } from '../../data/experiences';
import './Experiences.css';

const fadeUp = (reduceMotion, delay = 0) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const ExperienceRow = ({ experience, index, isFeatured, isPrimaryCta }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const layout = index % 2 === 0 ? 'left' : 'right';

  return (
    <article
      ref={ref}
      className={`experiences__row experiences__row--${layout}${isFeatured ? ' experiences__row--featured' : ''}`}
      aria-labelledby={`experience-${experience.id}`}
    >
      <motion.figure
        className="experiences__media"
        variants={fadeUp(reduceMotion, 0.05)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <img
          className="experiences__image"
          src={experience.image}
          alt={experience.alt}
          width={1400}
          height={900}
          loading="lazy"
        />
      </motion.figure>

      <div className="experiences__copy">
        <motion.h3
          id={`experience-${experience.id}`}
          className="experiences__title"
          variants={fadeUp(reduceMotion, 0.12)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {experience.title}
        </motion.h3>

        <motion.p
          className="experiences__description"
          variants={fadeUp(reduceMotion, 0.22)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {experience.description}
        </motion.p>

        <motion.a
          className={`experiences__cta${isPrimaryCta ? ' experiences__cta--primary' : ' experiences__cta--subtle'}`}
          href="#contact"
          variants={fadeUp(reduceMotion, 0.32)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {experience.cta}
        </motion.a>
      </div>
    </article>
  );
};

const Experiences = () => {
  const reduceMotion = useReducedMotion();
  const introRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.7 });
  const lastIndex = experiences.length - 1;

  return (
    <section
      className="experiences"
      id="services"
      aria-labelledby="experiences-heading"
    >
      <motion.div
        ref={introRef}
        className="experiences__intro"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={introInView ? 'visible' : 'hidden'}
      >
        <p className="experiences__eyebrow">Travel Experiences</p>
        <h2 id="experiences-heading" className="experiences__heading">
          Ways we travel together.
        </h2>
      </motion.div>

      <div className="experiences__list">
        {experiences.map((experience, index) => (
          <ExperienceRow
            key={experience.id}
            experience={experience}
            index={index}
            isFeatured={index === 0}
            isPrimaryCta={index === lastIndex}
          />
        ))}
      </div>
    </section>
  );
};

export default Experiences;
