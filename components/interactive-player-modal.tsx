'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Sprout,
  Sun,
  Droplets,
  Utensils,
  Award,
  BookOpen,
  Gamepad2,
} from 'lucide-react';
import { CatalogItem } from '@/types/vivilandia';
import { useVivilandia } from '@/context/vivilandia-context';

interface InteractivePlayerModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  isChildMode?: boolean;
}

export function InteractivePlayerModal({
  item,
  onClose,
  isChildMode = false,
}: InteractivePlayerModalProps) {
  const { activeChild, rewardGoldenSeeds } = useVivilandia();
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Game state
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [lastFeedback, setLastFeedback] = useState<{
    correct: boolean;
    text: string;
  } | null>(null);
  const [completedCelebration, setCompletedCelebration] = useState(false);

  useEffect(() => {
    setPageIndex(0);
    setSelectedOption(null);
    setChallengeIndex(0);
    setPickedIds([]);
    setLastFeedback(null);
    setCompletedCelebration(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [item]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!item) return null;

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.95;
    utterance.pitch = 1.08;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const renderBookContent = () => {
    const pages = item.bookPages || [];
    const currentPage = pages[pageIndex];

    if (!currentPage) {
      return (
        <div className="p-8 text-center">
          <p className="text-stone-700 mb-4">{item.description}</p>
          <button
            onClick={() => {
              rewardGoldenSeeds(20, item.pillar, item.id);
              onClose();
            }}
            className="px-6 py-3 bg-emerald-700 text-white font-semibold rounded-2xl hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
          >
            Concluir Leitura (+20 Sementes Douradas)
          </button>
        </div>
      );
    }

    const isCorrect = selectedOption === currentPage.correctOptionIndex;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 items-stretch">
        {/* Left Visual Stage */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-amber-50 via-emerald-50 to-sky-50 border border-emerald-200/80 p-6 flex flex-col justify-between min-h-[280px]">
          <div className="flex items-center justify-between text-xs font-medium text-emerald-900">
            <span>
              Página {currentPage.pageNumber} de {pages.length}
            </span>
            <span>{item.pillar}</span>
          </div>

          <div className="my-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-3xl bg-white shadow-sm border border-emerald-200 flex items-center justify-center mb-4">
              {currentPage.visualTheme === 'soil' && (
                <Sprout className="w-12 h-12 text-amber-800" />
              )}
              {currentPage.visualTheme === 'sprout' && (
                <Droplets className="w-12 h-12 text-sky-600" />
              )}
              {currentPage.visualTheme === 'sun' && (
                <Sun className="w-12 h-12 text-amber-500" />
              )}
              {currentPage.visualTheme === 'harvest' && (
                <Award className="w-12 h-12 text-emerald-600" />
              )}
              {currentPage.visualTheme === 'kitchen' && (
                <Utensils className="w-12 h-12 text-orange-600" />
              )}
            </div>
            <h4 className="text-xl font-bold text-stone-900 mb-2">
              {currentPage.title}
            </h4>
            <p className="text-xs text-stone-600 max-w-xs">
              Nota Agronômica Dra. Vivi: {currentPage.scientificFact}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              isSpeaking
                ? stopSpeaking()
                : speakText(`${currentPage.title}. ${currentPage.storyText}`)
            }
            className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-5 h-5" />
                Parar Narração em Voz
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5" />
                Ouvir História Narrada
              </>
            )}
          </button>
        </div>

        {/* Right Story & Discovery Interaction */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-lg md:text-xl leading-relaxed text-stone-800 font-medium">
              “{currentPage.storyText}”
            </p>

            <div className="p-5 rounded-2xl bg-stone-100/80 border border-stone-200 space-y-3">
              <p className="text-sm font-bold text-stone-900">
                Pergunta de Descoberta: {currentPage.interactionQuestion}
              </p>
              <div className="space-y-2">
                {currentPage.interactionOptions.map((option, idx) => {
                  const chosen = selectedOption === idx;
                  const optionCorrect = idx === currentPage.correctOptionIndex;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSelectedOption(idx);
                        if (idx === currentPage.correctOptionIndex) {
                          rewardGoldenSeeds(10, item.pillar, item.id);
                        }
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                        chosen
                          ? optionCorrect
                            ? 'bg-emerald-700 text-white'
                            : 'bg-amber-800 text-white'
                          : 'bg-white hover:bg-emerald-50 text-stone-800 border border-stone-200'
                      }`}
                    >
                      <span>{option}</span>
                      {chosen && optionCorrect && (
                        <span className="flex items-center gap-1 text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4" /> +10 Sementes
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <p className="text-xs font-medium text-emerald-900 pt-1">
                  {isCorrect
                    ? 'Parabéns! Você descobriu o segredo da natureza e ganhou +10 Sementes Douradas!'
                    : 'Quase lá! Tente outra opção para ajudar a sementinha.'}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-stone-200">
            <button
              type="button"
              disabled={pageIndex === 0}
              onClick={() => {
                stopSpeaking();
                setSelectedOption(null);
                setPageIndex((p) => Math.max(0, p - 1));
              }}
              className="px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-stone-700 disabled:opacity-40 hover:bg-stone-100 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              Página Anterior
            </button>

            {pageIndex < pages.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSelectedOption(null);
                  setPageIndex((p) => p + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                Próxima Página
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  rewardGoldenSeeds(25, item.pillar, item.id);
                  setCompletedCelebration(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Concluir Livro (+25 Sementes)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderGameContent = () => {
    const challenges = item.gameChallenges || [];
    const currentChallenge = challenges[challengeIndex];

    if (!currentChallenge) {
      return (
        <div className="p-8 text-center space-y-4">
          <p className="text-stone-700">{item.description}</p>
          <button
            type="button"
            onClick={() => {
              rewardGoldenSeeds(25, item.pillar, item.id);
              onClose();
            }}
            className="px-6 py-3 rounded-2xl bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-800 whitespace-nowrap shrink-0"
          >
            Concluir Atividade (+25 Sementes)
          </button>
        </div>
      );
    }

    const targetItems = currentChallenge.items.filter(
      (i) => i.category === currentChallenge.targetCategory
    );
    const allTargetsFound = targetItems.every((t) => pickedIds.includes(t.id));

    return (
      <div className="p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Missão {challengeIndex + 1} de {challenges.length} · Pilar:{' '}
              {item.pillar}
            </p>
            <h4 className="text-lg font-bold text-stone-900 mt-0.5">
              {currentChallenge.prompt}
            </h4>
            <p className="text-xs text-stone-600 mt-1">
              Dica da Dra. Vivi: {currentChallenge.hint}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-xs font-mono tabular-nums font-bold text-emerald-900">
              Descobertos: {pickedIds.length} / {targetItems.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentChallenge.items.map((choice) => {
            const isPicked = pickedIds.includes(choice.id);
            const isTarget = choice.category === currentChallenge.targetCategory;
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => {
                  if (isTarget) {
                    if (!isPicked) {
                      setPickedIds((prev) => [...prev, choice.id]);
                      rewardGoldenSeeds(10, item.pillar, item.id);
                    }
                    setLastFeedback({
                      correct: true,
                      text: choice.explanation,
                    });
                  } else {
                    setLastFeedback({
                      correct: false,
                      text: choice.explanation,
                    });
                  }
                }}
                className={`p-5 rounded-2xl border text-left transition-all flex items-start justify-between gap-4 ${
                  isPicked
                    ? 'bg-emerald-700 text-white border-emerald-800'
                    : 'bg-white hover:bg-amber-50/70 text-stone-900 border-stone-200'
                }`}
              >
                <div>
                  <p className="text-base font-bold">{choice.label}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isPicked ? 'text-emerald-100' : 'text-stone-500'
                    }`}
                  >
                    {isPicked ? choice.explanation : 'Toque para investigar'}
                  </p>
                </div>
                {isPicked && <CheckCircle2 className="w-6 h-6 shrink-0" />}
              </button>
            );
          })}
        </div>

        {lastFeedback && (
          <div
            className={`p-4 rounded-xl border flex items-center gap-3 text-sm font-medium ${
              lastFeedback.correct
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            {lastFeedback.correct ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
            )}
            <span>{lastFeedback.text}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-stone-200">
          <span className="text-xs text-stone-500">
            Explorador(a) ativo(a): <strong>{activeChild.name}</strong> (
            {activeChild.goldenSeeds} Sementes Douradas)
          </span>

          {challengeIndex < challenges.length - 1 ? (
            <button
              type="button"
              disabled={!allTargetsFound}
              onClick={() => {
                setChallengeIndex((c) => c + 1);
                setPickedIds([]);
                setLastFeedback(null);
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              Próxima Missão
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allTargetsFound}
              onClick={() => {
                rewardGoldenSeeds(30, item.pillar, item.id);
                setCompletedCelebration(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              Finalizar Jogo (+30 Sementes)
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div
        className={`w-full max-w-4xl bg-white border border-stone-200 shadow-xl overflow-hidden ${
          isChildMode ? 'rounded-3xl border-4 border-amber-400' : 'rounded-2xl'
        }`}
      >
        {/* Top Modal Header */}
        <div
          className={`px-6 py-4 flex items-center justify-between border-b ${
            isChildMode
              ? 'bg-emerald-700 text-white border-emerald-600'
              : 'bg-stone-50 text-stone-900 border-stone-200'
          }`}
        >
          <div className="flex items-center gap-3">
            {item.category === 'livro_interativo' ? (
              <BookOpen className="w-5 h-5" />
            ) : (
              <Gamepad2 className="w-5 h-5" />
            )}
            <div>
              <h3 className="text-base md:text-lg font-bold leading-tight">
                {item.title}
              </h3>
              <p
                className={`text-xs ${
                  isChildMode ? 'text-emerald-100' : 'text-stone-500'
                }`}
              >
                {item.scientificTopic} · {item.ageRange}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className={`p-2 rounded-xl transition-colors ${
              isChildMode
                ? 'bg-emerald-800 hover:bg-emerald-900 text-white'
                : 'hover:bg-stone-200 text-stone-600'
            }`}
            aria-label="Fechar atividade"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {completedCelebration ? (
          <div className="p-10 text-center space-y-5">
            <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-400 flex items-center justify-center mx-auto">
              <Award className="w-10 h-10 text-amber-600" />
            </div>
            <h4 className="text-2xl font-bold text-stone-900">
              Missão Concluída na Vivilândia!
            </h4>
            <p className="text-stone-600 max-w-md mx-auto">
              {activeChild.name} completou <strong>{item.title}</strong> e
              aprendeu mais sobre <strong>{item.scientificTopic}</strong> com a
              Prof.ª Dra. Vivi Pretz!
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm whitespace-nowrap shrink-0"
              >
                Voltar para a Vivilândia
              </button>
            </div>
          </div>
        ) : item.category === 'livro_interativo' ? (
          renderBookContent()
        ) : (
          renderGameContent()
        )}
      </div>
    </div>
  );
}
