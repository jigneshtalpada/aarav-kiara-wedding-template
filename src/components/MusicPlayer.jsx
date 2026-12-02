'use client';

import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useWeddingMusic } from './MusicContext';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './MusicPlayer.module.css';

export default function MusicPlayer({ visible }) {
  const { isPlaying, isMuted, progress, togglePlay, toggleMute } =
    useWeddingMusic();

  if (!visible) return null;

  return (
    <aside
      className={styles.dock}
      aria-label="Ambient wedding music player"
      data-no-print
    >
      <button
        type="button"
        className={styles.playBtn}
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
      >
        {isPlaying ? (
          <Pause size={13} strokeWidth={1.8} />
        ) : (
          <Play size={13} strokeWidth={1.8} />
        )}
      </button>

      <div className={styles.meta}>
        <div className={styles.topRow}>
          <span className={styles.title}>{WEDDING_CONFIG.music.title}</span>
          <span
            className={`${styles.visualizer} ${isPlaying && !isMuted ? styles.active : ''}`}
            aria-hidden="true"
          >
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className={styles.trackBar} aria-hidden="true">
          <div
            className={styles.trackFill}
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        className={styles.muteBtn}
        onClick={toggleMute}
        aria-pressed={isMuted}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted || !isPlaying ? (
          <VolumeX size={14} strokeWidth={1.6} />
        ) : (
          <Volume2 size={14} strokeWidth={1.6} />
        )}
      </button>
    </aside>
  );
}
