'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { HERO_MEDIA, WEDDING_CONFIG } from '@/data/weddingData';
import { useSmoothScroll } from './SmoothScrollProvider';
import styles from './HeroSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ introDone }) {
  const sectionRef = useRef(null);
  const mediaWrapRef = useRef(null);
  const frameRef = useRef(null);
  const contentRef = useRef(null);
  const groomRef = useRef(null);
  const ampRef = useRef(null);
  const brideRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!introDone) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const ctx = gsap.context(() => {
      // 1. Slow cinematic hero zoom
      gsap.fromTo(
        mediaWrapRef.current,
        { scale: 1.14 },
        {
          scale: 1.02,
          duration: 2.5,
          ease: 'power2.out',
        }
      );

      // 2. Animated decorative editorial frame reveal
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: 0.15,
          ease: 'power3.out',
        }
      );

      // 3. Independent masked reveals for Aarav & Kiara
      gsap.fromTo(
        [groomRef.current, ampRef.current, brideRef.current],
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.16,
          delay: 0.12,
          ease: 'power4.out',
        }
      );

      // 4. Supporting copy reveal
      const subItems = contentRef.current?.querySelectorAll('[data-hero-reveal]');
      if (subItems?.length) {
        gsap.fromTo(
          subItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.12,
            delay: 0.35,
            ease: 'power3.out',
          }
        );
      }

      // 5. Scroll-driven multi-layer parallax
      gsap.to(mediaWrapRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -10,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '35% top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    // Desktop-only mouse parallax
    let cleanupMouse = () => {};
    if (isFinePointer && sectionRef.current && mediaWrapRef.current && contentRef.current) {
      const xMedia = gsap.quickTo(mediaWrapRef.current, 'x', { duration: 0.9, ease: 'power2.out' });
      const yMedia = gsap.quickTo(mediaWrapRef.current, 'y', { duration: 0.9, ease: 'power2.out' });
      const xText = gsap.quickTo(contentRef.current, 'x', { duration: 0.7, ease: 'power2.out' });
      const yText = gsap.quickTo(contentRef.current, 'y', { duration: 0.7, ease: 'power2.out' });

      const onMouseMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        xMedia(-nx * 18);
        yMedia(-ny * 14);
        xText(nx * 10);
        yText(ny * 8);
      };

      const el = sectionRef.current;
      el.addEventListener('mousemove', onMouseMove, { passive: true });
      cleanupMouse = () => el.removeEventListener('mousemove', onMouseMove);
    }

    return () => {
      cleanupMouse();
      ctx.revert();
    };
  }, [introDone]);

  return (
    <section id="hero" ref={sectionRef} className={styles.hero}>
      <div ref={mediaWrapRef} className={styles.mediaLayer}>
        <EditorialImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          priority
          sizes="100vw"
          objectPosition="center 22%"
        />
      </div>

      <div className={styles.scrim} aria-hidden="true" />
      <div ref={frameRef} className={styles.editorialFrame} aria-hidden="true">
        <span className={`${styles.corner} ${styles.tl}`} />
        <span className={`${styles.corner} ${styles.tr}`} />
        <span className={`${styles.corner} ${styles.bl}`} />
        <span className={`${styles.corner} ${styles.br}`} />
      </div>

      <div ref={contentRef} className={styles.content}>
        <p className={styles.floatingDate} data-hero-reveal>
          <span>{WEDDING_CONFIG.date.display}</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>{WEDDING_CONFIG.location.city}</span>
        </p>

        <h1 className={styles.coupleTitle}>
          <span className={styles.maskWrap}>
            <span ref={groomRef} className={styles.maskInner}>
              {WEDDING_CONFIG.couple.groomFirst}
            </span>
          </span>
          <span className={styles.maskWrap}>
            <span ref={ampRef} className={`${styles.maskInner} ${styles.ampersand}`}>
              &amp;
            </span>
          </span>
          <span className={styles.maskWrap}>
            <span ref={brideRef} className={styles.maskInner}>
              {WEDDING_CONFIG.couple.brideFirst}
            </span>
          </span>
        </h1>

        <p className={styles.subtitle} data-hero-reveal>
          {WEDDING_CONFIG.couple.tagline}
        </p>

        <p className={styles.venueLine} data-hero-reveal>
          {WEDDING_CONFIG.location.venueName} · Jaipur
        </p>
      </div>

      <button
        type="button"
        className={styles.scrollCue}
        onClick={() => scrollTo('#invitation')}
        aria-label="Scroll to wedding invitation"
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </button>
    </section>
  );
}
