import { motion, useReducedMotion } from 'framer-motion';
import './Hero.css';

/* Replace with local cinematic footage when assets are ready */
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2400&q=80';

const fadeUp = (delay, reduceMotion) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <motion.div
        className="hero__media"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 1.2, ease: 'easeOut' }}
      >
        <img
          className="hero__image"
          src={HERO_IMAGE}
          alt=""
          role="presentation"
          width={2400}
          height={1350}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__overlay" aria-hidden="true" />
      </motion.div>

      <div className="hero__content">
        <motion.h1
          id="hero-heading"
          className="hero__headline"
          variants={fadeUp(0.35, reduceMotion)}
          initial="hidden"
          animate="visible"
        >
          <span className="hero__headline-line">Every Journey.</span>
          <span className="hero__headline-line">Every Blessing.</span>
        </motion.h1>

        <motion.p
          className="hero__subheading"
          variants={fadeUp(0.7, reduceMotion)}
          initial="hidden"
          animate="visible"
        >
          <span className="hero__subheading-lead">Taxi &amp; cab service in Sehore since 2004.</span>
          Local taxis, outstation cabs, airport and railway transfers, and pilgrimage
          journeys across Madhya Pradesh.
        </motion.p>

        <motion.div
          className="hero__actions"
          variants={fadeUp(1.05, reduceMotion)}
          initial="hidden"
          animate="visible"
        >
          <a className="hero__btn hero__btn--primary" href="#contact">
            Book Your Journey
          </a>
          <a className="hero__btn hero__btn--secondary" href="#journey">
            Discover Our Story
          </a>
        </motion.div>
      </div>

      <motion.a
        className="hero__scroll"
        href="#journey"
        aria-label="Scroll to our journey"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.6, delay: 1.4 }}
      >
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-icon" aria-hidden="true" />
      </motion.a>
    </section>
  );
};

export default Hero;
