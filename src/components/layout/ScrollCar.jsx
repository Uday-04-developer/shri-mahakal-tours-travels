import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import fleetCarImage from '../../assets/fleet/scrollCar.png';
import './ScrollCar.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop scroll journey marker — real fleet photo + GSAP ScrollTrigger scrub.
 * Hidden on mobile / reduced motion. Native scrollbar is CSS-hidden.
 */
const ScrollCar = () => {
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const markerRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    const fill = fillRef.current;
    const marker = markerRef.current;
    const glow = glowRef.current;
    if (!root || !rail || !fill || !marker || !glow) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 960px)',
        motionOk: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { desktop, motionOk } = context.conditions;

        if (!desktop || !motionOk) {
          gsap.set(root, { autoAlpha: 0 });
          return undefined;
        }

        gsap.set(root, { autoAlpha: 1 });
        gsap.set(fill, { scaleY: 0, transformOrigin: 'top center' });
        gsap.set(marker, {
          left: '50%',
          xPercent: -50,
          top: 0,
          yPercent: -50,
          rotate: 0,
        });
        gsap.set(glow, { opacity: 0.35, scale: 0.85 });

        const travel = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'max',
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const lean = gsap.utils.clamp(-6, 6, self.getVelocity() / 240);
              gsap.to(marker, {
                rotate: lean,
                duration: 0.35,
                ease: 'power2.out',
                overwrite: 'auto',
              });
              gsap.to(glow, {
                opacity: 0.28 + Math.min(0.4, Math.abs(self.getVelocity()) / 2800),
                scale: 0.85 + Math.min(0.3, Math.abs(self.getVelocity()) / 4000),
                duration: 0.35,
                overwrite: 'auto',
              });
            },
          },
        });

        travel
          .to(fill, { scaleY: 1 }, 0)
          .to(marker, { top: '100%' }, 0);

        gsap.from(root, {
          autoAlpha: 0,
          x: 12,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.35,
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <aside ref={rootRef} className="scrollCar" aria-hidden="true">
      <div ref={railRef} className="scrollCar__rail">
        <div className="scrollCar__road" />
        <div ref={fillRef} className="scrollCar__roadFill" />

        <div ref={markerRef} className="scrollCar__marker">
          <span ref={glowRef} className="scrollCar__glow" />
          <span className="scrollCar__badge">
            <img
              className="scrollCar__photo"
              src={fleetCarImage}
              alt=""
              draggable={false}
            />
          </span>
        </div>
      </div>
    </aside>
  );
};

export default ScrollCar;
