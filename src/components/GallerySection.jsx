'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import EditorialImage from './EditorialImage';
import { useSmoothScroll } from './SmoothScrollProvider';
import { GALLERY_PHOTOS } from '@/data/weddingData';
import styles from './GallerySection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function GallerySection() {
  const sectionRef = useRef(null);
  const lightboxRef = useRef(null);
  const touchStartX = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { setScrollLocked } = useSmoothScroll();

  const openLightbox = (index) => {
    setActiveIndex(index);
    setScrollLocked(true);
  };

  const closeLightbox = useCallback(() => {
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
    setActiveIndex(null);
    setScrollLocked(false);
  }, [setScrollLocked]);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  const toggleFullscreen = async () => {
    const el = lightboxRef.current;
    if (!el || typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gallery-item]',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-gallery-grid]',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  const activePhoto =
    activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`${styles.section} paperTexture`}
    >
      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">Cinematic Gallery</span>
          <h2 className="sectionHeading">Moments Held in Light</h2>
          <p className="sectionLead">
            Quiet glances, heirloom textures, and timeless architecture from our
            celebrations—click any portrait to enter immersive gallery mode.
          </p>

          <button
            type="button"
            className={styles.immersiveTrigger}
            onClick={() => openLightbox(0)}
          >
            <Maximize2 size={14} strokeWidth={1.6} />
            <span>Immersive Gallery Mode</span>
          </button>
        </header>

        <div className={styles.grid} data-gallery-grid>
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className={`${styles.tile} ${styles[`size_${photo.size}`]}`}
              onClick={() => openLightbox(index)}
              aria-label={`Open full-screen photo: ${photo.caption}`}
              data-gallery-item
              data-cursor="view"
            >
              <div className={styles.tileInner}>
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(max-width: 768px) 92vw, 45vw"
                  objectPosition="center 24%"
                  imgClassName={styles.tileImg}
                />
                <div className={styles.tileOverlay}>
                  <span className={styles.tileCaption}>{photo.caption}</span>
                  <span className={styles.expandIcon} aria-hidden="true">
                    <Expand size={16} strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            ref={lightboxRef}
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={styles.lightboxTop}
              onClick={(e) => e.stopPropagation()}
            >
              <span className={styles.counter}>
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(GALLERY_PHOTOS.length).padStart(2, '0')}
              </span>
              <div className={styles.lightboxControls}>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={toggleFullscreen}
                  aria-label={
                    isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'
                  }
                >
                  {isFullscreen ? (
                    <Minimize2 size={17} strokeWidth={1.6} />
                  ) : (
                    <Maximize2 size={17} strokeWidth={1.6} />
                  )}
                </button>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                >
                  <X size={20} strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div
              className={styles.lightboxStage}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={`${styles.navBtn} ${styles.prevBtn}`}
                onClick={showPrev}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={24} strokeWidth={1.5} />
              </button>

              <motion.div
                key={activePhoto.id}
                className={styles.lightboxMedia}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.lightboxImgWrap}>
                  <EditorialImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    sizes="92vw"
                    objectPosition="center center"
                    imgClassName={styles.lightboxImg}
                  />
                </div>
                <p className={styles.lightboxCaption}>{activePhoto.caption}</p>
              </motion.div>

              <button
                type="button"
                className={`${styles.navBtn} ${styles.nextBtn}`}
                onClick={showNext}
                aria-label="Next photograph"
              >
                <ChevronRight size={24} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
