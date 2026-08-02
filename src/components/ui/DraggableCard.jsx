import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useAnimationControls,
  useReducedMotion,
} from 'framer-motion';
import './DraggableCard.css';

// Responsive tilt — Apple product-card feel, no overshoot
const tiltSpring = {
  stiffness: 220,
  damping: 24,
  mass: 0.4,
};

export function DraggableCardBody({
  className = '',
  children,
  style,
  onActivate,
  onDistanceChange,
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const controls = useAnimationControls();
  // Cumulative drag offset from the card's original seat (survives many drags)
  const totalOffset = useRef({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [constraints, setConstraints] = useState({
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  });

  // Cursor-follow tilt ≈ ±8°
  const rotateX = useSpring(
    useTransform(mouseY, [-240, 240], [8, -8]),
    tiltSpring,
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-240, 240], [-8, 8]),
    tiltSpring,
  );
  // Subtle opacity shift as the cursor travels across the card
  const opacity = useSpring(
    useTransform(mouseX, [-240, 0, 240], [0.88, 1, 0.88]),
    tiltSpring,
  );
  const glareOpacity = useSpring(
    useTransform(mouseX, [-240, 0, 240], [0.16, 0, 0.16]),
    tiltSpring,
  );

  useEffect(() => {
    const updateConstraints = () => {
      setConstraints({
        top: -window.innerHeight / 2,
        left: -window.innerWidth / 2,
        right: window.innerWidth / 2,
        bottom: window.innerHeight / 2,
      });
    };

    updateConstraints();
    window.addEventListener('resize', updateConstraints);
    return () => window.removeEventListener('resize', updateConstraints);
  }, []);

  const activate = () => {
    if (typeof onActivate === 'function') onActivate();
  };

  const reportDistance = (gestureOffsetX = 0, gestureOffsetY = 0) => {
    if (typeof onDistanceChange !== 'function') return;
    const dx = totalOffset.current.x + gestureOffsetX;
    const dy = totalOffset.current.y + gestureOffsetY;
    onDistanceChange(Math.hypot(dx, dy));
  };

  const handleMouseMove = (e) => {
    if (reduceMotion || isDragging || !cardRef.current) return;
    const { width, height, left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (left + width / 2));
    mouseY.set(e.clientY - (top + height / 2));
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      drag={!reduceMotion}
      dragConstraints={constraints}
      dragElastic={0}
      dragMomentum={false}
      dragPropagation={false}
      onPointerEnter={() => {
        if (reduceMotion) return;
        setIsHovered(true);
        activate();
      }}
      onPointerLeave={() => {
        if (isDragging) return;
        setIsHovered(false);
        resetTilt();
      }}
      onPointerDown={() => {
        activate();
      }}
      onDragStart={() => {
        setIsDragging(true);
        setIsHovered(true);
        resetTilt();
        activate();
        document.body.style.cursor = 'grabbing';
      }}
      onDrag={(_, info) => {
        reportDistance(info.offset.x, info.offset.y);
      }}
      onDragEnd={(_, info) => {
        totalOffset.current = {
          x: totalOffset.current.x + info.offset.x,
          y: totalOffset.current.y + info.offset.y,
        };
        reportDistance(0, 0);
        setIsDragging(false);
        document.body.style.cursor = '';
        // Keep dropped x/y; spring tilt back to flat
        resetTilt();
        controls.start({
          rotateX: 0,
          rotateY: 0,
          transition: { type: 'spring', ...tiltSpring },
        });
      }}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        opacity: reduceMotion ? 1 : opacity,
        willChange: 'transform',
        ...style,
      }}
      animate={controls}
      whileHover={
        reduceMotion || isDragging ? undefined : { scale: 1.02 }
      }
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className={[
        'draggable-card-body',
        isHovered && !isDragging ? 'draggable-card-body--hover' : '',
        isDragging ? 'draggable-card-body--dragging' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="draggable-card-clip">
        {children}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: glareOpacity }}
            className="draggable-card-glare"
            aria-hidden="true"
          />
        )}
        {!reduceMotion && (
          <div
            className={`draggable-card-glare draggable-card-glare--hover${
              isHovered || isDragging ? ' is-on' : ''
            }`}
            aria-hidden="true"
          />
        )}
      </div>
    </motion.div>
  );
}

export function DraggableCardContainer({ className = '', children }) {
  return (
    <div
      className={`draggable-card-container${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  );
}
