'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './ScratchCardSection.module.css';

export default function ScratchCardSection() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [percent, setPercent] = useState(0);

  const drawGoldFoil = useCallback((canvas) => {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#D4B57E');
    grad.addColorStop(0.35, '#C6A46A');
    grad.addColorStop(0.7, '#DFC491');
    grad.addColorStop(1, '#B48F52');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle brushed foil grain
    ctx.fillStyle = 'rgba(248, 245, 239, 0.14)';
    for (let i = 0; i < 160; i += 1) {
      const rx = (i * 73) % width;
      const ry = (i * 41) % height;
      ctx.fillRect(rx, ry, 2, 1);
    }

    // Center watermark prompt
    ctx.fillStyle = 'rgba(36, 32, 29, 0.72)';
    ctx.textAlign = 'center';
    ctx.font = '500 13px "DM Sans", sans-serif';
    ctx.fillText('SCRATCH GOLD FOIL TO REVEAL', width / 2, height / 2 - 4);
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('A private note from Aarav & Kiara', width / 2, height / 2 + 20);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.round(rect.width || 460));
    canvas.height = Math.max(200, Math.round(rect.height || 260));
    drawGoldFoil(canvas);
  }, [drawGoldFoil]);

  const computeClearedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    let total = 0;

    // Sample every 16th pixel for fast, zero-lag calculation
    for (let i = 3; i < pixels.length; i += 64) {
      total += 1;
      if (pixels[i] < 128) transparent += 1;
    }

    return total > 0 ? Math.round((transparent / total) * 100) : 0;
  }, []);

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26 * scaleX, 0, Math.PI * 2);
    ctx.fill();

    const pct = computeClearedPercent();
    setPercent(pct);
    if (pct >= 48) {
      setRevealed(true);
    }
  };

  const handleReset = () => {
    setRevealed(false);
    setPercent(0);
    if (canvasRef.current) {
      drawGoldFoil(canvasRef.current);
    }
  };

  return (
    <section className={`${styles.section} paperTexture`}>
      <div className="containerNarrow">
        <div className={styles.wrap}>
          <span className="eyebrow">A Little Surprise</span>
          <h2 className="sectionHeading">Uncover Your Keepsake Note</h2>

          <div className={styles.cardShell}>
            <div className={styles.revealedLayer} aria-live="polite">
              <div className={styles.revealedThumb}>
                <EditorialImage
                  src={WEDDING_CONFIG.scratchCard.image}
                  alt={WEDDING_CONFIG.scratchCard.alt}
                  sizes="140px"
                  objectPosition="center center"
                />
              </div>
              <Sparkles size={18} strokeWidth={1.5} className={styles.sparkIcon} />
              <h3 className={styles.hiddenTitle}>
                {WEDDING_CONFIG.scratchCard.hiddenTitle}
              </h3>
              <p className={styles.hiddenSub}>
                {WEDDING_CONFIG.scratchCard.hiddenSubtitle}
              </p>
              <p className={styles.hiddenDetails}>
                {WEDDING_CONFIG.scratchCard.hiddenDetails}
              </p>
            </div>

            <canvas
              ref={canvasRef}
              className={`${styles.canvas} ${revealed ? styles.canvasDone : ''}`}
              aria-label="Interactive gold foil scratch card"
              onMouseDown={(e) => {
                isDrawingRef.current = true;
                scratchAt(e.clientX, e.clientY);
              }}
              onMouseMove={(e) => {
                if (isDrawingRef.current) scratchAt(e.clientX, e.clientY);
              }}
              onMouseUp={() => {
                isDrawingRef.current = false;
              }}
              onMouseLeave={() => {
                isDrawingRef.current = false;
              }}
              onTouchStart={(e) => {
                isDrawingRef.current = true;
                const t = e.touches[0];
                if (t) scratchAt(t.clientX, t.clientY);
              }}
              onTouchMove={(e) => {
                if (!isDrawingRef.current) return;
                const t = e.touches[0];
                if (t) scratchAt(t.clientX, t.clientY);
              }}
              onTouchEnd={() => {
                isDrawingRef.current = false;
              }}
            />
          </div>

          <div className={styles.controls}>
            <span className={styles.progressLabel}>
              {revealed ? '100% Revealed' : `${percent}% Scratched`}
            </span>
            {!revealed ? (
              <button
                type="button"
                className={styles.actionBtn}
                onClick={() => {
                  setPercent(100);
                  setRevealed(true);
                }}
              >
                Reveal Card
              </button>
            ) : (
              <button
                type="button"
                className={styles.actionBtn}
                onClick={handleReset}
              >
                Scratch Again
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
