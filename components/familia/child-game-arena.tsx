'use client';

import React, { useState, useEffect } from 'react';
import {
  Gamepad2,
  Play,
  RotateCcw,
  Award,
  CheckCircle2,
  AlertCircle,
  Lock,
  Sparkles,
  Volume2,
  ChevronRight,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY' | 'GAME_OVER';

interface ChildGameArenaProps {
  onRequestParentUnlock: () => void;
}

export function ChildGameArena({ onRequestParentUnlock }: ChildGameArenaProps) {
  const { catalog, family, activeChild, rewardGoldenSeeds } = useVivilandia();

  const games = catalog.filter((item) => item.format === 'INTERACTIVE_GAME');
  const [selectedGameId, setSelectedGameId] = useState<string>(
    games[0]?.id || 'jogo-compostagem-viva'
  );
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [missionIndex, setMissionIndex] = useState(0);
  const [foundItemIds, setFoundItemIds] = useState<string[]>([]);
  const [sessionScore, setSessionScore] = useState(0);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);

  const selectedGame =
    games.find((g) => g.id === selectedGameId) || games[0];

  useEffect(() => {
    setGameState('TITLE_MENU');
    setMissionIndex(0);
    setFoundItemIds([]);
    setSessionScore(0);
    setFeedbackBanner(null);
  }, [selectedGameId]);

  const playGameSound = (type: 'hit' | 'miss' | 'victory') => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (type === 'hit') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          783.99,
          ctx.currentTime + 0.16
        );
        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else if (type === 'miss') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(160, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      }
    } catch {
      // Ignore audio errors
    }
  };

  const speakGamePrompt = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.95;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  if (!selectedGame) return null;

  const isGameUnlocked =
    selectedGame.accessType === 'FREE' ||
    selectedGame.accessTier === 'gratuito' ||
    family.subscriptionTier === 'premium' ||
    family.purchasedItemIds.includes(selectedGame.id);

  const challenges = selectedGame.gameChallenges || [];
  const currentChallenge = challenges[missionIndex];

  const handleStartGame = () => {
    setMissionIndex(0);
    setFoundItemIds([]);
    setSessionScore(0);
    setFeedbackBanner(null);
    setGameState('PLAYING');
    if (challenges[0]) {
      speakGamePrompt(challenges[0].prompt);
    }
  };

  const handleSelectItemCard = (item: {
    id: string;
    label: string;
    category: string;
    explanation: string;
  }) => {
    if (!currentChallenge) return;
    const isTarget = item.category === currentChallenge.targetCategory;

    if (isTarget) {
      playGameSound('hit');
      if (!foundItemIds.includes(item.id)) {
        const nextFound = [...foundItemIds, item.id];
        setFoundItemIds(nextFound);
        setSessionScore((s) => s + 20);
        rewardGoldenSeeds(10, selectedGame.pillar, selectedGame.id);

        const allTargets = currentChallenge.items.filter(
          (i) => i.category === currentChallenge.targetCategory
        );
        if (allTargets.every((t) => nextFound.includes(t.id))) {
          setFeedbackBanner({
            correct: true,
            message: `${item.explanation} — Missão concluída!`,
          });
          setGameState('ROUND_SUMMARY');
          return;
        }
      }
      setFeedbackBanner({
        correct: true,
        message: item.explanation,
      });
    } else {
      playGameSound('miss');
      setFeedbackBanner({
        correct: false,
        message: item.explanation,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Game Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl md:text-3xl font-bold text-stone-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Arena de Jogos Educativos da Vivilândia
          </h2>
          <p className="text-sm text-stone-700 font-medium">
            Escolha um desafio científico para brincar, separar ingredientes e ganhar Sementes Douradas!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {games.map((gm) => {
            const unlocked =
              gm.accessType === 'FREE' ||
              gm.accessTier === 'gratuito' ||
              family.subscriptionTier === 'premium' ||
              family.purchasedItemIds.includes(gm.id);
            const active = gm.id === selectedGame.id;

            return (
              <button
                key={gm.id}
                type="button"
                onClick={() => setSelectedGameId(gm.id)}
                className={`px-4 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-emerald-700 text-white border-2 border-emerald-900 scale-105'
                    : 'bg-white border-2 border-emerald-300 text-stone-900 hover:bg-emerald-50'
                }`}
              >
                {unlocked ? (
                  <Gamepad2 className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-600" />
                )}
                <span>{gm.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Game Arena Surface */}
      {!isGameUnlocked ? (
        <div className="rounded-3xl bg-white border-4 border-amber-400 p-8 md:p-12 text-center space-y-5">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-400 flex items-center justify-center mx-auto">
            <Lock className="w-10 h-10 text-amber-800" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <p className="text-xs font-extrabold text-amber-900">
              Jogo Pago / Exclusivo Família Semeadora
            </p>
            <h3 className="text-2xl font-extrabold text-stone-900">
              {selectedGame.title}
            </h3>
            <p className="text-sm text-stone-600 font-medium">
              {selectedGame.description}
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={onRequestParentUnlock}
              className="px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm inline-flex items-center gap-2 transition-transform active:scale-95 whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4" />
              Pedir para os Pais Desbloquearem
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#0F5132] text-white border-4 border-amber-400 overflow-hidden shadow-md">
          {/* Unobtrusive Top HUD */}
          <div className="px-6 py-4 bg-emerald-950/80 border-b border-emerald-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Gamepad2 className="w-6 h-6 text-amber-400" />
              <div>
                <h3 className="text-base md:text-lg font-extrabold text-amber-200">
                  {selectedGame.title}
                </h3>
                <p className="text-xs text-emerald-200">
                  Pilar {selectedGame.pillar} · {selectedGame.scientificTopic}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono tabular-nums font-extrabold">
              <span className="px-3 py-1.5 rounded-xl bg-emerald-900 border border-emerald-700 text-emerald-100">
                Missão: {missionIndex + 1}/{Math.max(1, challenges.length)}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-amber-400 text-stone-950">
                Pontos: {sessionScore}
              </span>
            </div>
          </div>

          {/* State 1: TITLE_MENU */}
          {gameState === 'TITLE_MENU' && (
            <div className="p-8 md:p-12 text-center space-y-6">
              <div className="w-24 h-24 rounded-3xl bg-amber-400 text-stone-950 flex items-center justify-center mx-auto shadow-md">
                <Gamepad2 className="w-12 h-12" />
              </div>
              <div className="space-y-2 max-w-xl mx-auto">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Pronto para Jogar, {activeChild.name}?
                </p>
                <h4
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selectedGame.title}
                </h4>
                <p className="text-sm md:text-base text-emerald-100 leading-relaxed">
                  {selectedGame.description}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleStartGame}
                  className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-base inline-flex items-center gap-2.5 shadow-md transition-transform active:scale-95 whitespace-nowrap shrink-0"
                >
                  <Play className="w-5 h-5" />
                  Começar Partida Agora
                </button>
              </div>
            </div>
          )}

          {/* State 2 & 3: PLAYING / ROUND_SUMMARY */}
          {(gameState === 'PLAYING' || gameState === 'ROUND_SUMMARY') &&
            currentChallenge && (
              <div className="p-6 md:p-8 space-y-6">
                {/* Mission Prompt Box */}
                <div className="p-5 rounded-2xl bg-white text-stone-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-emerald-800">
                      Missão Científica {missionIndex + 1} de {challenges.length}
                    </p>
                    <h4 className="text-lg md:text-xl font-extrabold text-stone-900">
                      {currentChallenge.prompt}
                    </h4>
                    <p className="text-xs text-stone-600 font-medium">
                      Dica da Dra. Vivi: {currentChallenge.hint}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      speakGamePrompt(
                        `${currentChallenge.prompt}. Dica da Doutora Vivi: ${currentChallenge.hint}`
                      )
                    }
                    className="px-4 py-3 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 font-extrabold text-xs flex items-center gap-2 shrink-0 whitespace-nowrap"
                  >
                    <Volume2 className="w-4 h-4" />
                    Ouvir Missão
                  </button>
                </div>

                {/* Large Touch-Friendly Playing Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentChallenge.items.map((choice) => {
                    const isPicked = foundItemIds.includes(choice.id);
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => handleSelectItemCard(choice)}
                        className={`min-h-[88px] p-5 rounded-2xl border-4 text-left transition-all flex items-center justify-between gap-4 ${
                          isPicked
                            ? 'bg-amber-300 text-stone-950 border-amber-500 scale-[1.01]'
                            : 'bg-white hover:bg-emerald-50 text-stone-900 border-emerald-200'
                        }`}
                      >
                        <div>
                          <p className="text-lg font-extrabold">
                            {choice.label}
                          </p>
                          <p className="text-xs font-semibold text-stone-600 mt-1">
                            {isPicked
                              ? choice.explanation
                              : 'Toque para escolher este item'}
                          </p>
                        </div>
                        {isPicked && (
                          <CheckCircle2 className="w-7 h-7 text-emerald-800 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Immediate Visual + Text Feedback */}
                {feedbackBanner && (
                  <div
                    className={`p-4 rounded-2xl border-2 flex items-center gap-3 text-sm font-extrabold ${
                      feedbackBanner.correct
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                        : 'bg-amber-100 border-amber-400 text-amber-950'
                    }`}
                  >
                    {feedbackBanner.correct ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-800 shrink-0" />
                    )}
                    <span>{feedbackBanner.message}</span>
                  </div>
                )}

                {/* Round Summary Progression Bar */}
                {gameState === 'ROUND_SUMMARY' && (
                  <div className="pt-4 border-t border-emerald-800 flex items-center justify-between gap-4">
                    <span className="text-sm font-extrabold text-amber-300">
                      Muito bem! Você encontrou todos os itens corretos desta rodada!
                    </span>

                    {missionIndex < challenges.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx = missionIndex + 1;
                          setMissionIndex(nextIdx);
                          setFoundItemIds([]);
                          setFeedbackBanner(null);
                          setGameState('PLAYING');
                          if (challenges[nextIdx]) {
                            speakGamePrompt(challenges[nextIdx].prompt);
                          }
                        }}
                        className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
                      >
                        Próxima Fase
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          playGameSound('victory');
                          rewardGoldenSeeds(
                            30,
                            selectedGame.pillar,
                            selectedGame.id
                          );
                          setGameState('GAME_OVER');
                        }}
                        className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-5 h-5" />
                        Receber Troféu (+30 Sementes)
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

          {/* State 4: GAME_OVER / VICTORY */}
          {gameState === 'GAME_OVER' && (
            <div className="p-8 md:p-12 text-center space-y-6">
              <div className="w-24 h-24 rounded-3xl bg-amber-400 text-stone-950 flex items-center justify-center mx-auto shadow-md">
                <Award className="w-12 h-12" />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Troféu da Natureza Conquistado!
                </p>
                <h4
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Vitória de {activeChild.name}!
                </h4>
                <p className="text-sm text-emerald-100">
                  Pontuação final:{' '}
                  <strong className="font-mono">{sessionScore} pontos</strong> ·
                  Você ganhou <strong>+30 Sementes Douradas</strong>!
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleStartGame}
                  className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  Jogar Novamente
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
