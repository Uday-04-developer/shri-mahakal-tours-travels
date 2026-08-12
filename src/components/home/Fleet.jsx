import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { fleet, fleetTrust } from '../../data/fleet';
import TiltedCard from '../ui/TiltedCard';
import PlanJourneyCta from '../ui/PlanJourneyCta';
import VehicleModal from '../fleet/VehicleModal';
import SpinViewer from '../fleet/SpinViewer';
import './Fleet.css';

const fadeUp = (reduceMotion, delay = 0) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const FleetCard = ({ vehicle, index, onEnquire }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const hasSpin = Array.isArray(vehicle.spinFrames) && vehicle.spinFrames.length > 1;

  return (
    <article ref={ref} className="fleet__item">
      <motion.div
        className={`fleet__media${hasSpin ? ' fleet__media--spin' : ''}`}
        variants={fadeUp(reduceMotion, index * 0.08)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {hasSpin ? (
          <SpinViewer
            frames={vehicle.spinFrames}
            alt={vehicle.alt}
            brandName={vehicle.brandName}
            modelName={vehicle.modelName}
            heightTighten={vehicle.spinHeightTighten}
            hint="Drag to spin"
          />
        ) : (
          <TiltedCard
            imageSrc={vehicle.image}
            altText={vehicle.alt}
            captionText={vehicle.title}
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={12}
            scaleOnHover={1.06}
            showMobileWarning={false}
            showTooltip
          />
        )}
      </motion.div>

      <motion.div
        className="fleet__copy"
        variants={fadeUp(reduceMotion, 0.1 + index * 0.08)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <p className="fleet__category">{vehicle.category}</p>
        <h3 id={`fleet-${vehicle.id}`} className="fleet__title">
          {vehicle.title}
        </h3>
        <p className="fleet__capacity">{vehicle.capacity}</p>
        {vehicle.rate ? (
          <p className="fleet__rate">
            <span className="fleet__rateValue">{vehicle.rate.label}</span>
            <span className="fleet__rateNote">{vehicle.rate.note}</span>
          </p>
        ) : null}
        <p className="fleet__idealFor">
          <span className="fleet__idealLabel">Ideal for</span>
          {vehicle.idealFor}
        </p>
        <div className="fleet__actions">
          <PlanJourneyCta
            className="planJourneyCta--compact fleet__enquire"
            label="Enquire Now"
            revealLabel="Let's talk"
            onClick={() => onEnquire?.(vehicle)}
          />
        </div>
      </motion.div>
    </article>
  );
};

const Fleet = () => {
  const reduceMotion = useReducedMotion();
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const featured = fleet.find((vehicle) => vehicle.featured) ?? fleet[0];
  const remaining = fleet.filter((vehicle) => vehicle.id !== featured.id);

  const introRef = useRef(null);
  const featuredRef = useRef(null);
  const trustRef = useRef(null);

  const introInView = useInView(introRef, { once: true, amount: 0.6 });
  const featuredInView = useInView(featuredRef, { once: true, amount: 0.35 });
  const trustInView = useInView(trustRef, { once: true, amount: 0.7 });

  const openModalFor = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section className="fleet" id="fleet" aria-labelledby="fleet-heading">
      <motion.div
        ref={introRef}
        className="fleet__intro"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={introInView ? 'visible' : 'hidden'}
      >
        <p className="fleet__eyebrow">Our Fleet</p>
        <h2 id="fleet-heading" className="fleet__heading">
          The right vehicle for every journey.
        </h2>
        <p className="fleet__lead">
          Whether you are two travellers or a full gathering — we match the vehicle
          to the road ahead, with comfort and care as the standard.
        </p>
      </motion.div>

      <div ref={featuredRef} className="fleet__featured">
        <motion.div
          className="fleet__featured-media"
          variants={fadeUp(reduceMotion, 0.05)}
          initial="hidden"
          animate={featuredInView ? 'visible' : 'hidden'}
        >
          <TiltedCard
            imageSrc={featured.image}
            altText={featured.alt}
            captionText={featured.title}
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

        <motion.div
          className="fleet__featured-copy"
          variants={fadeUp(reduceMotion, 0.15)}
          initial="hidden"
          animate={featuredInView ? 'visible' : 'hidden'}
        >
          <div className="fleet__featuredMeta">
            <p className="fleet__category">{featured.category}</p>
            {featured.badge ? <p className="fleet__badge">{featured.badge}</p> : null}
          </div>
          <h3 id={`fleet-${featured.id}`} className="fleet__featured-title">
            {featured.title}
          </h3>
          <p className="fleet__description">{featured.description}</p>
          <p className="fleet__capacity">{featured.capacity}</p>
          {featured.rate ? (
            <p className="fleet__rate">
              <span className="fleet__rateValue">{featured.rate.label}</span>
              <span className="fleet__rateNote">{featured.rate.note}</span>
            </p>
          ) : null}
          <ul className="fleet__features">
            {featured.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className="fleet__actions fleet__actions--featured">
            <PlanJourneyCta
              className="planJourneyCta--compact fleet__enquire fleet__enquire--featured"
              label="Enquire Now"
              revealLabel="Let's talk"
              onClick={() => openModalFor(featured)}
            />
          </div>
        </motion.div>
      </div>

      <div className="fleet__grid">
        {remaining.map((vehicle, index) => (
          <FleetCard
            key={vehicle.id}
            vehicle={vehicle}
            index={index}
            onEnquire={openModalFor}
          />
        ))}
      </div>

      <motion.p
        ref={trustRef}
        className="fleet__trust"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={trustInView ? 'visible' : 'hidden'}
      >
        {fleetTrust}
      </motion.p>

      <VehicleModal
        isOpen={isModalOpen}
        vehicle={selectedVehicle}
        onClose={closeModal}
      />
    </section>
  );
};

export default Fleet;
