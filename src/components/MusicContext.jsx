'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { WEDDING_CONFIG } from '@/data/weddingData';

const MusicContext = createContext({
  isPlaying: false,
  isMuted: false,
  progress: 0,
  togglePlay: () => {},
  toggleMute: () => {},
  audioError: false,
});

export function useWeddingMusic() {
  return useContext(MusicContext);
}

/**
 * Provides optional ambient wedding music controlled strictly by explicit user interaction.
 * Supports an external audio URL in WEDDING_CONFIG.music.audioSrc with graceful Web Audio fallback.
 */
export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioError, setAudioError] = useState(false);

  const audioElRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const chimeIntervalRef = useRef(null);
  const progressTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (chimeIntervalRef.current) clearInterval(chimeIntervalRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startSynth = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      setAudioError(true);
      return;
    }

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);

      // Raag Yaman inspired warm tanpura harmonic drone (D3, A3, D4, F#4)
      const freqs = [146.83, 220.0, 293.66, 369.99];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(640, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.095, ctx.currentTime);

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(master);
        osc.start();
      });

      // Gentle sitar-like ambient chime cadence
      const scale = [587.33, 659.25, 739.99, 880.0, 1108.73, 880.0];
      let step = 0;
      chimeIntervalRef.current = setInterval(() => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const now = ctx.currentTime;
        const noteOsc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        noteOsc.type = 'sine';
        noteOsc.frequency.setValueAtTime(scale[step % scale.length], now);
        step += 1;

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.07, now + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

        noteOsc.connect(noteGain);
        noteGain.connect(master);
        noteOsc.start(now);
        noteOsc.stop(now + 2.7);
      }, 2800);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
    masterGainRef.current.gain.linearRampToValueAtTime(
      isMuted ? 0.0001 : 0.14,
      ctx.currentTime + 0.9
    );

    if (!progressTimerRef.current) {
      progressTimerRef.current = setInterval(() => {
        setProgress((prev) => (prev + 1.5) % 100);
      }, 1000);
    }
    setIsPlaying(true);
  }, [isMuted]);

  const pauseAll = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (audioCtxRef.current && masterGainRef.current) {
      const ctx = audioCtxRef.current;
      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      setTimeout(() => {
        if (ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      }, 550);
    }
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseAll();
      return;
    }

    const src = WEDDING_CONFIG.music?.audioSrc?.trim();
    if (src) {
      try {
        if (!audioElRef.current) {
          const audio = new Audio(src);
          audio.loop = true;
          audio.muted = isMuted;
          audio.addEventListener('timeupdate', () => {
            if (audio.duration) {
              setProgress((audio.currentTime / audio.duration) * 100);
            }
          });
          audio.addEventListener('error', () => {
            setAudioError(true);
            audioElRef.current = null;
            startSynth();
          });
          audioElRef.current = audio;
        }
        audioElRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => startSynth());
        return;
      } catch {
        startSynth();
        return;
      }
    }

    startSynth();
  }, [isPlaying, isMuted, pauseAll, startSynth]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (audioElRef.current) {
      audioElRef.current.muted = nextMuted;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      const ctx = audioCtxRef.current;
      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      masterGainRef.current.gain.linearRampToValueAtTime(
        nextMuted ? 0.0001 : 0.14,
        ctx.currentTime + 0.3
      );
    }
  }, [isMuted]);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        progress,
        togglePlay,
        toggleMute,
        audioError,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}
