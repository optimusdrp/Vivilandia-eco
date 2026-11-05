'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sprout,
  Droplets,
  Sun,
  Sparkles,
  Award,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useGamification } from '@/context/GamificationContext';

const VIVI_CURIOSITIES = [
  {
    stage: 1,
    fact: 'As sementes são como pacotinhos mágicos da natureza! Elas ficam dormindo até sentirem a umidade da água e o calorzinho do solo.',
  },
  {
    stage: 2,
    fact: 'Olha o primeiro brotinho! Ele usa a luz do sol para fazer fotossíntese — é como se as folhas fossem pequenos painéis solares verdes!',
  },
  {
    stage: 3,
    fact: 'Sabia que uma única sementinha de tomate pode gerar mais de 100 tomatinhos doces e nutritivos? Na Vivilândia, cada plantio é um aprendizado real em família!',
  },
];

export function GamifiedHeroPreview() {
  const { savePendingWelcomeReward, pendingWelcomeReward } = useGamification();

  const [growthStage, setGrowthStage] = useState<number>(0); // 0: Semente, 1: Brotinho, 2: Folhinhas, 3: Flor Dourada
  const [isWatering, setIsWatering] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [rewardClaimedLocally, setRewardClaimedLocally] =
    useState<boolean>(false);

  useEffect(() => {
    if (pendingWelcomeReward && pendingWelcomeReward.seeds > 0) {
      setGrowthStage(3);
      setRewardClaimedLocally(true);
    }
  }, [pendingWelcomeReward]);

  const speakText = (text: string) => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.93;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(
      (v) =>
        v.lang.toLowerCase().includes('pt-br') ||
        v.lang.toLowerCase().includes('pt')
    );
    if (ptVoice) utterance.voice = ptVoice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleWaterPlant = () => {
    if (isWatering) return;
    setIsWatering(true);

    // Audio chime synthesis
    if (typeof window !== 'undefined') {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440 + growthStage * 120, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);
          g.gain.setValueAtTime(0.12, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.4);
        }
      } catch {
        // Ignore
      }
    }

    setTimeout(() => {
      setIsWatering(false);
      setGrowthStage((prev) => {
        const next = Math.min(3, prev + 1);
        const curiosity = VIVI_CURIOSITIES.find((c) => c.stage === next);
        if (curiosity) {
          speakText(curiosity.fact);
        }

        if (next === 3) {
          savePendingWelcomeReward({
            plantedAt: new Date().toISOString(),
            claimed: false,
            seeds: 50,
            waterDrops: 20,
            badgeId: 'badge-semente-curiosa',
            plantName: 'Girassol Dourado da Vivilândia',
            curiosityFact:
              'Sabia que uma única sementinha de tomate pode dar mais de 100 tomatinhos doces? Na Vivilândia, cada semente plantada vira um aprendizado real!',
          });
          setRewardClaimedLocally(true);
        }
        return next;
      });
    }, 700);
  };

  const handleReset = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setGrowthStage(0);
    setIsSpeaking(false);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-emerald-900 via-stone-900 to-amber-950 border-4 border-amber-400/60 p-6 sm:p-8 text-white shadow-2xl">
      {/* Decorative background glow and stars */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left side: Headline, Curiosity & Story */}
        <div className="flex-1 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Experimente Antes de Cadastrar
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-black text-amber-100 leading-tight">
            Plante sua Primeira Sementinha Virtual
          </h3>

          <p className="text-sm text-stone-200 max-w-xl leading-relaxed">
            Dê um toque no regador mágico para despertar a vida no solo da
            Vivilândia. Ouça uma curiosidade da{' '}
            <strong className="text-amber-300">Prof.ª Dra. Vivi Pretz</strong> e
            garanta{' '}
            <strong className="text-amber-300">
              50 Sementes Douradas + Medalha Oficial
            </strong>{' '}
            para resgatar na sua conta!
          </p>

          {/* Curiosity Narration Card */}
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" />
                Voz da Prof.ª Vivi Pretz:
              </span>
              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) {
                    window.speechSynthesis?.cancel();
                    setIsSpeaking(false);
                  } else {
                    const currentFact =
                      VIVI_CURIOSITIES.find((c) => c.stage === growthStage)
                        ?.fact ||
                      'Toque no regador abaixo para plantar sua sementinha!';
                    speakText(currentFact);
                  }
                }}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 flex items-center gap-1.5 transition-colors"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-rose-300" />
                    Pausar Voz
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                    Ouvir Narradora
                  </>
                )}
              </button>
            </div>
            <p className="text-xs sm:text-sm text-amber-50 italic leading-relaxed">
              &ldquo;
              {growthStage === 0
                ? 'Toque no botão Regar com Carinho para umedecer a terra e ver o mistério da germinação começar!'
                : VIVI_CURIOSITIES.find((c) => c.stage === growthStage)?.fact}
              &rdquo;
            </p>
          </div>

          {/* Bonus reward alert after bloom */}
          {growthStage === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-2xl bg-amber-400/20 border border-amber-400/50 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0 shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-left text-xs">
                <p className="font-black text-amber-200">
                  🎉 Parabéns! Medalha &ldquo;Semente Curiosa&rdquo; Desbloqueada!
                </p>
                <p className="text-stone-300">
                  +50 Sementes Douradas e +20 Gotinhas guardadas no seu
                  navegador para sua primeira aventura.
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right side: Interactive Soil Pot & Sprout Animation */}
        <div className="flex flex-col items-center justify-center space-y-4 shrink-0 w-full sm:w-80">
          <div className="relative w-64 h-64 rounded-3xl bg-gradient-to-b from-sky-900/40 via-emerald-950/60 to-stone-900 border-2 border-white/20 flex flex-col items-center justify-end p-6 shadow-inner">
            {/* Water drops particle animation */}
            <AnimatePresence>
              {isWatering && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 30 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute top-8 flex gap-3 text-sky-400"
                >
                  <Droplets className="w-6 h-6 animate-bounce" />
                  <Droplets className="w-5 h-5 animate-bounce delay-100" />
                  <Droplets className="w-6 h-6 animate-bounce delay-200" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sun rays in background */}
            <div className="absolute top-4 right-4 text-amber-300/40">
              <Sun className="w-10 h-10 animate-spin-slow" />
            </div>

            {/* Plant Stage Visualization */}
            <div className="mb-4 flex flex-col items-center justify-center">
              {growthStage === 0 && (
                <motion.div
                  key="stage-0"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-12 h-12 rounded-full bg-amber-900 border-2 border-amber-600 flex items-center justify-center shadow-lg"
                >
                  <span className="text-xl">🌰</span>
                </motion.div>
              )}

              {growthStage === 1 && (
                <motion.div
                  key="stage-1"
                  initial={{ scale: 0, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="flex flex-col items-center"
                >
                  <Sprout className="w-16 h-16 text-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-300 mt-1">
                    Primeiro Brotinho!
                  </span>
                </motion.div>
              )}

              {growthStage === 2 && (
                <motion.div
                  key="stage-2"
                  initial={{ scale: 0.8, y: 10 }}
                  animate={{ scale: 1.1, y: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative">
                    <Sprout className="w-20 h-20 text-emerald-400" />
                    <Sparkles className="w-5 h-5 text-amber-300 absolute -top-1 -right-1 animate-spin" />
                  </div>
                  <span className="text-xs font-bold text-emerald-200 mt-1">
                    Folhinhas Solares!
                  </span>
                </motion.div>
              )}

              {growthStage === 3 && (
                <motion.div
                  key="stage-3"
                  initial={{ scale: 0.5, rotate: -20 }}
                  animate={{ scale: 1.25, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative">
                    <span className="text-6xl drop-shadow-lg filter">🌻</span>
                    <Sparkles className="w-6 h-6 text-amber-300 absolute -top-2 -right-2 animate-bounce" />
                    <Sparkles className="w-5 h-5 text-yellow-200 absolute bottom-0 -left-2 animate-pulse" />
                  </div>
                  <span className="text-xs font-black text-amber-300 uppercase tracking-wider mt-2">
                    Flor Dourada Viva!
                  </span>
                </motion.div>
              )}
            </div>

            {/* Earth / Pot base */}
            <div className="w-full h-12 bg-amber-950 rounded-2xl border-t-4 border-amber-800 flex items-center justify-center text-xs font-bold text-amber-200/80 shadow-md">
              🌱 Solo Rico da Vivilândia
            </div>
          </div>

          {/* Interactive controls */}
          <div className="w-full space-y-2">
            {growthStage < 3 ? (
              <button
                type="button"
                onClick={handleWaterPlant}
                disabled={isWatering}
                className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-stone-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transform active:scale-95 transition-all"
              >
                <Droplets className="w-5 h-5 text-sky-950 fill-sky-200" />
                {growthStage === 0
                  ? 'Regar com Carinho (1/3)'
                  : growthStage === 1
                  ? 'Dar Mais Água Fresca (2/3)'
                  : 'Fazer Desabrochar Flor (3/3)'}
              </button>
            ) : (
              <div className="space-y-2 w-full">
                <Link
                  href="/crianca"
                  className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg transform active:scale-95 transition-all text-center"
                >
                  <Sparkles className="w-5 h-5" />
                  Ir para Área da Criança (Levar 50 Sementes)
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full py-1.5 text-xs text-stone-400 hover:text-stone-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Plantar Outra Semente
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
