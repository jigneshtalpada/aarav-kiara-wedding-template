'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './EditorialImage.module.css';

/**
 * Optimized Next.js image wrapper with graceful editorial fallback
 * when remote photography is unavailable.
 */
export default function EditorialImage({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`${styles.fallback} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className={styles.fallbackFrame}>
          <span className={styles.fallbackMonogram}>A &amp; K</span>
          <span className={styles.fallbackCaption}>{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes}
        quality={85}
        style={{ objectPosition }}
        className={`${styles.image} ${isLoaded ? styles.loaded : ''} ${imgClassName}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
