'use client';

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Sprout,
  Droplets,
  Sun,
  Award,
  Utensils,
  Lock,
  Play,
  RotateCcw,
} from 'lucide-react';
import { EducationalItem } from '@/types/vivilandia';
import { useVivilandia } from '@/context/vivilandia-context';

interface ChildBookReaderProps {
  onRequestParentUnlock: () => void;
}

export function ChildBookReader({
  onRequestParentUnlock,
}: ChildBookReaderProps) {
  const { catalog, family, activeChild, rewardGoldenSeeds } = useVivilandia();

  const books = catalog.filter((item) => item.format === 'INTERACTIVE_BOOK');
  const [selectedBookId, setSelectedBookId] = useState<string>(
    books[0]?.id || 'livro-sementinha-girassol'
  );
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [bookFinished, setBookFinished] = useState(false);

  const selectedBook =
    books.find((b) => b.id === selectedBookId) || books[0];

  useEffect(() => {
    setPageIndex(0);
    setSelectedAnswer(null);
    setBookFinished(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [selectedBookId]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playChime = (success: boolean) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = success ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(success ? 587.33 : 240, ctx.currentTime);
      if (success) {
        osc.frequency.exponentialRampToValueAtTime(
          880,
          ctx.currentTime + 0.18
        );
      }
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // Ignore audio errors
    }
  };

  const speakPage = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.94;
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

  if (!selectedBook) return null;

  const isBookUnlocked =
    selectedBook.accessType === 'FREE' ||
    selectedBook.accessTier === 'gratuito' ||
    family.subscriptionTier === 'premium' ||
    family.purchasedItemIds.includes(selectedBook.id);

  const pages = selectedBook.bookPages || [];
  const currentPage = pages[pageIndex];

  return (
    <div className="space-y-6">
      {/* Bookshelf Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl md:text-3xl font-bold text-stone-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Estante de Livros Interativos Narrados
          </h2>
          <p className="text-sm text-stone-700 font-medium">
            Escolha uma história da Dra. Vivi Pretz para ouvir, virar as páginas e responder aos desafios!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {books.map((book) => {
            const unlocked =
              book.accessType === 'FREE' ||
              book.accessTier === 'gratuito' ||
              family.subscriptionTier === 'premium' ||
              family.purchasedItemIds.includes(book.id);
            const active = book.id === selectedBook.id;

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setSelectedBookId(book.id)}
                className={`px-4 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-emerald-700 text-white border-2 border-emerald-900 scale-105'
                    : 'bg-white border-2 border-emerald-300 text-stone-900 hover:bg-emerald-50'
                }`}
              >
                {unlocked ? (
                  <BookOpen className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-600" />
                )}
                <span>{book.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Book Reader Stage */}
      {!isBookUnlocked ? (
        <div className="rounded-3xl bg-white border-4 border-amber-400 p-8 md:p-12 text-center space-y-5">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-400 flex items-center justify-center mx-auto">
            <Lock className="w-10 h-10 text-amber-800" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <p className="text-xs font-extrabold text-amber-900">
              Livro Pago / Exclusivo Família Semeadora
            </p>
            <h3 className="text-2xl font-extrabold text-stone-900">
              {selectedBook.title}
            </h3>
            <p className="text-sm text-stone-600 font-medium">
              {selectedBook.description}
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
      ) : bookFinished ? (
        <div className="rounded-3xl bg-white border-4 border-emerald-600 p-8 md:p-12 text-center space-y-5">
          <div className="w-24 h-24 rounded-3xl bg-amber-100 border-4 border-amber-400 flex items-center justify-center mx-auto">
            <Award className="w-12 h-12 text-amber-700" />
          </div>
          <h3
            className="text-3xl font-bold text-stone-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Parabéns, {activeChild.name}! História Concluída!
          </h3>
          <p className="text-base text-stone-700 max-w-md mx-auto font-medium">
            Você leu todas as páginas de <strong>{selectedBook.title}</strong> e
            ganhou <strong>+25 Sementes Douradas</strong> para sua coleção!
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setPageIndex(0);
                setSelectedAnswer(null);
                setBookFinished(false);
              }}
              className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Ler Novamente
            </button>
          </div>
        </div>
      ) : currentPage ? (
        <div className="rounded-3xl bg-white border-4 border-emerald-700 overflow-hidden shadow-sm">
          {/* Reader Top Status Bar */}
          <div className="px-6 py-4 bg-emerald-700 text-white flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-amber-300" />
              <div>
                <h3 className="text-base md:text-lg font-extrabold">
                  {selectedBook.title}
                </h3>
                <p className="text-xs text-emerald-100">
                  Pilar {selectedBook.pillar} · {selectedBook.scientificTopic}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {pages.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setSelectedAnswer(null);
                    setPageIndex(idx);
                  }}
                  className={`w-9 h-9 rounded-xl font-mono text-xs font-extrabold transition-colors ${
                    pageIndex === idx
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-emerald-800 text-emerald-100 hover:bg-emerald-600'
                  }`}
                >
                  {p.pageNumber}
                </button>
              ))}
            </div>
          </div>

          {/* Two-Column Story Page Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 items-stretch">
            {/* Left Illustration & Voice Button (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-amber-50 via-emerald-50 to-sky-100 border-2 border-emerald-300 p-6 flex flex-col justify-between min-h-[320px]">
              <div className="flex items-center justify-between text-xs font-extrabold text-emerald-900">
                <span>
                  Página {currentPage.pageNumber} de {pages.length}
                </span>
                <span>{selectedBook.ageRange}</span>
              </div>

              <div className="my-6 flex flex-col items-center text-center space-y-3">
                <div className="w-28 h-28 rounded-3xl bg-white border-4 border-amber-400 shadow-xs flex items-center justify-center">
                  {currentPage.visualTheme === 'soil' && (
                    <Sprout className="w-14 h-14 text-amber-800" />
                  )}
                  {currentPage.visualTheme === 'sprout' && (
                    <Droplets className="w-14 h-14 text-sky-600" />
                  )}
                  {currentPage.visualTheme === 'sun' && (
                    <Sun className="w-14 h-14 text-amber-500" />
                  )}
                  {currentPage.visualTheme === 'harvest' && (
                    <Award className="w-14 h-14 text-emerald-600" />
                  )}
                  {currentPage.visualTheme === 'kitchen' && (
                    <Utensils className="w-14 h-14 text-orange-600" />
                  )}
                </div>

                <h4 className="text-xl font-extrabold text-stone-900">
                  {currentPage.title}
                </h4>

                <div className="p-3.5 rounded-2xl bg-white/90 border border-emerald-200 text-xs text-stone-700 font-medium">
                  <strong className="text-emerald-900">
                    Segredo da Dra. Vivi:
                  </strong>{' '}
                  {currentPage.scientificFact}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  isSpeaking
                    ? stopSpeaking()
                    : speakPage(
                        `${currentPage.title}. ${currentPage.storyText}. Segredo da Doutora Vivi: ${currentPage.scientificFact}`
                      )
                }
                className="w-full py-4 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 whitespace-nowrap shrink-0"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-5 h-5" />
                    Parar Voz da História
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    Ouvir Página Falada
                  </>
                )}
              </button>
            </div>

            {/* Right Story Text & Interactive Quiz (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <p className="text-xl md:text-2xl leading-relaxed text-stone-900 font-bold">
                  “{currentPage.storyText}”
                </p>

                {/* Interactive Discovery Question */}
                <div className="p-5 rounded-3xl bg-emerald-50/90 border-2 border-emerald-200 space-y-3">
                  <p className="text-sm font-extrabold text-emerald-950">
                    Desafio da Página: {currentPage.interactionQuestion}
                  </p>
                  <div className="space-y-2.5">
                    {currentPage.interactionOptions.map((option, idx) => {
                      const isChosen = selectedAnswer === idx;
                      const isCorrect = idx === currentPage.correctOptionIndex;

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedAnswer(idx);
                            if (idx === currentPage.correctOptionIndex) {
                              playChime(true);
                              rewardGoldenSeeds(
                                10,
                                selectedBook.pillar,
                                selectedBook.id
                              );
                            } else {
                              playChime(false);
                            }
                          }}
                          className={`w-full text-left px-5 py-3.5 rounded-2xl text-sm font-extrabold transition-all flex items-center justify-between gap-3 ${
                            isChosen
                              ? isCorrect
                                ? 'bg-emerald-700 text-white border-2 border-emerald-900'
                                : 'bg-amber-700 text-white border-2 border-amber-900'
                              : 'bg-white hover:bg-amber-50 text-stone-900 border-2 border-emerald-200'
                          }`}
                        >
                          <span>{option}</span>
                          {isChosen && isCorrect && (
                            <span className="flex items-center gap-1 text-xs font-extrabold shrink-0">
                              <CheckCircle2 className="w-4 h-4" /> +10 Sementes!
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Page Turn Controls */}
              <div className="pt-4 border-t-2 border-stone-100 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={pageIndex === 0}
                  onClick={() => {
                    stopSpeaking();
                    setSelectedAnswer(null);
                    setPageIndex((p) => Math.max(0, p - 1));
                  }}
                  className="px-5 py-3.5 rounded-2xl border-2 border-stone-300 text-stone-700 font-extrabold text-sm disabled:opacity-40 hover:bg-stone-100 flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Página Anterior
                </button>

                {pageIndex < pages.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setSelectedAnswer(null);
                      setPageIndex((p) => p + 1);
                    }}
                    className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center gap-2 transition-transform active:scale-95 whitespace-nowrap shrink-0"
                  >
                    Virar Página
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      playChime(true);
                      rewardGoldenSeeds(
                        25,
                        selectedBook.pillar,
                        selectedBook.id
                      );
                      setBookFinished(true);
                    }}
                    className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm flex items-center gap-2 transition-transform active:scale-95 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-5 h-5" />
                    Concluir Livro (+25 Sementes)
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
