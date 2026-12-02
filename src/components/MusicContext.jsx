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

const STEP_MS = 430; // ~69.8 BPM romantic ballad eighth-note pulse
const TOTAL_STEPS = 32; // 4-bar romantic loop (~13.76s)

const ROMANTIC_BARS = [
  // Bar 1: Fmaj9
  {
    pad: [174.61, 220.0, 261.63, 329.63],
    arp: [174.61, 261.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63],
    melody: {
      0: { freq: 440.0, dur: 1.55, gain: 0.085 },
      4: { freq: 523.25, dur: 0.78, gain: 0.082 },
      6: { freq: 587.33, dur: 0.82, gain: 0.088 },
    },
  },
  // Bar 2: C/E (add9)
  {
    pad: [164.81, 196.0, 261.63, 293.66],
    arp: [164.81, 261.63, 392.0, 293.66, 523.25, 392.0, 329.63, 392.0],
    melody: {
      0: { freq: 659.25, dur: 1.2, gain: 0.092 },
      3: { freq: 587.33, dur: 0.42, gain: 0.078 },
      4: { freq: 523.25, dur: 1.55, gain: 0.085 },
    },
  },
  // Bar 3: Dm9
  {
    pad: [146.83, 220.0, 261.63, 349.23],
    arp: [146.83, 220.0, 329.63, 349.23, 440.0, 349.23, 329.63, 261.63],
    melody: {
      0: { freq: 698.46, dur: 0.82, gain: 0.09 },
      2: { freq: 659.25, dur: 0.82, gain: 0.085 },
      4: { freq: 587.33, dur: 0.82, gain: 0.082 },
      6: { freq: 523.25, dur: 0.82, gain: 0.08 },
    },
  },
  // Bar 4: Bbmaj7 -> C
  {
    pad: [116.54, 174.61, 220.0, 293.66],
    padHalf: [130.81, 196.0, 261.63, 329.63],
    arp: [116.54, 174.61, 261.63, 293.66, 130.81, 196.0, 293.66, 329.63],
    melody: {
      0: { freq: 587.33, dur: 1.55, gain: 0.086 },
      4: { freq: 523.25, dur: 0.8, gain: 0.082 },
      6: { freq: 392.0, dur: 0.85, gain: 0.075 },
    },
  },
];

function createHallImpulse(ctx, seconds = 2.4, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      channelData[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
  }
  return impulse;
}

function playFeltPianoNote(ctx, destination, freq, startTime, duration, peakGain) {
  const fundamental = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const noteGain = ctx.createGain();

  fundamental.type = 'triangle';
  fundamental.frequency.setValueAtTime(freq, startTime);

  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(freq * 2, startTime);

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.22, startTime);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(2600, freq * 5), startTime);
  filter.frequency.exponentialRampToValueAtTime(
    Math.max(420, freq * 1.6),
    startTime + duration
  );

  noteGain.gain.setValueAtTime(0.0001, startTime);
  noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.028);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  fundamental.connect(filter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(noteGain);
  noteGain.connect(destination);

  fundamental.start(startTime);
  overtone.start(startTime);
  fundamental.stop(startTime + duration + 0.05);
  overtone.stop(startTime + duration + 0.05);
}

function playStringsPad(ctx, destination, freqs, startTime, duration) {
  const padGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(780, startTime);

  padGain.gain.setValueAtTime(0.0001, startTime);
  padGain.gain.linearRampToValueAtTime(0.042, startTime + duration * 0.34);
  padGain.gain.linearRampToValueAtTime(0.032, startTime + duration * 0.78);
  padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.25);

  filter.connect(padGain);
  padGain.connect(destination);

  freqs.forEach((freq, idx) => {
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const voiceGain = ctx.createGain();

    oscA.type = 'sine';
    oscB.type = 'triangle';
    oscA.frequency.setValueAtTime(freq, startTime);
    oscB.frequency.setValueAtTime(freq * 1.0028, startTime);

    voiceGain.gain.setValueAtTime(idx === 0 ? 0.34 : 0.2, startTime);

    oscA.connect(voiceGain);
    oscB.connect(voiceGain);
    voiceGain.connect(filter);

    oscA.start(startTime);
    oscB.start(startTime);
    oscA.stop(startTime + duration + 0.3);
    oscB.stop(startTime + duration + 0.3);
  });
}

function playRomanticLead(ctx, destination, freq, startTime, duration, peakGain) {
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const vibrato = ctx.createOscillator();
  const vibratoGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(freq, startTime);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.26, startTime);

  vibrato.type = 'sine';
  vibrato.frequency.setValueAtTime(4.8, startTime);
  vibratoGain.gain.setValueAtTime(0.0001, startTime);
  vibratoGain.gain.linearRampToValueAtTime(freq * 0.0045, startTime + 0.32);

  vibrato.connect(vibratoGain);
  vibratoGain.connect(osc.frequency);
  vibratoGain.connect(harmonic.frequency);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1950, startTime);

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(peakGain, startTime + 0.14);
  env.gain.linearRampToValueAtTime(peakGain * 0.72, startTime + duration * 0.68);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.2);

  osc.connect(filter);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(filter);
  filter.connect(env);
  env.connect(destination);

  osc.start(startTime);
  harmonic.start(startTime);
  vibrato.start(startTime);

  const stopAt = startTime + duration + 0.25;
  osc.stop(stopAt);
  harmonic.stop(stopAt);
  vibrato.stop(stopAt);
}

