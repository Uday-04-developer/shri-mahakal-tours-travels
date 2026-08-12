import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { LuHand } from 'react-icons/lu';
import {
  DraggableCardBody,
  DraggableCardContainer,
} from '../ui/DraggableCard';
import { storiesSection, storyCards } from '../../data/stories';
import './Stories.css';

const fadeUp = (reduceMotion, delay = 0) => ({
  hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

// Seed stack above any fixed card.z so hover/drag always wins
const INITIAL_Z = Math.max(...storyCards.map((card) => card.z)) + 1;

// Reveal when ~75% of cards have left their origin by ~180px
const REVEAL_DISTANCE = 180;
const REVEAL_RATIO = 0.75;
const REVEAL_COUNT = Math.ceil(storyCards.length * REVEAL_RATIO);

const Stories = () => {
  const reduceMotion = useReducedMotion();
  const introRef = useRef(null);
  const introInView = useInView(introRef, { once: true, amount: 0.5 });
  const zCounterRef = useRef(INITIAL_Z);
  const [zMap, setZMap] = useState(() =>
    Object.fromEntries(storyCards.map((card) => [card.id, card.z])),
  );
  const [distances, setDistances] = useState(() =>
    Object.fromEntries(storyCards.map((card) => [card.id, 0])),
  );
  const [hasDragged, setHasDragged] = useState(false);

  const showReveal = useMemo(() => {
    if (reduceMotion) return true;
    const movedCount = Object.values(distances).filter(
      (distance) => distance >= REVEAL_DISTANCE,
    ).length;
    return movedCount >= REVEAL_COUNT;
  }, [distances, reduceMotion]);

  const bringToFront = useCallback((id) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setZMap((prev) => {
      if (prev[id] === nextZ) return prev;
      return { ...prev, [id]: nextZ };
    });
  }, []);

  const handleDistanceChange = useCallback((id, distance) => {
    if (!hasDragged && distance >= 28) setHasDragged(true);
    const rounded = Math.round(distance);
    setDistances((prev) => {
      if (prev[id] === rounded) return prev;
      return { ...prev, [id]: rounded };
    });
  }, [hasDragged]);

  return (
    <section className="stories" id="stories" aria-labelledby="stories-heading">
      <motion.div
        ref={introRef}
        className="stories__intro"
        variants={fadeUp(reduceMotion)}
        initial="hidden"
        animate={introInView ? 'visible' : 'hidden'}
      >
        <p className="stories__eyebrow">{storiesSection.eyebrow}</p>
        <h2 id="stories-heading" className="stories__heading">
          {storiesSection.title}
        </h2>
        <p className="stories__lead">{storiesSection.description}</p>
        <p className="stories__lead stories__lead--secondary">
          {storiesSection.descriptionSecondary}
        </p>
        {!reduceMotion && (
          <p className="stories__hint">{storiesSection.hint}</p>
        )}
      </motion.div>

      <DraggableCardContainer className="stories__stage">
        <motion.div
          className="stories__reveal"
          initial={false}
          animate={{
            opacity: showReveal ? 1 : 0,
            y: showReveal ? 0 : 12,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
          }
          aria-hidden={!showReveal}
        >
          <p className="stories__revealPoem">
            {storiesSection.revealLines.map((line) => (
              <span key={line} className="stories__revealLine">
                {line}
              </span>
            ))}
          </p>
          <p className="stories__revealFooter">{storiesSection.revealFooter}</p>
        </motion.div>

        <ul className="stories__deck" aria-label="Destination memories">
          {storyCards.map((card) => (
            <li key={card.id} className="stories__cardSlot">
              <DraggableCardBody
                className="stories__card"
                onActivate={() => bringToFront(card.id)}
                onDistanceChange={(distance) =>
                  handleDistanceChange(card.id, distance)
                }
                style={{
                  '--card-x': card.x,
                  '--card-y': card.y,
                  zIndex: zMap[card.id],
                  rotate: card.rotate,
                }}
              >
                <img
                  className="stories__image"
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <div className="stories__caption">
                  <span className="stories__place">{card.name}</span>
                </div>
              </DraggableCardBody>
            </li>
          ))}
        </ul>

        {!reduceMotion && !hasDragged ? (
          <div className="stories__dragCue" aria-hidden="true">
            <span className="stories__dragCueHand">
              <LuHand />
            </span>
            <p className="stories__dragCueText">Drag a card</p>
          </div>
        ) : null}
      </DraggableCardContainer>
    </section>
  );
};

export default Stories;
