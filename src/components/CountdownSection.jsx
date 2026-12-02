'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EditorialImage from './EditorialImage';
import { COUNTDOWN_MEDIA, WEDDING_CONFIG } from '@/data/weddingData';
import styles from './CountdownSection.module.css';

function calculateTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return {
      isComplete: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    isComplete: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(val) {
  return String(val).padStart(2, '0');
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const syncCountdown = () => {
      setTimeLeft(calculateTimeLeft(WEDDING_CONFIG.date.isoTarget));
    };

    const initFrame = requestAnimationFrame(syncCountdown);
    const timer = setInterval(syncCountdown, 1000);

    return () => {
      cancelAnimationFrame(initFrame);
      clearInterval(timer);
    };
  }, []);

  const isWeddingDay = Boolean(timeLeft?.isComplete);

  const units = [
    { label: 'Days', value: timeLeft ? padTwo(timeLeft.days) : '--' },
    { label: 'Hours', value: timeLeft ? padTwo(timeLeft.hours) : '--' },
    { label: 'Minutes', value: timeLeft ? padTwo(timeLeft.minutes) : '--' },
    { label: 'Seconds', value: timeLeft ? padTwo(timeLeft.seconds) : '--' },
  ];

  return (
    <section
      id="countdown"
      className={styles.section}
      aria-label="Wedding Countdown"
    >
      <div className={styles.bgMedia} aria-hidden="true">
        <EditorialImage
          src={COUNTDOWN_MEDIA.image}
          alt={COUNTDOWN_MEDIA.alt}
          sizes="100vw"
          objectPosition="center center"
        />
      </div>
      <div className={styles.bgVeil} aria-hidden="true" />

      <div className={`containerNarrow ${styles.content}`}>
        <div className={styles.frame}>
          <span className="eyebrow">Counting Every Moment</span>
          <h2 className={styles.title}>
            {isWeddingDay
              ? 'Today We Begin Forever · Shubh Vivah'
              : 'Until We Say I Do in Jaipur'}
          </h2>

          {isWeddingDay ? (
            <p className={styles.weddingDayMessage}>
              The celebrations have begun at {WEDDING_CONFIG.location.venueName}
              . We cannot wait to welcome you beneath the mandap.
            </p>
          ) : (
            <div className={styles.cardsRow} role="timer" aria-live="off">
              {units.map((unit, idx) => (
                <div key={unit.label} className={styles.cardGroup}>
                  <div className={styles.digitCard}>
                    <div className={styles.digitWindow}>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={unit.value}
                          className={styles.number}
                          initial={{ y: 12, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -12, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {unit.value}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className={styles.label}>{unit.label}</span>
                  </div>
                  {idx < units.length - 1 && (
                    <span className={styles.separator} aria-hidden="true">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          <p className={styles.footerMeta}>
            {WEDDING_CONFIG.date.display} · {WEDDING_CONFIG.location.venueName}
          </p>
        </div>
      </div>
    </section>
  );
}
