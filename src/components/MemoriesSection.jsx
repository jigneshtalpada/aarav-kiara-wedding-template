'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { COUPLE_MEMORIES } from '@/data/weddingData';
import styles from './MemoriesSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function MemoriesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-memory-card]',
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">Couple Memories</span>
          <h2 className="sectionHeading">Postcards Along the Way</h2>
        </header>

        <div className={styles.grid}>
          {COUPLE_MEMORIES.map((mem) => (
            <figure
              key={mem.id}
              className={styles.card}
              data-memory-card
              data-cursor="view"
            >
              <div className={styles.imgBox}>
                <EditorialImage
                  src={mem.image}
                  alt={mem.alt}
                  sizes="(max-width: 768px) 92vw, 31vw"
                  objectPosition="center 25%"
                  imgClassName={styles.img}
                />
                <div className={styles.hoverCaption}>
                  <p>{mem.caption}</p>
                </div>
              </div>
              <figcaption className={styles.meta}>
                <span className={styles.year}>{mem.year}</span>
                <span className={styles.title}>{mem.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
