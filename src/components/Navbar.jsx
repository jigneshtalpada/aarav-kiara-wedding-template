'use client';

import { useEffect, useState } from 'react';
import { Menu, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from './SmoothScrollProvider';
import { useWeddingMusic } from './MusicContext';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'Our Story', href: '#story', id: 'story' },
  { label: 'Celebrations', href: '#celebrations', id: 'celebrations' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'RSVP', href: '#rsvp', id: 'rsvp' },
];

export default function Navbar({ visible, onReplayIntro }) {
  const { scrollTo, setScrollLocked } = useSmoothScroll();
  const { isPlaying, togglePlay } = useWeddingMusic();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!overlayOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOverlayOpen(false);
        setScrollLocked(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [overlayOpen, setScrollLocked]);

  const openMenu = () => {
    setOverlayOpen(true);
    setScrollLocked(true);
  };

  const closeMenu = () => {
    setOverlayOpen(false);
    setScrollLocked(false);
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const wasOverlayOpen = overlayOpen;
    closeMenu();
    if (wasOverlayOpen) {
      requestAnimationFrame(() => {
        scrollTo(href);
      });
      return;
    }
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${
          visible ? styles.visible : styles.hidden
        }`}
      >
        <div
          className={styles.scrollProgressTrack}
          aria-hidden="true"
        >
          <div
            className={styles.scrollProgressFill}
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div className={styles.inner}>
          <a
            href="#hero"
            className={styles.brand}
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label="Aarav and Kiara Wedding Top"
          >
            <span className={styles.brandInitials}>
              {WEDDING_CONFIG.couple.initials}
            </span>
            <span className={styles.brandDate}>
              {WEDDING_CONFIG.date.shortDisplay}
            </span>
          </a>

          <nav className={styles.desktopNav} aria-label="Wedding Sections">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${
                  activeId === link.id ? styles.navLinkActive : ''
                }`}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.musicBtn} ${
                isPlaying ? styles.musicActive : ''
              }`}
              onClick={togglePlay}
              aria-pressed={isPlaying}
              aria-label={
                isPlaying
                  ? 'Pause ambient wedding music'
                  : 'Play ambient wedding music'
              }
            >
              {isPlaying ? (
                <Volume2 size={15} strokeWidth={1.6} />
              ) : (
                <VolumeX size={15} strokeWidth={1.6} />
              )}
              <span className={styles.musicLabel}>
                {isPlaying ? 'Sound On' : 'Sound Off'}
              </span>
            </button>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={openMenu}
              aria-expanded={overlayOpen}
              aria-label="Open full-screen editorial menu"
            >
              <Menu size={19} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {overlayOpen && (
          <motion.div
            className={styles.overlayMenu}
            role="dialog"
            aria-modal="true"
            aria-label="Wedding Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.overlayTop}>
              <span className={styles.overlayKicker}>
                {WEDDING_CONFIG.couple.groomFirst} &amp;{' '}
                {WEDDING_CONFIG.couple.brideFirst} · {WEDDING_CONFIG.date.display}
              </span>
              <button
                type="button"
                className={styles.overlayClose}
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <nav className={styles.overlayNav} aria-label="Full Menu">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={styles.overlayLink}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.45 }}
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  <span className={styles.overlayIndex}>0{idx + 1}</span>
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className={styles.overlayFooter}>
              <p className={styles.overlayVenue}>
                {WEDDING_CONFIG.location.fullLocation}
              </p>
              {onReplayIntro && (
                <button
                  type="button"
                  className={styles.replayBtn}
                  onClick={() => {
                    closeMenu();
                    onReplayIntro();
                  }}
                >
                  <RotateCcw size={14} strokeWidth={1.6} />
                  <span>Replay Envelope Invitation</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
