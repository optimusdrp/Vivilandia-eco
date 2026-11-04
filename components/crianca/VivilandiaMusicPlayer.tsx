'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Music,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Mic,
  CloudRain,
  Sun,
  Sprout,
  Droplets,
  Utensils,
  Bug,
  Bird,
  Wind,
  Heart,
  Sparkles,
  Lock,
  Crown,
  CheckCircle2,
} from 'lucide-react';
import {
  LyricIconType,
  MusicTrackCategory,
  VivilandiaMusicTrack,
  canAccessMusicTrack,
} from '@/types/vivilandia';
import { useVivilandia } from '@/context/vivilandia-context';
import { useChildWellbeing } from '@/context/ChildWellbeingContext';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';

interface VivilandiaMusicPlayerProps {
  /** Define se o player está sendo exibido na Área da Criança ou no Portal da Escola */
  mode?: 'CHILD' | 'SCHOOL';
  onRequestParentalUpgrade?: (lockedTrackTitle: string) => void;
}

export function VivilandiaMusicPlayer({
  mode = 'CHILD',
  onRequestParentalUpgrade,
}: VivilandiaMusicPlayerProps) {
  const {
    musicTracks,
    familySubscription,
    schoolSubscription,
    schoolTenant,
    rewardGoldenSeeds,
  } = useVivilandia();
  const { calmMode } = useChildWellbeing();
  const { speak, stop, isMuted } = useVivilandiaAudio();

  const [categoryFilter, setCategoryFilter] = useState<
    'TODAS' | MusicTrackCategory
  >('TODAS');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    musicTracks[0]?.id || 'track-hora-de-plantar'
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [singAlongActive, setSingAlongActive] = useState<boolean>(true);
  const [activeLyricIndex, setActiveLyricIndex] = useState<number>(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const melodyIntervalRef = useRef<number | null>(null);
  const lyricTimerRef = useRef<number | null>(null);
  const noteStepRef = useRef<number>(0);

  // Determina a assinatura ativa conforme o módulo (Família ou Escola B2B)
  const isTrackUnlocked = useCallback(
    (track: VivilandiaMusicTrack) => {
      const activeSubscription =
        mode === 'SCHOOL'
          ? schoolTenant.licensePlan === 'PARTNER_FULL_ECOSYSTEM'
            ? {
                planId: 'plan-school-complete',
                billingCycle: 'ANNUAL' as const,
                status: 'ACTIVE' as const,
                renewsAt: '2027',
              }
            : schoolTenant.licensePlan === 'PARTNER_STANDARD'
            ? {
                planId: 'plan-school-complete',
                billingCycle: 'MONTHLY' as const,
                status: 'ACTIVE' as const,
                renewsAt: '2027',
              }
            : schoolSubscription
          : familySubscription;
      return canAccessMusicTrack(activeSubscription, track.accessTier);
    },
    [mode, schoolTenant.licensePlan, schoolSubscription, familySubscription]
  );

  const filteredTracks = musicTracks.filter((t) => {
    if (categoryFilter === 'TODAS') return true;
    return t.category === categoryFilter;
  });

  const currentTrack =
    musicTracks.find((t) => t.id === selectedTrackId) ||
    filteredTracks[0] ||
    musicTracks[0];

  const stopSynthesizer = useCallback(() => {
    if (melodyIntervalRef.current) {
      window.clearInterval(melodyIntervalRef.current);
      melodyIntervalRef.current = null;
    }
    if (lyricTimerRef.current) {
      window.clearInterval(lyricTimerRef.current);
      lyricTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore
      }
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopSynthesizer();
    };
  }, [stopSynthesizer]);

  // Motor Web Audio para Melodias Infantis e Paisagens Sonoras da Natureza
  const startSynthesizerForTrack = useCallback(
    (track: VivilandiaMusicTrack) => {
      stopSynthesizer();
      if (isMuted || typeof window === 'undefined') return;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      noteStepRef.current = 0;

      const notes =
        track.melodyNotes && track.melodyNotes.length > 0
          ? track.melodyNotes
          : [261.63, 329.63, 392.0, 523.25];

      const intervalMs =
        track.category === 'PAISAGEM_SONORA'
          ? 900
          : Math.max(380, Math.round((60 / (track.bpm || 108)) * 1000));

      const playStep = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          return;
        }
        const now = ctx.currentTime;
        const step = noteStepRef.current;
        const freq = notes[step % notes.length];
        noteStepRef.current += 1;

        if (track.category === 'PAISAGEM_SONORA') {
          if (track.soundscapePreset === 'rain_garden') {
            // Gotinhas suaves de chuva na horta
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq * 0.8, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.2, now + 0.12);
            gain.gain.setValueAtTime(calmMode ? 0.04 : 0.07, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.25);
          } else {
            // Passarinhos da manhã e brisa suave
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.18);
            gain.gain.setValueAtTime(calmMode ? 0.04 : 0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.35);
          }
        } else {
          // Melodia infantil estilo xilofone/kalimba suave
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(calmMode ? 0.05 : 0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.32);
        }
      };

      playStep();
      melodyIntervalRef.current = window.setInterval(playStep, intervalMs);

      // Avança automaticamente os versos do Karaokê Visual ("Cantar Junto")
      if (track.lyrics.length > 0) {
        lyricTimerRef.current = window.setInterval(() => {
          setActiveLyricIndex((prev) => {
            const nextIdx = (prev + 1) % track.lyrics.length;
            return nextIdx;
          });
        }, 4800);
      }
    },
    [calmMode, isMuted, stopSynthesizer]
  );

  // Quando o verso ativo muda no modo Cantar Junto, narra o verso com voz acolhedora
  useEffect(() => {
    if (!isPlaying || !singAlongActive || !currentTrack) return;
    const line = currentTrack.lyrics[activeLyricIndex];
    if (line) {
      speak(line.text);
    }
  }, [activeLyricIndex, isPlaying, singAlongActive, currentTrack, speak]);

  const handlePlayPauseTrack = (track: VivilandiaMusicTrack) => {
    const unlocked = isTrackUnlocked(track);
    if (!unlocked) {
      stopSynthesizer();
      setIsPlaying(false);
      speak(
        `A faixa ${track.title} é exclusiva para assinantes ${
          track.accessTier === 'ANNUAL' ? 'do Plano Anual' : 'Mensal ou Anual'
        }.`
      );
      onRequestParentalUpgrade?.(track.title);
      return;
    }

    if (currentTrack?.id === track.id && isPlaying) {
      stopSynthesizer();
      stop();
      setIsPlaying(false);
      return;
    }

    setSelectedTrackId(track.id);
    setActiveLyricIndex(0);
    setIsPlaying(true);
    startSynthesizerForTrack(track);
    if (mode === 'CHILD') {
      rewardGoldenSeeds(5, track.pillar);
    }
  };

  const handleNextTrack = () => {
    const unlockedList = filteredTracks.filter(isTrackUnlocked);
    if (unlockedList.length === 0) return;
    const currentIndex = unlockedList.findIndex(
      (t) => t.id === currentTrack?.id
    );
    const nextTrack =
      unlockedList[(currentIndex + 1) % unlockedList.length] || unlockedList[0];
    setSelectedTrackId(nextTrack.id);
    setActiveLyricIndex(0);
    if (isPlaying) {
      startSynthesizerForTrack(nextTrack);
    }
  };

  const handlePrevTrack = () => {
    const unlockedList = filteredTracks.filter(isTrackUnlocked);
    if (unlockedList.length === 0) return;
    const currentIndex = unlockedList.findIndex(
      (t) => t.id === currentTrack?.id
    );
    const prevTrack =
      unlockedList[
        (currentIndex - 1 + unlockedList.length) % unlockedList.length
      ] || unlockedList[0];
    setSelectedTrackId(prevTrack.id);
    setActiveLyricIndex(0);
    if (isPlaying) {
      startSynthesizerForTrack(prevTrack);
    }
  };

  const renderLyricIcon = (icon: LyricIconType, className = 'w-6 h-6') => {
    switch (icon) {
      case 'seed':
      case 'sprout':
        return <Sprout className={className} />;
      case 'water':
        return <Droplets className={className} />;
      case 'sun':
        return <Sun className={className} />;
      case 'hands':
        return <Sparkles className={className} />;
      case 'chef':
        return <Utensils className={className} />;
      case 'bee':
      case 'worm':
        return <Bug className={className} />;
      case 'rain':
        return <CloudRain className={className} />;
      case 'bird':
        return <Bird className={className} />;
      case 'wind':
        return <Wind className={className} />;
      case 'heart':
      default:
        return <Heart className={className} />;
    }
  };

  const getAccessTierBadge = (tier: VivilandiaMusicTrack['accessTier']) => {
    if (tier === 'FREE') {
      return {
        label: 'GRATUITA',
        className: 'bg-emerald-100 text-emerald-900',
      };
    }
    if (tier === 'MONTHLY') {
      return {
        label: 'ASSINANTES MENSAL / ANUAL',
        className: 'bg-amber-200 text-amber-950',
      };
    }
    return {
      label: 'EXCLUSIVO PLANO ANUAL VIP',
      className: 'bg-purple-200 text-purple-950',
    };
  };

  if (!currentTrack) return null;

  return (
    <div className="space-y-6">
      {/* Cabeçalho da Rádio Vivilândia */}
      <div
        className={`rounded-[2rem] border-4 p-6 sm:p-8 shadow-xl ${
          calmMode
            ? 'bg-[#F4F7F4] border-[#B8CEB8]'
            : 'bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 text-white border-amber-400'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5" />
                Rádio & Músicas da Vivilândia
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  calmMode
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-emerald-800 text-emerald-100'
                }`}
              >
                {mode === 'SCHOOL'
                  ? 'Musicalização Infantil & Paisagens Sonoras para Sala de Aula'
                  : 'Canções da Horta, Karaokê Ilustrado & Sons da Natureza'}
              </span>
            </div>

            <h2
              className={`font-serif text-2xl sm:text-3xl font-black ${
                calmMode ? 'text-stone-900' : 'text-white'
              }`}
            >
              Estação Musical Plantar, Colher e Cozinhar
            </h2>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                calmMode ? 'text-stone-600' : 'text-emerald-100'
              }`}
            >
              Cante junto com as letras ilustradas por ícones ou relaxe com os
              sons reais da natureza (chuva na horta, passarinhos e vento nas
              folhas).
            </p>
          </div>

          {/* Filtros de Estilo Musical */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {(
              [
                { id: 'TODAS', label: `Todas (${musicTracks.length})` },
                { id: 'CANCAO_EDUCATIVA', label: 'Canções Cantadas' },
                { id: 'PAISAGEM_SONORA', label: 'Sons da Natureza' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all whitespace-nowrap ${
                  categoryFilter === tab.id
                    ? 'bg-amber-400 text-stone-950 shadow-md'
                    : calmMode
                    ? 'bg-white text-stone-700 border border-stone-300'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Palco Principal do Player + Modo "Cantar Junto" (Karaokê Visual Infantil) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Coluna Esquerda (5 cols): Vitrola / Controles Rítmicos */}
          <div
            className={`lg:col-span-5 rounded-3xl p-6 flex flex-col justify-between gap-5 border-2 ${
              calmMode
                ? 'bg-white border-stone-200 text-stone-900'
                : 'bg-white/10 backdrop-blur-md border-white/20 text-white'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${
                    getAccessTierBadge(currentTrack.accessTier).className
                  }`}
                >
                  {getAccessTierBadge(currentTrack.accessTier).label}
                </span>
                <span className="text-xs font-mono opacity-80">
                  Pilar {currentTrack.pillar} • {currentTrack.durationLabel}
                </span>
              </div>

              {/* Disco / Ícone Rítmico com Animação Framer Motion */}
              <div className="flex items-center gap-4">
                <motion.div
                  animate={
                    isPlaying && !calmMode
                      ? { scale: [1, 1.07, 1], rotate: [0, 4, -4, 0] }
                      : undefined
                  }
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 shadow-lg border-4 ${
                    currentTrack.category === 'PAISAGEM_SONORA'
                      ? 'bg-sky-500 text-white border-sky-200'
                      : 'bg-amber-400 text-stone-950 border-white'
                  }`}
                >
                  {currentTrack.category === 'PAISAGEM_SONORA' ? (
                    <CloudRain className="w-10 h-10" />
                  ) : (
                    <Music className="w-10 h-10" />
                  )}
                </motion.div>

                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-black leading-snug">
                    {currentTrack.title}
                  </h3>
                  <p className="text-xs opacity-80 mt-0.5">
                    {currentTrack.artist}
                  </p>
                  {currentTrack.bnccCode && (
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-emerald-500/20 text-[11px] font-mono font-bold">
                      BNCC: {currentTrack.bnccCode}
                    </span>
                  )}
                </div>
              </div>

              {/* Barras de Equalizador Rítmico Infantil */}
              <div className="h-10 px-4 rounded-2xl bg-black/20 flex items-center justify-center gap-1.5">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={
                      isPlaying && !calmMode
                        ? {
                            height: [
                              '25%',
                              `${45 + ((bar * 17) % 50)}%`,
                              '30%',
                            ],
                          }
                        : { height: isPlaying ? '45%' : '20%' }
                    }
                    transition={{
                      duration: 0.55 + (bar % 3) * 0.15,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-2 rounded-full bg-amber-400"
                  />
                ))}
                <span className="ml-3 text-xs font-bold">
                  {isPlaying ? 'Tocando Agora...' : 'Pronto para Tocar'}
                </span>
              </div>
            </div>

            {/* Controles Principais de Reprodução */}
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevTrack}
                  className="w-11 h-11 rounded-2xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                  title="Faixa Anterior"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => handlePlayPauseTrack(currentTrack)}
                  className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-5 h-5" />
                      Pausar Música
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Tocar Agora
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNextTrack}
                  className="w-11 h-11 rounded-2xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                  title="Próxima Faixa"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSingAlongActive((prev) => !prev)}
                className={`w-full py-2.5 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 border transition-colors ${
                  singAlongActive
                    ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                    : 'bg-white/10 text-white border-white/20'
                }`}
              >
                <Mic className="w-4 h-4" />
                Modo Cantar Junto (Karaokê Visual):{' '}
                {singAlongActive ? 'ATIVADO' : 'DESATIVADO'}
              </button>
            </div>
          </div>

          {/* Coluna Direita (7 cols): Modo "Cantar Junto" com Letra Ilustrada por Ícones */}
          <div className="lg:col-span-7 rounded-3xl bg-white text-stone-900 p-6 border-4 border-amber-300 shadow-inner flex flex-col justify-between space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800 block">
                  Karaokê Visual Infantil · Toque em qualquer verso para cantar!
                </span>
                <h4 className="font-serif text-lg sm:text-xl font-black text-stone-900">
                  Letra Ilustrada: {currentTrack.title}
                </h4>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-black">
                Verso {activeLyricIndex + 1} de {currentTrack.lyrics.length}
              </span>
            </div>

            <div className="space-y-3">
              {currentTrack.lyrics.map((line, index) => {
                const isCurrentLine = index === activeLyricIndex;
                return (
                  <motion.button
                    key={line.id}
                    type="button"
                    whileHover={calmMode ? undefined : { x: 4 }}
                    onClick={() => {
                      setActiveLyricIndex(index);
                      speak(line.text);
                    }}
                    className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-4 ${
                      isCurrentLine
                        ? 'bg-amber-100/90 border-amber-400 shadow-sm scale-[1.01]'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200'
                    }`}
                  >
                    <motion.div
                      animate={
                        isCurrentLine && isPlaying && !calmMode
                          ? { scale: [1, 1.15, 1] }
                          : undefined
                      }
                      transition={{ duration: 0.9, repeat: Infinity }}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        isCurrentLine
                          ? 'bg-emerald-800 text-amber-300 shadow-sm'
                          : 'bg-white text-emerald-800 border border-stone-200'
                      }`}
                    >
                      {renderLyricIcon(line.icon, 'w-6 h-6')}
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`font-serif text-base sm:text-lg leading-snug ${
                          isCurrentLine
                            ? 'font-black text-stone-950'
                            : 'font-bold text-stone-700'
                        }`}
                      >
                        {line.text}
                      </p>
                      <p className="text-xs font-semibold text-emerald-800 mt-1">
                        Gesto sugerido: {line.actionHint}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <Volume2
                        className={`w-5 h-5 ${
                          isCurrentLine ? 'text-emerald-800' : 'text-stone-400'
                        }`}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span>
                <strong>Objetivo Pedagógico:</strong>{' '}
                {currentTrack.educationalObjective}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lista Completa de Faixas da Rádio Vivilândia (Gratuitas vs. Mensal/Anual) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTracks.map((track) => {
          const unlocked = isTrackUnlocked(track);
          const isCurrent = currentTrack.id === track.id;
          const badge = getAccessTierBadge(track.accessTier);

          return (
            <div
              key={track.id}
              onClick={() => handlePlayPauseTrack(track)}
              className={`cursor-pointer rounded-3xl p-5 border-3 transition-all flex flex-col justify-between gap-4 ${
                isCurrent
                  ? 'bg-amber-50 border-emerald-700 shadow-md'
                  : unlocked
                  ? 'bg-white border-stone-200 hover:border-amber-400'
                  : 'bg-stone-100/90 border-stone-300 opacity-95'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                  <span className="text-xs font-mono text-stone-500">
                    {track.durationLabel}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      unlocked
                        ? track.category === 'PAISAGEM_SONORA'
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-amber-100 text-amber-900'
                        : 'bg-stone-300 text-stone-700'
                    }`}
                  >
                    {!unlocked ? (
                      <Lock className="w-6 h-6" />
                    ) : track.category === 'PAISAGEM_SONORA' ? (
                      <CloudRain className="w-6 h-6" />
                    ) : (
                      <Music className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-black text-stone-900 leading-snug">
                      {track.title}
                    </h4>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {track.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800">
                  {track.category === 'PAISAGEM_SONORA'
                    ? 'Paisagem Sonora'
                    : `${track.lyrics.length} versos ilustrados`}
                </span>
                <span
                  className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 ${
                    unlocked
                      ? isCurrent && isPlaying
                        ? 'bg-emerald-800 text-white'
                        : 'bg-amber-400 text-stone-950'
                      : 'bg-stone-800 text-white'
                  }`}
                >
                  {unlocked ? (
                    isCurrent && isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Tocando
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Ouvir & Cantar
                      </>
                    )
                  ) : (
                    <>
                      <Crown className="w-3.5 h-3.5 text-amber-300" />
                      Liberar no Plano
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
