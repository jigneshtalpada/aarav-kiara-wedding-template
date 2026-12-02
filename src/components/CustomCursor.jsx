'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './CustomCursor.module.css';

/**
 * Desktop-only editorial cursor with central dot, trailing ring,
 * interactive feedback, and "VIEW" badge over photography.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const lastPosRef = useRef({ x: -100, y: -100 });
  const hasMovedRef = useRef(false);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'view'

  // 1. Detect desktop fine-pointer capability safely on client
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const isFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isFinePointer || reducedMotion) {
      return undefined;
    }

    const frame = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // 2. Bind GSAP quickTo once DOM nodes are mounted (enabled === true)
  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;

    // Center via GSAP xPercent/yPercent so quickTo('x'/'y') preserves centering
    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
      x: -100,
      y: -100,
    });

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.3, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.3, ease: 'power3.out' });

    const updateHoverMode = (el) => {
      if (!(el instanceof Element)) {
        setCursorMode('default');
        return;
      }
      if (el.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (
        el.closest('a, button, [role="button"], input, select, textarea')
      ) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const onMove = (e) => {
      const { clientX, clientY } = e;
      lastPosRef.current = { x: clientX, y: clientY };

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        gsap.set([dot, ring], { x: clientX, y: clientY });
        document.body.classList.add('customCursorReady');
        setVisible(true);
      }

      xDot(clientX);
      yDot(clientY);
      xRing(clientX);
      yRing(clientY);

      updateHoverMode(e.target);
    };

    const onScroll = () => {
      if (!hasMovedRef.current) return;
      const { x, y } = lastPosRef.current;
      const elUnderCursor = document.elementFromPoint(x, y);
      updateHoverMode(elUnderCursor);
    };

    const onLeave = () => {
      setVisible(false);
    };

    const onEnter = () => {
      if (hasMovedRef.current) {
        setVisible(true);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('customCursorReady');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`${styles.layer} ${visible ? styles.visible : styles.hidden}`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`${styles.ring} ${
          cursorMode === 'pointer'
            ? styles.ringPointer
            : cursorMode === 'view'
            ? styles.ringView
            : ''
        }`}
      >
        {cursorMode === 'view' && <span className={styles.viewLabel}>VIEW</span>}
      </div>
      <div
        ref={dotRef}
        className={`${styles.dot} ${cursorMode === 'view' ? styles.dotHidden : ''}`}
      />
    </div>
  );
}
