import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'framer-motion';
import './SpinViewer.css';

const RESUME_DELAY_MS = 1400;
const PIXELS_PER_FRAME = 1;
/** First orbits (snappy), then settle into a slow continuous spin */
const FAST_MS = 140;
const SLOW_MS = 320;
const INTRO_ROUNDS = 2;
/** Share of card height reserved for the brand plate (keep in sync with CSS) */
const PLATE_RATIO = 0.22;
/**
 * Zoom into the studio frame (crop empty margins).
 * Higher = closer. Lower = more background visible.
 */
const SUBJECT_ZOOM = 1.2;
/**
 * How wide the car draws relative to the stage.
 * 1 = full width (no side gaps) · 0.9 = small side margins · 1.05 = slightly cropped sides
 */
const CAR_WIDTH_FILL = 1;

/**
 * Image-sequence 360 viewer.
 * Showroom layout: car sits high in the stage; model name anchors the floor.
 *
 * heightTighten — crop extra top/bottom from taller studio frames so car height
 * matches shorter ones (e.g. Aura vs Ertiga). 1 = no extra crop.
 */
const SpinViewer = ({
  frames = [],
  alt = '',
  hint = 'Drag to spin',
  brandName = '',
  modelName = '',
  heightTighten = 1,
  className = '',
}) => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const plateRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const resumeTimerRef = useRef(null);
  const autoTimerRef = useRef(null);
  const autoStepsRef = useRef(0);
  const introDoneRef = useRef(false);
  const visibleRef = useRef(
    typeof IntersectionObserver === 'undefined',
  );
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );
  const [ready, setReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const frameCount = frames.length;

  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img?.complete || !img.naturalWidth) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    if (cssW <= 0 || cssH <= 0) return;

    const pixelW = Math.round(cssW * dpr);
    const pixelH = Math.round(cssH * dpr);
    if (canvas.width !== pixelW || canvas.height !== pixelH) {
      canvas.width = pixelW;
      canvas.height = pixelH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Warm stage wash
    const wash = ctx.createLinearGradient(0, 0, 0, cssH);
    wash.addColorStop(0, '#f3ebe0');
    wash.addColorStop(0.5, '#e8dfd2');
    wash.addColorStop(1, '#ddd2c2');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, cssW, cssH);

    // Stage above the typographic floor
    const stageH = cssH * (1 - PLATE_RATIO);
    const padTop = cssH * 0.02;
    const availW = Math.max(1, cssW);
    const availH = Math.max(1, stageH - padTop);

    // Crop studio margins (same crop every angle = stable orbit).
    // heightTighten shortens the source so taller frames match shorter cars.
    const zoomY = SUBJECT_ZOOM * Math.max(1, heightTighten);
    const srcW = img.naturalWidth / SUBJECT_ZOOM;
    const srcH = img.naturalHeight / zoomY;
    const sx = (img.naturalWidth - srcW) / 2;
    const sy = (img.naturalHeight - srcH) * 0.42;

    // Fill stage width — removes left/right background gaps
    const scale = (availW / srcW) * CAR_WIDTH_FILL;
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const dx = (cssW - drawW) / 2;
    // Keep car sitting in the upper stage; clip if slightly tall
    const dy = padTop + Math.max(0, (availH - drawH) * 0.2);

    // Soft ground shadow
    const shadowY = Math.min(stageH - 4, dy + drawH * 0.88);
    const shadow = ctx.createRadialGradient(
      cssW / 2,
      shadowY,
      2,
      cssW / 2,
      shadowY,
      drawW * 0.4,
    );
    shadow.addColorStop(0, 'rgba(28, 25, 22, 0.16)');
    shadow.addColorStop(1, 'rgba(28, 25, 22, 0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(cssW / 2, shadowY, drawW * 0.36, Math.max(6, drawH * 0.045), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, cssW, stageH);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, srcW, srcH, dx, dy, drawW, drawH);
    ctx.restore();
  }, [heightTighten]);

  const setFrame = useCallback(
    (next) => {
      if (frameCount <= 0) return;
      const wrapped = ((next % frameCount) + frameCount) % frameCount;
      if (wrapped === frameIndexRef.current && imagesRef.current[wrapped]) {
        return;
      }
      frameIndexRef.current = wrapped;
      drawFrame(wrapped);
    },
    [drawFrame, frameCount],
  );

  const stopAuto = useCallback(() => {
    if (autoTimerRef.current) {
      window.clearInterval(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const startAuto = useCallback(() => {
    if (
      reduceMotion ||
      frameCount < 2 ||
      draggingRef.current ||
      !ready ||
      !visibleRef.current
    ) {
      return;
    }
    stopAuto();

    const tick = () => {
      if (!visibleRef.current) {
        stopAuto();
        return;
      }
      setFrame(frameIndexRef.current + 1);
      autoStepsRef.current += 1;

      // After 2 full orbits, switch to a slow continuous spin
      if (
        !introDoneRef.current &&
        autoStepsRef.current >= frameCount * INTRO_ROUNDS
      ) {
        introDoneRef.current = true;
        stopAuto();
        autoTimerRef.current = window.setInterval(tick, SLOW_MS);
      }
    };

    const ms = introDoneRef.current ? SLOW_MS : FAST_MS;
    autoTimerRef.current = window.setInterval(tick, ms);
  }, [frameCount, ready, reduceMotion, setFrame, stopAuto]);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      startAuto();
    }, RESUME_DELAY_MS);
  }, [startAuto]);

  // Defer heavy frame decode until near viewport; pause spin when off-screen
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      visibleRef.current = true;
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        const onScreen = entry.isIntersecting;
        visibleRef.current = onScreen;
        if (onScreen) {
          setShouldLoad(true);
          startAuto();
        } else {
          stopAuto();
        }
      },
      { rootMargin: '240px 0px', threshold: 0.05 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [startAuto, stopAuto]);

  useEffect(() => {
    if (!shouldLoad || frameCount === 0) return undefined;

    let cancelled = false;
    imagesRef.current = [];

    const loadOne = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        const finish = () => resolve(img);
        if (img.complete && img.naturalWidth) {
          finish();
          return;
        }
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        img.onerror = finish;
      });

    Promise.all(frames.map(loadOne)).then((images) => {
      if (cancelled) return;
      imagesRef.current = images;
      frameIndexRef.current = 0;
      setReady(true);
      requestAnimationFrame(() => {
        if (!cancelled) drawFrame(0);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [shouldLoad, frames, frameCount, drawFrame]);

  // Plate entrance when ready
  useEffect(() => {
    if (!ready || !plateRef.current) return undefined;
    if (reduceMotion) {
      gsap.set(plateRef.current, { opacity: 1, y: 0 });
      return undefined;
    }
    gsap.fromTo(
      plateRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.12 },
    );
    return undefined;
  }, [ready, reduceMotion]);

  useEffect(() => {
    if (!ready) return undefined;
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver(() => {
      drawFrame(frameIndexRef.current);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [ready, drawFrame]);

  useEffect(() => {
    if (!ready || reduceMotion) return undefined;
    startAuto();
    return () => stopAuto();
  }, [ready, reduceMotion, startAuto, stopAuto]);

  useEffect(
    () => () => {
      stopAuto();
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    },
    [stopAuto],
  );

  const onPointerDown = (event) => {
    if (frameCount < 2 || !ready || event.button === 2) return;
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = event.clientX;
    stopAuto();
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    rootRef.current?.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - lastXRef.current;
    if (Math.abs(dx) < PIXELS_PER_FRAME) return;
    const steps = Math.trunc(dx / PIXELS_PER_FRAME);
    lastXRef.current += steps * PIXELS_PER_FRAME;
    setFrame(frameIndexRef.current - steps);
  };

  const endPointer = (event) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    try {
      rootRef.current?.releasePointerCapture?.(event.pointerId);
    } catch {
      // ignore
    }
    if (!reduceMotion) scheduleResume();
  };

  if (frameCount === 0) return null;

  return (
    <div
      ref={rootRef}
      className={`spinViewer${isDragging ? ' spinViewer--dragging' : ''}${
        ready ? ' spinViewer--ready' : ''
      }${className ? ` ${className}` : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      role="img"
      aria-label={alt || '360 degree vehicle view'}
    >
      <canvas ref={canvasRef} className="spinViewer__canvas" aria-hidden="true" />

      {brandName || modelName ? (
        <div ref={plateRef} className="spinViewer__plate" aria-hidden="true">
          <p className="spinViewer__eyebrow">360° view</p>
          {brandName ? <p className="spinViewer__brand">{brandName}</p> : null}
          {modelName ? <p className="spinViewer__name">{modelName}</p> : null}
        </div>
      ) : null}

      {!reduceMotion ? (
        <p className="spinViewer__hint" aria-hidden="true">
          {!ready ? 'Loading 360…' : isDragging ? 'Release to auto-spin' : hint}
        </p>
      ) : null}
      {!ready ? <span className="spinViewer__loading" aria-hidden="true" /> : null}
    </div>
  );
};

export default SpinViewer;
