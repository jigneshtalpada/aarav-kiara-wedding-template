'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { STORY_CHAPTERS } from '@/data/weddingData';
import styles from './StorySection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef(null);
  const spineProgressRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Progressive timeline spine drawing on scroll
      if (spineProgressRef.current) {
        gsap.fromTo(
          spineProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-story-timeline]',
              start: 'top 70%',
              end: 'bottom 75%',
              scrub: 0.5,
            },
          }
        );
      }

      // Per-chapter clip-path image reveal + staggered copy
      const chapters = gsap.utils.toArray('[data-story-chapter]');
      chapters.forEach((chapter) => {
        const mediaMask = chapter.querySelector('[data-story-mask]');
        const textItems = chapter.querySelectorAll('[data-story-text]');

        if (mediaMask) {
          gsap.fromTo(
            mediaMask,
            { clipPath: 'inset(12% 0% 12% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }

        if (textItems.length) {
          gsap.fromTo(
            textItems,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 76%',
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className={styles.section}>
      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">Our Story</span>
          <h2 className="sectionHeading">Four Chapters to Forever</h2>
          <p className="sectionLead">
            From an unexpected monsoon pause in Mumbai to sacred vows beneath
            the Jaipur sky—every mile led us home to each other.
          </p>
        </header>

        <div className={styles.timeline} data-story-timeline>
          <div className={styles.spineTrack} aria-hidden="true">
            <div ref={spineProgressRef} className={styles.spineFill} />
          </div>

          {STORY_CHAPTERS.map((chapter, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={chapter.id}
                className={`${styles.chapter} ${isEven ? styles.reversed : ''}`}
                data-story-chapter
              >
                <div className={styles.nodeDot} aria-hidden="true">
                  <span>{chapter.number}</span>
                </div>

                <div className={styles.mediaCol}>
                  <div
                    className={`${styles.imageFrame} ${
                      chapter.orientation === 'portrait'
                        ? styles.portrait
                        : styles.landscape
                    }`}
                    data-story-mask
                  >
                    <EditorialImage
                      src={chapter.image}
                      alt={chapter.alt}
                      sizes="(max-width: 768px) 92vw, 42vw"
                      objectPosition="center 25%"
                    />
                  </div>
                </div>

                <div className={styles.textCol}>
                  <span className={styles.chapterDate} data-story-text>
                    {chapter.date}
                  </span>
                  <h3 className={styles.chapterTitle} data-story-text>
                    {chapter.title}
                  </h3>
                  <p className={styles.chapterBody} data-story-text>
                    {chapter.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
