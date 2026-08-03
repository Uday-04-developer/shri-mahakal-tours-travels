import { useRef, useEffect, useState, useMemo, useId } from 'react';
import './CurvedLoop.css';

/** Map container width → curve depth (user units in the SVG viewBox). */
const curveForWidth = (width) => {
  const w = Math.max(280, Math.min(1600, width || 800));
  const t = (w - 280) / (1600 - 280);
  // Mobile: readable arc · Large: deeper full-width bow
  return Math.round(56 + t * (200 - 56));
};

const speedForWidth = (width, baseSpeed) => {
  if (width < 480) return Math.max(1, baseSpeed * 0.65);
  if (width < 768) return Math.max(1.2, baseSpeed * 0.85);
  return baseSpeed;
};

/**
 * Curved SVG marquee — DOM-only animation (no React re-renders per frame).
 * Responsive curve / type scale; pauses when off-screen or prefers-reduced-motion.
 */
const CurvedLoop = ({
  marqueeText = '',
  speed = 2,
  className,
  curveAmount,
  direction = 'left',
  interactive = true,
}) => {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  const rootRef = useRef(null);
  const measureRef = useRef(null);
  const textPathRef = useRef(null);
  const pathRef = useRef(null);
  const spacingRef = useRef(0);
  const offsetRef = useRef(0);
  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef(direction);
  const velRef = useRef(0);
  const visibleRef = useRef(true);
  const rafRef = useRef(0);
  const speedRef = useRef(speed);
  const interactiveRef = useRef(interactive);

  const [spacing, setSpacing] = useState(0);
  const [curve, setCurve] = useState(() =>
    typeof curveAmount === 'number' ? curveAmount : 100,
  );
  const [canDrag, setCanDrag] = useState(interactive);

  const uid = useId().replace(/:/g, '');
  const pathId = `curve-${uid}`;
  const pathD = `M0,40 Q720,${40 + curve} 1440,40`;
  const viewBoxH = Math.max(110, 56 + curve);

  const totalText = useMemo(() => {
    if (!spacing) return text;
    const copies = Math.ceil(2200 / spacing) + 2;
    return Array(copies).fill(text).join('');
  }, [spacing, text]);

  const ready = spacing > 0;

  // Responsive curve + speed + drag from container width
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const apply = (width) => {
      const nextCurve =
        typeof curveAmount === 'number' ? curveAmount : curveForWidth(width);
      setCurve((prev) => (prev === nextCurve ? prev : nextCurve));
      speedRef.current = speedForWidth(width, speed);
      // Drag fights vertical scroll on small touch screens
      const dragOk = interactive && width >= 720;
      interactiveRef.current = dragOk;
      setCanDrag(dragOk);
      root.classList.toggle('curved-loop-jacket--interactive', dragOk);
    };

    apply(root.clientWidth || window.innerWidth);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const w = entries[0]?.contentRect?.width;
            if (w) apply(w);
          })
        : null;
    ro?.observe(root);

    const onResize = () => apply(root.clientWidth || window.innerWidth);
    window.addEventListener('resize', onResize);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [curveAmount, speed, interactive]);

  // Measure text length when type size / copy changes
  useEffect(() => {
    const el = measureRef.current;
    if (!el) return undefined;

    const measure = () => {
      const len = el.getComputedTextLength();
      if (len > 0 && Math.abs(len - spacingRef.current) > 0.5) {
        spacingRef.current = len;
        setSpacing(len);
        offsetRef.current = -len;
        if (textPathRef.current) {
          textPathRef.current.setAttribute('startOffset', `${-len}px`);
        }
      }
    };

    // After font/layout settle
    measure();
    const raf = requestAnimationFrame(measure);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    if (rootRef.current) ro?.observe(rootRef.current);
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [text, className, curve]);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  // Keep path `d` in sync without remount thrash
  useEffect(() => {
    if (pathRef.current) {
      pathRef.current.setAttribute('d', pathD);
    }
  }, [pathD]);

  // rAF loop — DOM only
  useEffect(() => {
    if (!ready) return undefined;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reduceMotion) return undefined;

    const applyOffset = (next) => {
      const wrap = spacingRef.current;
      if (wrap <= 0 || !textPathRef.current) return;
      let value = next;
      if (value <= -wrap) value += wrap;
      if (value > 0) value -= wrap;
      offsetRef.current = value;
      textPathRef.current.setAttribute('startOffset', `${value}px`);
    };

    const step = () => {
      if (visibleRef.current && !dragRef.current) {
        const delta = dirRef.current === 'right' ? speedRef.current : -speedRef.current;
        applyOffset(offsetRef.current + delta);
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [ready]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '80px 0px', threshold: 0 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const onPointerDown = (e) => {
    if (!interactiveRef.current || e.button !== 0) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    rootRef.current?.classList.add('curved-loop-jacket--dragging');
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!interactiveRef.current || !dragRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;

    const wrap = spacingRef.current;
    if (wrap <= 0 || !textPathRef.current) return;
    let value = offsetRef.current + dx;
    if (value <= -wrap) value += wrap;
    if (value > 0) value -= wrap;
    offsetRef.current = value;
    textPathRef.current.setAttribute('startOffset', `${value}px`);
  };

  const endDrag = () => {
    if (!dragRef.current) return;
    dragRef.current = false;
    rootRef.current?.classList.remove('curved-loop-jacket--dragging');
    if (interactiveRef.current) {
      dirRef.current = velRef.current > 0 ? 'right' : 'left';
    }
  };

  return (
    <div
      ref={rootRef}
      className={`curved-loop-jacket${canDrag ? ' curved-loop-jacket--interactive' : ''}`}
      style={{ visibility: ready ? 'visible' : 'hidden' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
      aria-hidden="true"
    >
      <svg
        className="curved-loop-svg"
        viewBox={`0 0 1440 ${viewBoxH}`}
        preserveAspectRatio="xMidYMid meet"
        width="100%"
      >
        <text
          ref={measureRef}
          xmlSpace="preserve"
          className={className}
          style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        >
          {text}
        </text>
        <defs>
          <path ref={pathRef} id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready ? (
          <text xmlSpace="preserve" className={className}>
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset="0px"
              xmlSpace="preserve"
            >
              {totalText}
            </textPath>
          </text>
        ) : null}
      </svg>
    </div>
  );
};

export default CurvedLoop;