/**
 * Provides optional ambient wedding music controlled strictly by explicit user interaction.
 * Supports an external audio URL in WEDDING_CONFIG.music.audioSrc with a romantic Web Audio instrumental fallback.
 */
export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioError, setAudioError] = useState(false);

  const audioElRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const dryWetBusRef = useRef(null);
  const sequencerRef = useRef(null);
  const suspendTimerRef = useRef(null);
  const stepRef = useRef(0);
  const shouldPlayRef = useRef(false);

  const clearSequencer = useCallback(() => {
    if (sequencerRef.current) {
      clearInterval(sequencerRef.current);
      sequencerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearSequencer();
      if (suspendTimerRef.current) clearTimeout(suspendTimerRef.current);
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [clearSequencer]);

  const scheduleStep = useCallback((ctx, bus, stepIndex) => {
    const barIdx = Math.floor(stepIndex / 8) % ROMANTIC_BARS.length;
    const beatStep = stepIndex % 8;
    const bar = ROMANTIC_BARS[barIdx];
    const now = ctx.currentTime + 0.03;

    // 1. Lush strings pad per bar (with gentle mid-bar chord lift on bar 4)
    if (beatStep === 0) {
      const padDuration = bar.padHalf ? (STEP_MS * 4) / 1000 : (STEP_MS * 8) / 1000;
      playStringsPad(ctx, bus, bar.pad, now, padDuration);
    }
    if (beatStep === 4 && bar.padHalf) {
      playStringsPad(ctx, bus, bar.padHalf, now, (STEP_MS * 4) / 1000);
    }

    // 2. Rolling romantic felt-piano arpeggio
    const arpFreq = bar.arp[beatStep];
    const isDownbeat = beatStep === 0 || beatStep === 4;
    playFeltPianoNote(
      ctx,
      bus,
      arpFreq,
      now,
      isDownbeat ? 1.85 : 1.35,
      isDownbeat ? 0.14 : 0.095
    );

    // 3. Expressive singing lead melody
    const melodyNote = bar.melody[beatStep];
    if (melodyNote) {
      playRomanticLead(
        ctx,
        bus,
        melodyNote.freq,
        now + 0.01,
        melodyNote.dur,
        melodyNote.gain
      );
    }
  }, []);

  const startSynth = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      setAudioError(true);
      return;
    }

    if (suspendTimerRef.current) {
      clearTimeout(suspendTimerRef.current);
      suspendTimerRef.current = null;
    }

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);

      const bus = ctx.createGain();
      bus.gain.setValueAtTime(1, ctx.currentTime);

      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.68, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = createHallImpulse(ctx);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.42, ctx.currentTime);

      bus.connect(dryGain);
      dryGain.connect(master);

      bus.connect(convolver);
      convolver.connect(wetGain);
      wetGain.connect(master);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      dryWetBusRef.current = bus;
    }

    const ctx = audioCtxRef.current;
    const bus = dryWetBusRef.current;
    const master = masterGainRef.current;

    shouldPlayRef.current = true;

    const beginPlayback = () => {
      if (!shouldPlayRef.current) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.linearRampToValueAtTime(
        isMuted ? 0.0001 : 0.55,
        ctx.currentTime + 0.65
      );

      clearSequencer();

      const tick = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const currentStep = stepRef.current % TOTAL_STEPS;
        scheduleStep(ctx, bus, currentStep);
        setProgress(((currentStep + 1) / TOTAL_STEPS) * 100);
        stepRef.current = (currentStep + 1) % TOTAL_STEPS;
      };

      tick();
      sequencerRef.current = setInterval(tick, STEP_MS);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(beginPlayback).catch(() => {});
    } else {
      beginPlayback();
    }

    setIsPlaying(true);
  }, [clearSequencer, isMuted, scheduleStep]);

  const pauseAll = useCallback(() => {
    shouldPlayRef.current = false;
    clearSequencer();
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (audioCtxRef.current && masterGainRef.current) {
      const ctx = audioCtxRef.current;
      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      masterGainRef.current.gain.linearRampToValueAtTime(
        0.0001,
        ctx.currentTime + 0.4
      );
      if (suspendTimerRef.current) clearTimeout(suspendTimerRef.current);
      suspendTimerRef.current = setTimeout(() => {
        if (ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      }, 450);
    }
    setIsPlaying(false);
  }, [clearSequencer]);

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
        nextMuted ? 0.0001 : 0.55,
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
