'use client';

import { ArrowUp, RotateCcw } from 'lucide-react';
import { CrestMonogram } from './OrnamentMotifs';
import { useSmoothScroll } from './SmoothScrollProvider';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './FooterSection.module.css';

export default function FooterSection({ onReplayIntro }) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.crestWrap}>
            <CrestMonogram className={styles.crest} />
            <p className={styles.names}>
              {WEDDING_CONFIG.couple.groomFirst} &amp;{' '}
              {WEDDING_CONFIG.couple.brideFirst}
            </p>
            <p className={styles.hashtag}>{WEDDING_CONFIG.couple.hashtag}</p>
          </div>

          <div className={styles.columns}>
            <div className={styles.col}>
              <span className={styles.colLabel}>Wedding Date</span>
              <p className={styles.colText}>{WEDDING_CONFIG.date.display}</p>
              <p className={styles.colMuted}>
                {WEDDING_CONFIG.date.celebrationSpan}
              </p>
            </div>

            <div className={styles.col}>
              <span className={styles.colLabel}>Venue</span>
              <p className={styles.colText}>
                {WEDDING_CONFIG.location.venueName}
              </p>
              <p className={styles.colMuted}>Jaipur, Rajasthan, India</p>
            </div>

            <div className={styles.col}>
              <span className={styles.colLabel}>Hospitality Desk</span>
              <p className={styles.colText}>
                {WEDDING_CONFIG.rsvp.conciergePhone}
              </p>
              <p className={styles.colMuted}>
                {WEDDING_CONFIG.rsvp.conciergeEmail}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.credit}>Made with Love</p>

          <div className={styles.bottomActions}>
            {onReplayIntro && (
              <button
                type="button"
                className={styles.topBtn}
                onClick={onReplayIntro}
              >
                <RotateCcw size={13} strokeWidth={1.6} />
                <span>Replay Invitation</span>
              </button>
            )}

            <button
              type="button"
              className={styles.topBtn}
              onClick={() => scrollTo(0)}
              aria-label="Back to top of wedding invitation"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
