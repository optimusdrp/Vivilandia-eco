'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  VolumeX,
  Sprout,
  CloudRain,
  Sun,
  Award,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Bug,
  Flower2,
  Droplets,
  Utensils,
  Recycle,
  Gamepad2,
  BookOpen,
  BookmarkCheck,
} from 'lucide-react';
import {
  BookPageNode,
  ChoiceOption,
  HotspotIconName,
  InteractiveBook,
  InteractiveHotspot,
} from '@/types/interactive-engine';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import { useVivilandia } from '@/context/vivilandia-context';
import { useChildPersistence } from '@/hooks/useChildPersistence';
import { PlantHarvestCookGame } from './games/PlantHarvestCookGame';

interface InteractiveBookReaderProps {
  book: InteractiveBook;
  onFinishBook?: () => void;
  onOpenStickerAlbum?: () => void;
}

export function InteractiveBookReader({
  book,
  onFinishBook,
  onOpenStickerAlbum,
}: InteractiveBookReaderProps) {
  const { activeChild, rewardGoldenSeeds } = useVivilandia();
  const { speak, stop, playSound, isSpeaking, isMuted, toggleMute } =
    useVivilandiaAudio();
  const {
    getBookProgress,
    saveBookPageBookmark,
    recordHotspotDiscovery,
    recordBranchingChoiceDiscovery,
    recordEmbeddedMiniGameComplete,
    resetBookProgress,
    lastUnlockedSticker,
    clearStickerNotification,
  } = useChildPersistence(activeChild.id);

  const savedBookProgress = getBookProgress(book.id, book.initialNodeId);

  const [currentNodeId, setCurrentNodeId] = useState<string>(
    savedBookProgress.currentNodeId || book.initialNodeId
  );
  const [activeHotspotBubble, setActiveHotspotBubble] =
    useState<InteractiveHotspot | null>(null);
  const [choiceFeedback, setChoiceFeedback] = useState<{
    option: ChoiceOption;
  } | null>(null);
  const [showEmbeddedGame, setShowEmbeddedGame] = useState(false);

  // Restaura o marcador de página salvo para este livro e perfil de criança
  useEffect(() => {
    const progress = getBookProgress(book.id, book.initialNodeId);
    const validSavedNode = book.nodes.some(
      (n) => n.id === progress.currentNodeId
    )
      ? progress.currentNodeId
      : book.initialNodeId;
    setCurrentNodeId(validSavedNode);
    setActiveHotspotBubble(null);
    setChoiceFeedback(null);
    setShowEmbeddedGame(false);
    stop();
  }, [book.id, book.initialNodeId, activeChild.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const currentNode: BookPageNode =
    book.nodes.find((n) => n.id === currentNodeId) || book.nodes[0];

  const totalNodes = book.nodes.length;
  const progressPercentage = Math.min(
    100,
    Math.round((currentNode.pageNumber / totalNodes) * 100)
  );

  const visitedHotspotIds = savedBookProgress.visitedHotspotIds;
  const discoveredChoiceIds = savedBookProgress.discoveredChoiceIds;
  const discoveredEndingIds = savedBookProgress.discoveredEndingIds;
  const miniGameCompleted = savedBookProgress.miniGameCompleted;

  const allBookChoicesCount = book.nodes.reduce(
    (acc, n) => acc + (n.choices ? n.choices.length : 0),
    0
  );
  const allBookEndingsCount = book.nodes.filter((n) => n.isEndingNode).length;

  const renderHotspotIcon = (
    iconName: HotspotIconName,
    className = 'w-7 h-7'
  ) => {
    switch (iconName) {
      case 'worm':
      case 'bee':
        return <Bug className={className} />;
      case 'cloud_rain':
        return <CloudRain className={className} />;
      case 'sun':
        return <Sun className={className} />;
      case 'seed':
      case 'carrot':
        return <Sprout className={className} />;
      case 'watering_can':
        return <Droplets className={className} />;
      case 'tomato':
        return <Flower2 className={className} />;
      case 'compost':
        return <Recycle className={className} />;
      case 'chef_hat':
        return <Utensils className={className} />;
    }
  };

  const getSceneBackgroundClasses = (
    theme: BookPageNode['illustrationTheme']
  ) => {
    switch (theme) {
      case 'garden_morning':
        return 'bg-gradient-to-b from-sky-200 via-emerald-100 to-emerald-300 border-emerald-500';
      case 'underground_soil':
        return 'bg-gradient-to-b from-amber-200 via-amber-700/30 to-stone-800 border-amber-700 text-stone-900';
      case 'dry_patch':
        return 'bg-gradient-to-b from-amber-100 via-orange-100 to-amber-300 border-amber-500';
      case 'rain_sprout':
        return 'bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-200 border-sky-500';
      case 'sunny_harvest':
        return 'bg-gradient-to-b from-amber-200 via-emerald-100 to-emerald-300 border-amber-500';
      case 'vivi_kitchen':
        return 'bg-gradient-to-b from-orange-100 via-amber-50 to-emerald-100 border-orange-400';
    }
  };

  const handleTouchHotspot = (hotspot: InteractiveHotspot) => {
    playSound(hotspot.soundEffect);
    setActiveHotspotBubble(hotspot);
    speak(`${hotspot.label}! ${hotspot.spokenFact}`);

    const isFirstTime = !visitedHotspotIds.includes(hotspot.id);
    recordHotspotDiscovery(
      book.id,
      book.initialNodeId,
      hotspot.id,
      hotspot.label,
      hotspot.unlockStickerId
    );
    if (isFirstTime) {
      rewardGoldenSeeds(hotspot.rewardSeeds, book.pillar, book.id);
    }
  };

  const handleSelectChoice = (choice: ChoiceOption) => {
    setChoiceFeedback({ option: choice });
    const isFirstDiscovery = !discoveredChoiceIds.includes(choice.id);

    recordBranchingChoiceDiscovery(
      book.id,
      book.initialNodeId,
      choice.id,
      choice.label,
      choice.unlockStickerId
    );

    if (choice.isCorrectEcologicalChoice) {
      playSound('success');
      if (isFirstDiscovery) {
        rewardGoldenSeeds(choice.rewardSeeds || 15, book.pillar, book.id);
      }
    } else {
      playSound('error');
    }
    speak(`${choice.label}. ${choice.feedbackMessage}`);
  };

  const handleNavigateToTarget = (targetNodeId: string) => {
    stop();
    setActiveHotspotBubble(null);
    setChoiceFeedback(null);
    setShowEmbeddedGame(false);
    setCurrentNodeId(targetNodeId);

    const nextNode = book.nodes.find((n) => n.id === targetNodeId);
    if (nextNode) {
      saveBookPageBookmark(
        book.id,
        book.initialNodeId,
        nextNode.id,
        nextNode.pageNumber,
        Boolean(nextNode.isEndingNode),
        nextNode.unlockStickerId
      );
      if (activeChild.audioNarrationEnabled) {
        speak(`${nextNode.title}. ${nextNode.narrationText}`, nextNode.audioUrl);
      }
    }
  };

  return (
    <div className="rounded-3xl bg-white border-4 border-emerald-700 shadow-md overflow-hidden">
      {/* Top Reader HUD & Visual Growing Plant Progress Bar */}
      <div className="px-6 py-4 bg-emerald-800 text-white flex flex-wrap items-center justify-between gap-4 border-b-4 border-amber-400">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base md:text-lg font-extrabold leading-tight">
                {book.title}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-amber-300 text-[11px] font-black flex items-center gap-1 border border-emerald-600">
                <BookmarkCheck className="w-3.5 h-3.5" />
                Salvo na Pág. {currentNode.pageNumber}
              </span>
            </div>
            <p className="text-xs text-emerald-100 mt-0.5">
              {book.environmentalTheme} · Escolhas descobertas:{' '}
              <strong>
                {discoveredChoiceIds.length}/{allBookChoicesCount}
              </strong>{' '}
              · Finais:{' '}
              <strong>
                {discoveredEndingIds.length}/{allBookEndingsCount}
              </strong>
            </p>
          </div>
        </div>

        {/* Visual Plant Growth Progress Bar */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-950/70 px-4 py-2 rounded-2xl border border-emerald-600">
            <Sprout className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="w-28 sm:w-36 h-3 rounded-full bg-emerald-900 overflow-hidden">
              <motion.div
                className="h-full bg-amber-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <span className="text-xs font-mono font-extrabold text-amber-300">
              Pág. {currentNode.pageNumber}/{totalNodes}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            className="p-2.5 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 transition-colors"
            aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Notificação Animada de Nova Figurinha Colada no Álbum */}
      <AnimatePresence>
        {lastUnlockedSticker && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 px-6 py-3 border-b-2 border-amber-500 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-950 block">
                  Nova Figurinha Salva no Álbum ({lastUnlockedSticker.code})!
                </span>
                <p className="text-sm font-black text-stone-900">
                  {lastUnlockedSticker.title} (+{lastUnlockedSticker.bonusSeeds}{' '}
                  Sementes Bônus)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {onOpenStickerAlbum && (
                <button
                  type="button"
                  onClick={() => {
                    clearStickerNotification();
                    onOpenStickerAlbum();
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-black whitespace-nowrap shrink-0"
                >
                  Ver no Álbum
                </button>
              )}
              <button
                type="button"
                onClick={clearStickerNotification}
                className="px-3 py-1.5 rounded-xl bg-white/80 hover:bg-white text-stone-800 text-xs font-bold whitespace-nowrap shrink-0"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Embedded Mini-Game View when triggered */}
      {showEmbeddedGame ? (
        <div className="p-4 md:p-6 bg-emerald-50">
          <PlantHarvestCookGame
            isEmbeddedInBook={true}
            onClose={() => setShowEmbeddedGame(false)}
            onComplete={() => {
              recordEmbeddedMiniGameComplete(book.id, book.initialNodeId);
              setShowEmbeddedGame(false);
              if (currentNode.nextPageId) {
                handleNavigateToTarget(currentNode.nextPageId);
              }
            }}
          />
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNode.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 items-stretch"
          >
            {/* Left Column: Interactive Scene Canvas with Touch Hotspots (6 cols) */}
            <div
              className={`lg:col-span-6 rounded-3xl border-4 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden ${getSceneBackgroundClasses(
                currentNode.illustrationTheme
              )}`}
            >
              {/* Top Scene Badge */}
              <div className="flex items-center justify-between gap-2 z-10">
                <span className="px-3.5 py-1.5 rounded-2xl bg-white/95 text-stone-900 text-xs font-extrabold shadow-2xs">
                  Toque nos itens brilhantes da cena!
                </span>
                <span className="px-3 py-1.5 rounded-2xl bg-amber-300 text-stone-950 text-xs font-extrabold font-mono">
                  Segredos Salvos: {visitedHotspotIds.length}
                </span>
              </div>

              {/* Interactive Hotspots Layer */}
              <div className="relative my-6 min-h-[210px] w-full">
                {(currentNode.hotspots || []).map((hotspot) => {
                  const visited = visitedHotspotIds.includes(hotspot.id);
                  return (
                    <motion.button
                      key={hotspot.id}
                      type="button"
                      style={{
                        left: `${hotspot.position.x}%`,
                        top: `${hotspot.position.y}%`,
                      }}
                      animate={{
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      whileTap={{ scale: 0.9, rotate: -6 }}
                      onClick={() => handleTouchHotspot(hotspot)}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute px-4 py-3 rounded-3xl border-4 shadow-md flex items-center gap-2 transition-colors ${
                        visited
                          ? 'bg-emerald-700 text-white border-amber-300'
                          : 'bg-white hover:bg-amber-100 text-stone-950 border-amber-400'
                      }`}
                    >
                      {renderHotspotIcon(hotspot.iconName, 'w-6 h-6 shrink-0')}
                      <div className="text-left">
                        <p className="text-xs font-extrabold leading-none">
                          {hotspot.label}
                        </p>
                        <p className="text-[10px] font-bold opacity-80 mt-0.5">
                          {visited
                            ? '✓ Salvo no Álbum!'
                            : `+${hotspot.rewardSeeds} Sementes`}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Active Hotspot Spoken Fact Bubble */}
              {activeHotspotBubble ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="z-10 p-4 rounded-2xl bg-white/95 border-2 border-amber-400 text-stone-900 space-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-emerald-800">
                      Curiosidade: {activeHotspotBubble.label}
                    </span>
                    <span className="text-xs font-extrabold text-amber-700">
                      +{activeHotspotBubble.rewardSeeds} Sementes Douradas!
                    </span>
                  </div>
                  <p className="text-xs font-bold text-stone-700 leading-relaxed">
                    “{activeHotspotBubble.spokenFact}”
                  </p>
                </motion.div>
              ) : (
                <div className="z-10 p-3.5 rounded-2xl bg-white/90 border border-stone-200 text-xs font-bold text-stone-700">
                  Segredo da Dra. Vivi: {currentNode.scientificCuriosity}
                </div>
              )}
            </div>

            {/* Right Column: Narration Box, Branching Choices & Mini-Game Trigger (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                {/* Giant Animated "Ouvir História" Button */}
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    isSpeaking
                      ? stop()
                      : speak(
                          `${currentNode.title}. ${currentNode.narrationText}`,
                          currentNode.audioUrl
                        )
                  }
                  className={`w-full py-4 px-6 rounded-3xl border-4 font-extrabold text-base flex items-center justify-center gap-3 shadow-xs transition-colors whitespace-nowrap shrink-0 ${
                    isSpeaking
                      ? 'bg-amber-400 text-stone-950 border-amber-600'
                      : 'bg-sky-500 hover:bg-sky-600 text-white border-sky-700'
                  }`}
                >
                  <Volume2 className="w-6 h-6" />
                  {isSpeaking
                    ? 'Narrando História... (Toque para Pausar)'
                    : 'Ouvir História Desta Página'}
                </motion.button>

                {/* Highlighted Story Text Card */}
                <div
                  className={`p-6 rounded-3xl border-4 transition-colors space-y-2 ${
                    isSpeaking
                      ? 'bg-amber-50 border-amber-400'
                      : 'bg-stone-50 border-stone-200'
                  }`}
                >
                  <h4
                    className="text-xl md:text-2xl font-bold text-stone-900"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {currentNode.title}
                  </h4>
                  <p className="text-lg md:text-xl leading-relaxed text-stone-800 font-bold">
                    “{currentNode.narrationText}”
                  </p>
                </div>

                {/* Branching Choices System */}
                {currentNode.choices && currentNode.choices.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                      Escolha o Caminho da História (Suas Descobertas Ficam
                      Salvas):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {currentNode.choices.map((choice) => {
                        const isSelected =
                          choiceFeedback?.option.id === choice.id;
                        const alreadyDiscovered =
                          discoveredChoiceIds.includes(choice.id);

                        return (
                          <motion.button
                            key={choice.id}
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleSelectChoice(choice)}
                            className={`p-5 rounded-3xl border-4 text-left flex flex-col justify-between gap-3 transition-colors ${
                              isSelected
                                ? choice.isCorrectEcologicalChoice
                                  ? 'bg-emerald-700 text-white border-emerald-900'
                                  : 'bg-amber-100 text-amber-950 border-amber-500'
                                : 'bg-white hover:bg-emerald-50 text-stone-900 border-emerald-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                                {renderHotspotIcon(choice.iconName, 'w-6 h-6')}
                              </div>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                                  alreadyDiscovered
                                    ? isSelected
                                      ? 'bg-white/25 text-white'
                                      : 'bg-emerald-100 text-emerald-900'
                                    : 'opacity-80'
                                }`}
                              >
                                {alreadyDiscovered
                                  ? '✓ Já Descoberto'
                                  : 'Novo Caminho'}
                              </span>
                            </div>
                            <div>
                              <p className="text-base font-extrabold">
                                {choice.label}
                              </p>
                              <p className="text-xs font-semibold opacity-85 mt-0.5">
                                {choice.subtitle}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Choice Feedback & Branch Navigation */}
                    {choiceFeedback && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          choiceFeedback.option.isCorrectEcologicalChoice
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                            : 'bg-amber-100 border-amber-500 text-amber-950'
                        }`}
                      >
                        <p className="text-xs font-extrabold">
                          {choiceFeedback.option.feedbackMessage}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            handleNavigateToTarget(
                              choiceFeedback.option.targetPageId
                            )
                          }
                          className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          Seguir por este Caminho
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                )}

                {/* Embedded Mini-Game Callout inside the Book */}
                {currentNode.embeddedMiniGameId && (
                  <div className="p-5 rounded-3xl bg-amber-100 border-4 border-amber-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-amber-900 uppercase">
                        Missão Prática Dentro da História!
                      </p>
                      <h5 className="text-base font-extrabold text-stone-950">
                        Ajude a Soli e a Dra. Vivi a Plantar, Colher e Cozinhar!
                      </h5>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        stop();
                        playSound('magic');
                        setShowEmbeddedGame(true);
                      }}
                      className="px-5 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <Gamepad2 className="w-5 h-5" />
                      {miniGameCompleted
                        ? 'Jogar Missão Novamente (Concluída ✓)'
                        : 'Abrir Mini-Jogo da Horta'}
                    </button>
                  </div>
                )}
              </div>

              {/* Linear Navigation / Book Completion Footer */}
              <div className="pt-4 border-t-2 border-stone-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavigateToTarget(book.initialNodeId)}
                    className="px-4 py-3 rounded-2xl border-2 border-stone-300 hover:bg-stone-100 text-stone-700 text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Voltar à Página 1
                  </button>
                  {currentNode.pageNumber > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        resetBookProgress(book.id, book.initialNodeId);
                        setCurrentNodeId(book.initialNodeId);
                      }}
                      className="px-3.5 py-3 rounded-2xl border border-stone-200 hover:bg-stone-50 text-stone-500 text-xs font-bold whitespace-nowrap shrink-0"
                    >
                      Limpar Marcador
                    </button>
                  )}
                </div>

                {currentNode.isEndingNode ? (
                  <button
                    type="button"
                    onClick={() => {
                      playSound('fanfare');
                      saveBookPageBookmark(
                        book.id,
                        book.initialNodeId,
                        currentNode.id,
                        currentNode.pageNumber,
                        true,
                        'sticker-chef-arco-iris'
                      );
                      rewardGoldenSeeds(30, book.pillar, book.id);
                      speak(
                        `Parabéns, ${activeChild.name}! Você descobriu o final do livro ${book.title}, salvou sua figurinha no álbum e ganhou 30 Sementes Douradas!`
                      );
                      if (onFinishBook) onFinishBook();
                    }}
                    className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <Award className="w-5 h-5" />
                    Salvar Final Descoberto & Ganhar Troféu (+30 Sementes)
                  </button>
                ) : currentNode.nextPageId &&
                  (!currentNode.choices || currentNode.choices.length === 0) ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleNavigateToTarget(currentNode.nextPageId!)
                    }
                    className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    Próxima Página
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : null}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
