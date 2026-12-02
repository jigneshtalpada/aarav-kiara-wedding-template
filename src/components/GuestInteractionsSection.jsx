'use client';

import { useState } from 'react';
import {
  CalendarPlus,
  Check,
  Copy,
  MessageSquareHeart,
  Printer,
  Share2,
} from 'lucide-react';
import EditorialImage from './EditorialImage';
import { downloadAllEventsIcs } from '@/utils/calendar';
import {
  INITIAL_DEMO_WISHES,
  SHARE_MEDIA,
  WEDDING_CONFIG,
  WEDDING_EVENTS,
} from '@/data/weddingData';
import styles from './GuestInteractionsSection.module.css';

export default function GuestInteractionsSection() {
  const [wishes, setWishes] = useState(INITIAL_DEMO_WISHES);
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [wishError, setWishError] = useState('');
  const [wishPosted, setWishPosted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) {
      setWishError('Please share your name and a blessing for the couple.');
      return;
    }

    setWishes((prev) => [
      {
        id: `wish-${Date.now()}`,
        author: author.trim(),
        city: city.trim() || 'Guest',
        message: message.trim(),
      },
      ...prev,
    ]);

    setAuthor('');
    setCity('');
    setMessage('');
    setWishError('');
    setWishPosted(true);
    setTimeout(() => setWishPosted(false), 3000);
  };

  const getShareUrl = () =>
    typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `You are warmly invited to the wedding of ${WEDDING_CONFIG.couple.groomFirst} & ${WEDDING_CONFIG.couple.brideFirst} (${WEDDING_CONFIG.date.display} · ${WEDDING_CONFIG.location.venueName}, Jaipur): ${getShareUrl()}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${WEDDING_CONFIG.couple.groomFirst} & ${WEDDING_CONFIG.couple.brideFirst} — Wedding Invitation`,
          text: `Join us in Jaipur on ${WEDDING_CONFIG.date.display}`,
          url,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopyInvite();
  };

  return (
    <section className={`${styles.section} paperTexture`}>
      <div className="container">
        <div className={styles.layout}>
          {/* Left: Wedding Wishes (Session Demo) */}
          <div className={styles.wishesPane}>
            <span className="eyebrow">Guest Blessings</span>
            <h2 className={styles.heading}>Leave a Wedding Wish</h2>
            <p className={styles.subnote}>
              Interactive demo preview—wishes added here appear immediately for
              your session.
            </p>

            <form onSubmit={handleAddWish} className={styles.wishForm} noValidate>
              <div className={styles.wishRow}>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  className={styles.input}
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City (Optional)"
                  aria-label="City"
                  className={styles.input}
                />
              </div>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a heartfelt note for Aarav & Kiara *"
                aria-label="Wedding Wish Message"
                className={styles.textarea}
              />
              {wishError && <p className={styles.error}>{wishError}</p>}
              {wishPosted && (
                <p className={styles.success}>
                  Your blessing has been added to this session&apos;s wall.
                </p>
              )}
              <button type="submit" className={styles.submitWishBtn}>
                <MessageSquareHeart size={15} strokeWidth={1.6} />
                <span>Post Blessing</span>
              </button>
            </form>

            <div className={styles.wishesList}>
              {wishes.map((w) => (
                <article key={w.id} className={styles.wishCard}>
                  <p className={styles.wishText}>&ldquo;{w.message}&rdquo;</p>
                  <p className={styles.wishMeta}>
                    {w.author} · <span>{w.city}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Share & Save Toolkit */}
          <aside className={styles.sharePane} data-no-print>
            <div className={styles.sharePhoto} data-cursor="view">
              <EditorialImage
                src={SHARE_MEDIA.image}
                alt={SHARE_MEDIA.alt}
                sizes="(max-width: 960px) 92vw, 380px"
                objectPosition="center 22%"
              />
            </div>
            <span className="eyebrow">Share &amp; Save</span>
            <h3 className={styles.shareHeading}>Keep the Invitation Close</h3>
            <p className={styles.shareCopy}>
              Share this invitation with family members, add all four Jaipur
              celebrations to your calendar, or print a keepsake copy.
            </p>

            <div className={styles.toolkit}>
              <button
                type="button"
                className={styles.toolBtn}
                onClick={handleCopyInvite}
              >
                {copiedLink ? (
                  <Check size={15} strokeWidth={1.8} />
                ) : (
                  <Copy size={15} strokeWidth={1.6} />
                )}
                <span>{copiedLink ? 'Invitation Link Copied' : 'Copy Invitation Link'}</span>
              </button>

              <button
                type="button"
                className={styles.toolBtn}
                onClick={handleWhatsAppShare}
              >
                <Share2 size={15} strokeWidth={1.6} />
                <span>Share on WhatsApp</span>
              </button>

              <button
                type="button"
                className={styles.toolBtn}
                onClick={handleNativeShare}
              >
                <Share2 size={15} strokeWidth={1.6} />
                <span>Share Invitation</span>
              </button>

              <button
                type="button"
                className={styles.toolBtn}
                onClick={() => downloadAllEventsIcs(WEDDING_EVENTS)}
              >
                <CalendarPlus size={15} strokeWidth={1.6} />
                <span>Save All Dates (.ics)</span>
              </button>

              <button
                type="button"
                className={styles.toolBtn}
                onClick={() => window.print()}
              >
                <Printer size={15} strokeWidth={1.6} />
                <span>Print Keepsake Card</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
