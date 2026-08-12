import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import { services } from '../../data/services';
import TiltedCard from '../ui/TiltedCard';
import PlanJourneyCta from '../ui/PlanJourneyCta';
import './Services.css';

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

const ServiceRow = ({ service, index, isFeatured, isPrimaryCta }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const layout = index % 2 === 0 ? 'left' : 'right';

  return (
    <article
      ref={ref}
      className={`services__row services__row--${layout}${isFeatured ? ' services__row--featured' : ''}`}
      aria-labelledby={`service-${service.id}`}
    >
      <motion.div
        className="services__media"
        variants={fadeUp(reduceMotion, 0.05)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <TiltedCard
          imageSrc={service.image}
          altText={service.alt}
          captionText={service.title}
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

      <div className="services__copy">
        <motion.h3
          id={`service-${service.id}`}
          className="services__title"
          variants={fadeUp(reduceMotion, 0.12)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {service.title}
        </motion.h3>

        <motion.p
          className="services__description"
          variants={fadeUp(reduceMotion, 0.22)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {service.description}
        </motion.p>

        <motion.div
          variants={fadeUp(reduceMotion, 0.32)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <PlanJourneyCta
            className={`planJourneyCta--compact services__cta${
              isPrimaryCta ? ' services__cta--primary' : ' services__cta--subtle'
            }`}
            href="#contact"
            label={service.cta}
            revealLabel={
              service.cta === 'Enquire Now' ? "Let's talk" : "Let's go"
            }
          />
        </motion.div>
      </div>
    </article>
  );
};

const Services = () => {
  const reduceMotion = useReducedMotion();
  const introRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.7 });
  const lastIndex = services.length - 1;

  return (
    <section className="services" id="services" aria-labelledby="services-heading">
      <motion.div
        ref={introRef}
        className="services__intro"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={introInView ? 'visible' : 'hidden'}
      >
        <p className="services__eyebrow">Travel Experiences</p>
        <h2 id="services-heading" className="services__heading">
          Ways we travel together.
        </h2>
        <p className="services__more">
          <Link className="quietLink" to="/services">
            Explore services
            <LuArrowUpRight aria-hidden="true" />
          </Link>
        </p>
      </motion.div>

      <div className="services__list">
        {services.map((service, index) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={index}
            isFeatured={index === 0}
            isPrimaryCta={index === lastIndex}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
