'use client';

import styles from './FloralOverlay.module.css';

const PETALS = [
  { id: 'p1', left: '9%', delay: '0s', duration: '17s', size: 18 },
  { id: 'p2', left: '26%', delay: '-5s', duration: '21s', size: 14 },
  { id: 'p3', left: '47%', delay: '-9s', duration: '19s', size: 16 },
  { id: 'p4', left: '68%', delay: '-3s', duration: '22s', size: 15 },
  { id: 'p5', left: '84%', delay: '-11s', duration: '18s', size: 19 },
  { id: 'p6', left: '93%', delay: '-7s', duration: '24s', size: 13 },
];

/**
 * Limited, delicate drifting botanical petals to add atmospheric depth without visual clutter.
 */
export default function FloralOverlay() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      {PETALS.map((p) => (
        <span
          key={p.id}
          className={styles.petal}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2C16.5 6.5 18 13.5 12 21.5C6 13.5 7.5 6.5 12 2Z"
              fill="currentColor"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="0.7"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
