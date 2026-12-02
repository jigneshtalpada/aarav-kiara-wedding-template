'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { FINAL_MEDIA, WEDDING_CONFIG } from '@/data/weddingData';
import styles from './FinalMessageSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function FinalMessageSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.1 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '[data-final-reveal]',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div ref={bgRef} className={styles.mediaBg}>
        <EditorialImage
          src={FINAL_MEDIA.image}
          alt={FINAL_MEDIA.alt}
          sizes="100vw"
          objectPosition="center center"
        />
      </div>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <blockquote className={styles.quote} data-final-reveal>
          Two Souls.
          <br />
          One Beautiful Journey.
          <br />
          Forever Starts Here.
        </blockquote>

        <p className={styles.couple} data-final-reveal>
          {WEDDING_CONFIG.couple.groomFirst} &amp;{' '}
          {WEDDING_CONFIG.couple.brideFirst}
        </p>
        <p className={styles.date} data-final-reveal>
          {WEDDING_CONFIG.date.display}
        </p>
      </div>
    </section>
  );
}
