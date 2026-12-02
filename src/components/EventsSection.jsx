'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Calendar,
  CalendarPlus,
  Clock,
  MapPin,
  Shirt,
} from 'lucide-react';
import EditorialImage from './EditorialImage';
import { useSmoothScroll } from './SmoothScrollProvider';
import { downloadAllEventsIcs, downloadEventIcs } from '@/utils/calendar';
import { WEDDING_EVENTS } from '@/data/weddingData';
import styles from './EventsSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function EventsSection() {
  const sectionRef = useRef(null);
  const [activeScheduleId, setActiveScheduleId] = useState(WEDDING_EVENTS[0].id);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('[data-event-card]');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScheduleJump = (id) => {
    setActiveScheduleId(id);
    scrollTo(`#event-${id}`);
  };

  return (
    <section id="celebrations" ref={sectionRef} className={styles.section}>
      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">The Celebrations</span>
          <h2 className="sectionHeading">Four Days of Royal Festivities</h2>
          <p className="sectionLead">
            Each gathering unfolds in a distinct courtyard of The Royal Palace,
            honouring cherished traditions from sunlit marigold mornings to
            starlit Jaipur nights.
          </p>

          {/* Interactive Schedule Timeline */}
          <div className={styles.scheduleWrap}>
            <div className={styles.scheduleLine} aria-hidden="true" />
            <div className={styles.scheduleGrid} role="tablist" aria-label="Wedding Schedule Timeline">
              {WEDDING_EVENTS.map((ev) => {
                const isActive = activeScheduleId === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.scheduleNode} ${
                      isActive ? styles.scheduleNodeActive : ''
                    }`}
                    onClick={() => handleScheduleJump(ev.id)}
                  >
                    <span className={styles.nodePip} aria-hidden="true" />
                    <span className={styles.nodeDate}>{ev.shortDate}</span>
                    <span className={styles.nodeTitle}>{ev.name}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={styles.saveAllBtn}
              onClick={() => downloadAllEventsIcs(WEDDING_EVENTS)}
            >
              <CalendarPlus size={14} strokeWidth={1.6} />
              <span>Save All Wedding Dates (.ics)</span>
            </button>
          </div>
        </header>

        <div className={styles.eventsList}>
          {WEDDING_EVENTS.map((ev) => (
            <article
              key={ev.id}
              id={`event-${ev.id}`}
              className={`${styles.card} ${styles[`variant_${ev.variant}`]}`}
              data-event-card
            >
              <div className={styles.mediaCol}>
                <div className={styles.mediaFrame} data-cursor="view">
                  <EditorialImage
                    src={ev.image}
                    alt={ev.alt}
                    sizes="(max-width: 900px) 92vw, 44vw"
                    objectPosition="center 25%"
                    imgClassName={styles.cardImg}
                  />
                </div>
              </div>

              <div className={styles.bodyCol}>
                <div className={styles.topMeta}>
                  <span className={styles.dayLabel}>{ev.dayLabel}</span>
                </div>

                <h3 className={styles.eventName}>{ev.name}</h3>
                <p className={styles.description}>{ev.description}</p>

                <dl className={styles.detailsGrid}>
                  <div className={styles.detailItem}>
                    <dt className={styles.detailLabel}>
                      <Calendar size={14} strokeWidth={1.6} />
                      <span>Date</span>
                    </dt>
                    <dd className={styles.detailValue}>{ev.date}</dd>
                  </div>

                  <div className={styles.detailItem}>
                    <dt className={styles.detailLabel}>
                      <Clock size={14} strokeWidth={1.6} />
                      <span>Time</span>
                    </dt>
                    <dd className={styles.detailValue}>{ev.time}</dd>
                  </div>

                  <div className={styles.detailItem}>
                    <dt className={styles.detailLabel}>
                      <MapPin size={14} strokeWidth={1.6} />
                      <span>Venue</span>
                    </dt>
                    <dd className={styles.detailValue}>{ev.venue}</dd>
                  </div>

                  <div className={styles.detailItem}>
                    <dt className={styles.detailLabel}>
                      <Shirt size={14} strokeWidth={1.6} />
                      <span>Dress Code</span>
                    </dt>
                    <dd className={styles.detailValue}>
                      <span className={styles.dressBadge}>{ev.dressCode}</span>
                    </dd>
                  </div>
                </dl>

                <div className={styles.cardActions}>
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mapLink}
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight size={15} strokeWidth={1.6} />
                  </a>

                  <button
                    type="button"
                    className={styles.calBtn}
                    onClick={() => downloadEventIcs(ev)}
                  >
                    <CalendarPlus size={15} strokeWidth={1.6} />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
