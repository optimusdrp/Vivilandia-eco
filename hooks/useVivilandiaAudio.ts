'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { SoundEffectType } from '@/types/interactive-engine';

export function useVivilandiaAudio() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
      htmlAudioRef.current.currentTime = 0;
      htmlAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  const isCalmModeActive = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const raw = window.localStorage.getItem('vivilandia_child_wellbeing_v1');
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed?.calmMode);
    } catch {
      return false;
    }
  }, []);

  const speakWithWebSpeech = useCallback(
    (text: string) => {
      if (
        isMuted ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window)
      ) {
        setIsSpeaking(false);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      const calm = isCalmModeActive();
      utterance.rate = calm ? 0.86 : 0.94;
      utterance.pitch = calm ? 0.98 : 1.08;
      utterance.volume = volume;

      // Try selecting a Portuguese voice if available
      const voices = window.speechSynthesis.getVoices();
      const ptVoice = voices.find(
        (v) =>
          v.lang.toLowerCase().includes('pt-br') ||
          v.lang.toLowerCase().includes('pt')
      );
      if (ptVoice) {
        utterance.voice = ptVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [isMuted, volume, isCalmModeActive]
  );

  const speak = useCallback(
    (text: string, audioUrl?: string) => {
      stop();
      if (isMuted || !text.trim()) return;

      if (audioUrl && typeof window !== 'undefined') {
        try {
          const audio = new Audio(audioUrl);
          audio.volume = volume;
          htmlAudioRef.current = audio;
          audio.onplay = () => setIsSpeaking(true);
          audio.onended = () => setIsSpeaking(false);
          audio.onerror = () => {
            htmlAudioRef.current = null;
            speakWithWebSpeech(text);
          };
          audio.play().catch(() => {
            htmlAudioRef.current = null;
            speakWithWebSpeech(text);
          });
          return;
        } catch {
          speakWithWebSpeech(text);
          return;
        }
      }

      speakWithWebSpeech(text);
    },
    [isMuted, stop, volume, speakWithWebSpeech]
  );

  const playSound = useCallback(
    (type: SoundEffectType) => {
      // No Modo Sensorial Calmo (TEA / hipersensibilidade), desativa efeitos sonoros agudos mantendo apenas a voz calma da narração
      if (isMuted || isCalmModeActive() || typeof window === 'undefined') return;

      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.15 * volume, now);
        masterGain.connect(ctx.destination);

        if (type === 'magic') {
          // Sparkling arpeggio chime
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.06);
            g.gain.setValueAtTime(0.12 * volume, now + i * 0.06);
            g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now + i * 0.06);
            osc.stop(now + i * 0.06 + 0.22);
          });
        } else if (type === 'water') {
          // Gentle water droplet plop
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
          masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.connect(masterGain);
          osc.start(now);
          osc.stop(now + 0.18);
        } else if (type === 'sprout' || type === 'success') {
          // Rising joyful two-tone
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.22);
          masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.connect(masterGain);
          osc.start(now);
          osc.stop(now + 0.28);
        } else if (type === 'error') {
          // Soft low hint tone
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(180, now + 0.22);
          masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.connect(masterGain);
          osc.start(now);
          osc.stop(now + 0.25);
        } else if (type === 'fanfare') {
          // Victory medal fanfare
          const chord = [523.25, 659.25, 783.99, 1046.5];
          chord.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + idx * 0.09);
            g.gain.setValueAtTime(0.14 * volume, now + idx * 0.09);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.4);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now + idx * 0.09);
            osc.stop(now + idx * 0.09 + 0.4);
          });
        }
      } catch {
        // Ignore Web Audio API restrictions
      }
    },
    [isMuted, volume, isCalmModeActive]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stop();
      }
      return next;
    });
  }, [stop]);

  return {
    speak,
    stop,
    playSound,
    isSpeaking,
    isMuted,
    toggleMute,
    volume,
    setVolume,
  };
}

export const useAudioNarrator = useVivilandiaAudio;
