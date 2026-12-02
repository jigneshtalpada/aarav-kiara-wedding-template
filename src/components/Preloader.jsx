'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './Preloader.module.css';

export default function Preloader({ onComplete, onFadeStart }) {
  const wrapRef = useRef(null);
  const barRef = useRef(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onFadeStart?.();
      onComplete();
      return undefined;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => onComplete(),
    });

    tl.to(counter, {
      val: 100,
      duration: 0.9,
      ease: 'power2.out',
      onUpdate: () => {
        setPercent(Math.round(counter.val));
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${counter.val / 100})`;
        }
      },
    }).to(
      wrapRef.current,
      {
        opacity: 0,
        duration: 0.38,
        ease: 'power2.inOut',
        onStart: () => onFadeStart?.(),
      },
      '+=0.12'
    );

    return () => {
      tl.kill();
    };
  }, [onComplete, onFadeStart]);

  return (
    <div
      ref={wrapRef}
      className={`${styles.preloader} paperTexture`}
      aria-label="Loading Wedding Invitation"
      role="status"
    >
      <div className={styles.center}>
        <div className={styles.crestWrap}>
          <svg
            viewBox="0 0 120 120"
            className={styles.ornamentRing}
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 5"
              strokeOpacity="0.65"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 60 60)`}>
                <path
                  d="M60 6C62 11 62 15 60 19C58 15 58 11 60 6Z"
                  stroke="currentColor"
                  strokeWidth="0.8"
                />
              </g>
            ))}
          </svg>
          <span className={styles.initials}>{WEDDING_CONFIG.couple.initials}</span>
        </div>

        <p className={styles.caption}>
          {WEDDING_CONFIG.location.venueName} · Jaipur
        </p>

        <div className={styles.progressTrack} aria-hidden="true">
          <div ref={barRef} className={styles.progressFill} />
        </div>

        <span className={styles.percent}>{percent}%</span>
      </div>
    </div>
  );
}
