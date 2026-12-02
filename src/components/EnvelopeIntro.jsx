'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { BotanicalSprig, OrnamentalRule } from './OrnamentMotifs';
import MagneticButton from './MagneticButton';
import { useWeddingMusic } from './MusicContext';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './EnvelopeIntro.module.css';

const DUST_PARTICLES = [
  { id: 'd1', left: '14%', top: '22%', delay: '0s', size: 3 },
  { id: 'd2', left: '24%', top: '68%', delay: '-2s', size: 2 },
  { id: 'd3', left: '33%', top: '31%', delay: '-4s', size: 3 },
  { id: 'd4', left: '46%', top: '18%', delay: '-1s', size: 2 },
  { id: 'd5', left: '58%', top: '76%', delay: '-3s', size: 3 },
  { id: 'd6', left: '67%', top: '26%', delay: '-5s', size: 2 },
  { id: 'd7', left: '78%', top: '60%', delay: '-2.5s', size: 3 },
  { id: 'd8', left: '86%', top: '34%', delay: '-4.5s', size: 2 },
  { id: 'd9', left: '20%', top: '44%', delay: '-1.5s', size: 2 },
  { id: 'd10', left: '74%', top: '82%', delay: '-3.5s', size: 3 },
];

export default function EnvelopeIntro({
  onComplete,
  onOpenStart,
  ready = true,
}) {
  const overlayRef = useRef(null);
  const topControlsRef = useRef(null);
  const sealRef = useRef(null);
  const sealLeftRef = useRef(null);
  const sealRightRef = useRef(null);
  const flapRef = useRef(null);
  const cardRef = useRef(null);
  const hintRef = useRef(null);
  const titleRef = useRef(null);
  const stageRef = useRef(null);
  const [isOpening, setIsOpening] = useState(false);

  const { isPlaying, togglePlay } = useWeddingMusic();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealTargets = [
      titleRef.current,
      stageRef.current,
      hintRef.current,
    ];

    if (!ready) {
      if (!prefersReducedMotion) {
        gsap.set(revealTargets, { opacity: 0, y: 20 });
        gsap.set(topControlsRef.current, { opacity: 0 });
      }
      return undefined;
    }

    if (prefersReducedMotion) {
      gsap.set([...revealTargets, topControlsRef.current], {
        opacity: 1,
        y: 0,
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topControlsRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
        }
      );
      gsap.fromTo(
        revealTargets,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
        }
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [ready]);

  const handleOpen = () => {
    if (!ready || isOpening) return;
    setIsOpening(true);
    onOpenStart?.();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.to(hintRef.current, {
      opacity: 0,
      y: 8,
      duration: 0.28,
      ease: 'power2.out',
    })
      // 1. Wax seal cracks gently apart and dissolves
      .to(
        sealLeftRef.current,
        {
          x: -14,
          y: 6,
          rotation: -14,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.inOut',
        },
        0.04
      )
      .to(
        sealRightRef.current,
        {
          x: 14,
          y: 6,
          rotation: 14,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.inOut',
        },
        0.04
      )
      .to(
        sealRef.current,
        {
          scale: 1.08,
          opacity: 0,
          duration: 0.44,
          ease: 'power2.out',
        },
        0.04
      )
      // 2. Envelope flap opens in 3D
      .to(
        flapRef.current,
        {
          rotateX: -175,
          duration: 0.78,
          ease: 'power3.inOut',
          onUpdate: function () {
            if (this.progress() > 0.44 && flapRef.current) {
              flapRef.current.style.zIndex = '1';
            }
          },
        },
        0.25
      )
      // 3. Invitation card slides upward
      .to(
        cardRef.current,
        {
          y: -120,
          scale: 1.04,
          duration: 0.72,
          ease: 'power3.out',
        },
        0.58
      )
      // 4. Camera-like zoom transition into the Hero
      .to(
        stageRef.current,
        {
          scale: 1.12,
          duration: 0.65,
          ease: 'power2.inOut',
        },
        1.14
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.56,
          ease: 'power2.inOut',
        },
        1.22
      );
  };

  return (
    <div
      ref={overlayRef}
      className={`${styles.overlay} ${!ready ? styles.notReady : ''} paperTexture`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!ready}
      aria-label="Wedding Invitation Envelope"
    >
      <div className={styles.frameBorder} aria-hidden="true" />

      {/* Subtle gold dust motes */}
      <div className={styles.dustLayer} aria-hidden="true">
        {DUST_PARTICLES.map((p) => (
          <span
            key={p.id}
            className={styles.dust}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Top Controls: Sound Toggle & Skip Intro */}
      <div ref={topControlsRef} className={styles.topControls}>
        <button
          type="button"
          className={styles.soundBtn}
          onClick={togglePlay}
          disabled={!ready}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
        >
          {isPlaying ? (
            <Volume2 size={14} strokeWidth={1.6} />
          ) : (
            <VolumeX size={14} strokeWidth={1.6} />
          )}
          <span>{isPlaying ? 'Sound On' : 'Sound Off'}</span>
        </button>

        <button
          type="button"
          className={styles.skipBtn}
          onClick={onComplete}
          disabled={!ready || isOpening}
        >
          Skip Intro
        </button>
      </div>

      <div className={styles.centerWrap}>
        <div ref={titleRef} className={styles.headerBlock}>
          <span className={styles.kicker}>
            {WEDDING_CONFIG.location.venueName} · {WEDDING_CONFIG.location.city}
          </span>
          <h1 className={styles.title}>A Special Invitation</h1>
          <OrnamentalRule className={styles.rule} />
        </div>

        <div
          ref={stageRef}
          className={styles.stage}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Open wedding invitation envelope"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          <BotanicalSprig className={styles.sprigLeft} />
          <BotanicalSprig className={styles.sprigRight} />

          <div className={styles.envelope}>
            <div className={styles.envelopeBack} />

            <div ref={cardRef} className={styles.card}>
              <div className={styles.cardInner}>
                <span className={styles.cardKicker}>Shubh Vivah</span>
                <p className={styles.cardNames}>
                  {WEDDING_CONFIG.couple.groomFirst}{' '}
                  <span className={styles.amp}>&amp;</span>{' '}
                  {WEDDING_CONFIG.couple.brideFirst}
                </p>
                <span className={styles.cardDate}>
                  {WEDDING_CONFIG.date.display}
                </span>
                <span className={styles.cardCity}>
                  {WEDDING_CONFIG.location.venueName}, Jaipur
                </span>
              </div>
            </div>

            <div className={styles.pocketLeft} />
            <div className={styles.pocketRight} />
            <div className={styles.pocketBottom} />

            <div ref={flapRef} className={styles.flap}>
              <div className={styles.flapTriangle} />
            </div>

            {/* Interactive Burgundy Wax Seal with crack halves */}
            <div ref={sealRef} className={styles.waxSeal} aria-hidden="true">
              <div ref={sealLeftRef} className={styles.waxHalfLeft} />
              <div ref={sealRightRef} className={styles.waxHalfRight} />
              <div className={styles.waxInner}>
                <span className={styles.waxMonogram}>A&amp;K</span>
              </div>
            </div>
          </div>
        </div>

        <div ref={hintRef} className={styles.ctaWrap}>
          <MagneticButton>
            <button
              type="button"
              className={styles.openBtn}
              onClick={handleOpen}
              disabled={!ready || isOpening}
            >
              <span>Open Invitation</span>
            </button>
          </MagneticButton>
          <p className={styles.subHint}>
            {WEDDING_CONFIG.couple.groomFirst} &amp;{' '}
            {WEDDING_CONFIG.couple.brideFirst} · {WEDDING_CONFIG.date.display}
          </p>
        </div>
      </div>
    </div>
  );
}
