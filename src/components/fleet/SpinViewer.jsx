import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import './SpinViewer.css';

const AUTO_MS = 100;
const RESUME_DELAY_MS = 1400;
const PIXELS_PER_FRAME = 5;

/**
 * Image-sequence 360 viewer.
 * Draws preloaded frames onto a canvas so src-swapping never flickers.
 */
const SpinViewer = ({
  frames = [],
  alt = '',
  hint = 'Drag to spin',
  className = '',
}) => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const resumeTimerRef = useRef(null);
  const autoTimerRef = useRef(null);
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
    ctx.fillStyle = '#e8dfd2';
    ctx.fillRect(0, 0, cssW, cssH);

    // object-fit: contain, biased slightly low like the CSS version
    const scale = Math.min(cssW / img.naturalWidth, cssH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = (cssW - drawW) / 2;
    const dy = (cssH - drawH) * 0.58;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }, []);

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
    if (reduceMotion || frameCount < 2 || draggingRef.current || !ready) return;
    stopAuto();
    autoTimerRef.current = window.setInterval(() => {
      setFrame(frameIndexRef.current + 1);
    }, AUTO_MS);
  }, [frameCount, ready, reduceMotion, setFrame, stopAuto]);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      startAuto();
    }, RESUME_DELAY_MS);
  }, [startAuto]);

  // Preload every frame, decode, then paint — never auto-spin on partial cache
  useEffect(() => {
    if (frameCount === 0) return undefined;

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
      // Draw after layout so canvas has size
      requestAnimationFrame(() => {
        if (!cancelled) drawFrame(0);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [frames, frameCount, drawFrame]);

  // Redraw on resize so DPR / box size stay sharp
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
