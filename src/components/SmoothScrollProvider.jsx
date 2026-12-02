'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext({
  scrollTo: () => {},
  setScrollLocked: () => {},
  refreshScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export default function SmoothScrollProvider({ children, initialLocked = true }) {
  const lenisRef = useRef(null);
  const [locked, setLocked] = useState(initialLocked);
  const lockedRef = useRef(initialLocked);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    if (lockedRef.current) {
      lenis.stop();
    }

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const applyScrollLock = useCallback((nextLocked) => {
    lockedRef.current = nextLocked;
    setLocked(nextLocked);

    if (typeof document !== 'undefined') {
      document.body.style.overflow = nextLocked ? 'hidden' : '';
    }

    const lenis = lenisRef.current;
    if (!lenis) return;

    if (nextLocked) {
      lenis.stop();
    } else {
      lenis.start();
      ScrollTrigger.refresh();
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = locked ? 'hidden' : '';
    }
  }, [locked]);

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (lenis.isStopped) {
        lockedRef.current = false;
        setLocked(false);
        if (typeof document !== 'undefined') {
          document.body.style.overflow = '';
        }
        lenis.start();
      }
      lenis.scrollTo(target, {
        offset: -72,
        duration: 1.35,
        force: true,
        ...options,
      });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const refreshScroll = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        scrollTo,
        setScrollLocked: applyScrollLock,
        refreshScroll,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
