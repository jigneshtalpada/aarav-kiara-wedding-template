'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Gift } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './GiftSection.module.css';

export default function GiftSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_CONFIG.gift.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className={styles.section}>
      <div className="containerNarrow">
        <div className={styles.box}>
          <div className={styles.cameo}>
            <EditorialImage
              src={WEDDING_CONFIG.gift.image}
              alt={WEDDING_CONFIG.gift.alt}
              sizes="120px"
              objectPosition="center center"
            />
          </div>
          <span className="eyebrow">Blessings &amp; Shagun</span>
          <h2 className={styles.heading}>A Quiet Token of Love</h2>
          <p className={styles.note}>{WEDDING_CONFIG.gift.note}</p>

          <button
            type="button"
            className={styles.giftTrigger}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
          >
            <motion.span
              animate={{ y: isOpen ? -3 : 0 }}
              transition={{ duration: 0.35 }}
              className={styles.giftIconWrap}
            >
              <Gift size={18} strokeWidth={1.5} />
            </motion.span>
            <span>{isOpen ? 'Close Shagun Card' : 'Open Gift Registry Note'}</span>
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                className={styles.drawer}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.drawerInner}>
                  {/* Minimal geometric placeholder QR motif */}
                  <div className={styles.qrFrame} aria-label="Demo UPI QR Code Placeholder">
                    <svg viewBox="0 0 96 96" className={styles.qrSvg} aria-hidden="true">
                      <rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="3" fill="none" />
                      <rect x="13" y="13" width="10" height="10" fill="currentColor" />
                      <rect x="66" y="6" width="24" height="24" stroke="currentColor" strokeWidth="3" fill="none" />
                      <rect x="73" y="13" width="10" height="10" fill="currentColor" />
                      <rect x="6" y="66" width="24" height="24" stroke="currentColor" strokeWidth="3" fill="none" />
                      <rect x="13" y="73" width="10" height="10" fill="currentColor" />
                      <rect x="40" y="10" width="6" height="6" fill="currentColor" />
                      <rect x="52" y="18" width="6" height="6" fill="currentColor" />
                      <rect x="40" y="38" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" />
                      <rect x="45" y="43" width="6" height="6" fill="currentColor" />
                      <rect x="12" y="42" width="10" height="6" fill="currentColor" />
                      <rect x="66" y="42" width="18" height="6" fill="currentColor" />
                      <rect x="42" y="66" width="8" height="18" fill="currentColor" />
                      <rect x="58" y="68" width="12" height="8" fill="currentColor" />
                      <rect x="76" y="74" width="10" height="12" fill="currentColor" />
                    </svg>
                    <span className={styles.qrCaption}>Demo QR Placeholder</span>
                  </div>

                  <div className={styles.upiMeta}>
                    <span className={styles.payee}>
                      {WEDDING_CONFIG.gift.payeeLabel}
                    </span>
                    <div className={styles.upiRow}>
                      <code className={styles.upiCode}>
                        {WEDDING_CONFIG.gift.upiId}
                      </code>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={handleCopyUpi}
                      >
                        {copied ? (
                          <>
                            <Check size={14} strokeWidth={1.8} />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} strokeWidth={1.6} />
                            <span>Copy UPI ID</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
