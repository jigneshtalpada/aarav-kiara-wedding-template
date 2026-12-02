'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import {
  BotanicalSprig,
  OrnamentalRule,
  SacredLotusMotif,
} from './OrnamentMotifs';
import { INVITATION_FAMILIES } from '@/data/weddingData';
import styles from './InvitationSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function InvitationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-invite-reveal]',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="invitation"
      ref={sectionRef}
      className={`${styles.section} paperTexture`}
    >
      <div className="containerNarrow">
        <div className={styles.card}>
          <BotanicalSprig className={styles.floralTopLeft} />
          <BotanicalSprig className={styles.floralBottomRight} />

          <div className={styles.sacredHeader} data-invite-reveal>
            <SacredLotusMotif className={styles.lotus} />
            <p className={styles.sanskrit}>
              {INVITATION_FAMILIES.sacredInvocation}
            </p>
            <p className={styles.sanskritSub}>
              {INVITATION_FAMILIES.sacredSubtext}
            </p>
          </div>

          <h2 className={styles.headline} data-invite-reveal>
            {INVITATION_FAMILIES.headline}
          </h2>

          <div data-invite-reveal>
            <OrnamentalRule className={styles.rule} />
          </div>

          <div className={styles.familiesGrid} data-invite-reveal>
            <article className={styles.familyBlock}>
              <div className={styles.portraitArch} data-cursor="view">
                <EditorialImage
                  src={INVITATION_FAMILIES.groomSide.image}
                  alt={INVITATION_FAMILIES.groomSide.alt}
                  sizes="(max-width: 768px) 180px, 210px"
                  objectPosition="center 20%"
                />
              </div>
              <span className={styles.sideLabel}>
                {INVITATION_FAMILIES.groomSide.label}
              </span>
              <h3 className={styles.personName}>
                {INVITATION_FAMILIES.groomSide.name}
              </h3>
              <p className={styles.lineage}>
                {INVITATION_FAMILIES.groomSide.parents}
              </p>
              <p className={styles.grandparents}>
                {INVITATION_FAMILIES.groomSide.grandparents}
              </p>
              <span className={styles.cityTag}>
                {INVITATION_FAMILIES.groomSide.city}
              </span>
            </article>

            <div className={styles.centerDivider} aria-hidden="true">
              <span className={styles.wedsLabel}>weds</span>
            </div>

            <article className={styles.familyBlock}>
              <div className={styles.portraitArch} data-cursor="view">
                <EditorialImage
                  src={INVITATION_FAMILIES.brideSide.image}
                  alt={INVITATION_FAMILIES.brideSide.alt}
                  sizes="(max-width: 768px) 180px, 210px"
                  objectPosition="center 20%"
                />
              </div>
              <span className={styles.sideLabel}>
                {INVITATION_FAMILIES.brideSide.label}
              </span>
              <h3 className={styles.personName}>
                {INVITATION_FAMILIES.brideSide.name}
              </h3>
              <p className={styles.lineage}>
                {INVITATION_FAMILIES.brideSide.parents}
              </p>
              <p className={styles.grandparents}>
                {INVITATION_FAMILIES.brideSide.grandparents}
              </p>
              <span className={styles.cityTag}>
                {INVITATION_FAMILIES.brideSide.city}
              </span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
