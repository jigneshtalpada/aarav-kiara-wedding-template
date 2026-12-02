'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Map,
  MapPin,
  Plane,
  Train,
} from 'lucide-react';
import EditorialImage from './EditorialImage';
import MagneticButton from './MagneticButton';
import { VENUE_MEDIA, WEDDING_CONFIG } from '@/data/weddingData';
import styles from './VenueSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function VenueSection() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const [showDirections, setShowDirections] = useState(false);
  const [showLiveMap, setShowLiveMap] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyAddress = async () => {
    const fullAddress = `${WEDDING_CONFIG.location.venueName}, ${WEDDING_CONFIG.location.addressLine1}, ${WEDDING_CONFIG.location.addressLine2}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section id="venue" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.split}>
          <div className={styles.mediaPane}>
            <div className={styles.imageFrame}>
              {showLiveMap ? (
                <iframe
                  title="The Royal Palace Jaipur Location Map"
                  src={WEDDING_CONFIG.location.mapsEmbedUrl}
                  className={styles.mapFrame}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div ref={photoRef} className={styles.parallaxInner}>
                  <EditorialImage
                    src={VENUE_MEDIA.image}
                    alt={VENUE_MEDIA.alt}
                    sizes="(max-width: 900px) 92vw, 52vw"
                    objectPosition="center center"
                  />
                </div>
              )}
            </div>
            <div className={styles.mediaFooter}>
              <span className={styles.captionTag}>
                Jaipur Heritage Sanctuary · Est. 1835
              </span>
              <button
                type="button"
                className={styles.toggleMapLink}
                onClick={() => setShowLiveMap((prev) => !prev)}
              >
                <Map size={14} strokeWidth={1.6} />
                <span>{showLiveMap ? 'View Palace Photo' : 'View Interactive Map'}</span>
              </button>
            </div>
          </div>

          <div className={styles.infoPane}>
            <span className="eyebrow">The Destination</span>
            <h2 className="sectionHeading">
              {WEDDING_CONFIG.location.venueName}
            </h2>
            <p className={styles.citySubtitle}>Jaipur, Rajasthan, India</p>

            <p className={styles.lead}>
              Set amid sculpted Mughal gardens, sandstone pavilions, and peacock
              courtyards, The Royal Palace welcomes our families and friends for
              four unforgettable days in the Pink City.
            </p>

            <div className={styles.metaList}>
              <div className={styles.metaRow}>
                <MapPin size={16} strokeWidth={1.6} className={styles.icon} />
                <div className={styles.addressWrap}>
                  <p className={styles.metaTitle}>Address</p>
                  <p className={styles.metaText}>
                    {WEDDING_CONFIG.location.addressLine1}
                    <br />
                    {WEDDING_CONFIG.location.addressLine2}
                  </p>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={handleCopyAddress}
                  >
                    {copiedAddress ? (
                      <>
                        <Check size={13} strokeWidth={1.8} />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} strokeWidth={1.6} />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className={styles.metaRow}>
                <Compass size={16} strokeWidth={1.6} className={styles.icon} />
                <div>
                  <p className={styles.metaTitle}>Dates &amp; Check-In</p>
                  <p className={styles.metaText}>
                    {WEDDING_CONFIG.date.celebrationSpan} · Main Wedding Ceremony{' '}
                    {WEDDING_CONFIG.date.display} at 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              <MagneticButton>
                <a
                  href={WEDDING_CONFIG.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </a>
              </MagneticButton>

              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setShowDirections((prev) => !prev)}
                aria-expanded={showDirections}
              >
                <span>
                  {showDirections ? 'Hide Arrival Guide' : 'Travel & Arrival'}
                </span>
              </button>
            </div>

            {showDirections && (
              <div className={styles.directionsPanel}>
                <div className={styles.directionItem}>
                  <Plane size={15} strokeWidth={1.6} />
                  <span>{WEDDING_CONFIG.location.airportNote}</span>
                </div>
                <div className={styles.directionItem}>
                  <Train size={15} strokeWidth={1.6} />
                  <span>{WEDDING_CONFIG.location.railwayNote}</span>
                </div>
                <p className={styles.arrivalNote}>
                  {WEDDING_CONFIG.location.arrivalNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
