'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { HORIZONTAL_SCENES } from '@/data/weddingData';
import styles from './HorizontalStorySection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalStorySection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 960px)', () => {
      const track = trackRef.current;
      if (!track) return undefined;

      const total = HORIZONTAL_SCENES.length;
      const tween = gsap.to(track, {
        xPercent: -((total - 1) / total) * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          snap: {
            snapTo: 1 / (total - 1),
            duration: { min: 0.25, max: 0.6 },
            ease: 'power2.inOut',
          },
          end: () => `+=${window.innerWidth * (total - 1) * 0.72}`,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.round(self.progress * (total - 1))
            );
            setActiveScene(idx);
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(
                0.08,
                self.progress
              )})`;
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Cinematic Visual Journey"
    >
      <div className={styles.topBar}>
        <span className={styles.eyebrow}>A Visual Prelude</span>
        <div className={styles.progressWrap}>
          <span className={styles.counter}>
            {String(activeScene + 1).padStart(2, '0')} /{' '}
            {String(HORIZONTAL_SCENES.length).padStart(2, '0')}
          </span>
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressRef} className={styles.progressFill} />
          </div>
        </div>
      </div>

      <div className={styles.viewport}>
        <div
          ref={trackRef}
          className={styles.track}
          style={{ '--scene-count': HORIZONTAL_SCENES.length }}
        >
          {HORIZONTAL_SCENES.map((scene) => (
            <article key={scene.id} className={styles.slide}>
              <div className={styles.slideInner}>
                <div className={styles.imagePane} data-cursor="view">
                  <EditorialImage
                    src={scene.image}
                    alt={scene.alt}
                    sizes="(max-width: 959px) 86vw, 55vw"
                    objectPosition="center 24%"
                  />
                </div>

                <div className={styles.textPane}>
                  <span className={styles.sceneNum}>{scene.index}</span>
                  <span className={styles.sceneLoc}>{scene.location}</span>
                  <h2 className={styles.sceneTitle}>{scene.title}</h2>
                  <p className={styles.sceneCaption}>{scene.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
