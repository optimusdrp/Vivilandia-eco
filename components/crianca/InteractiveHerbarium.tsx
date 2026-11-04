'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sprout,
  Bug,
  Flower2,
  Utensils,
  Sparkles,
  Volume2,
  Lock,
  BookOpen,
  Gamepad2,
  Award,
  Gift,
  CheckCircle2,
  Sun,
  CloudRain,
  HelpCircle,
} from 'lucide-react';
import {
  AlbumStickerDefinition,
  HerbariumCategory,
  InteractiveBook,
} from '@/types/interactive-engine';
import { useVivilandia } from '@/context/vivilandia-context';
import { useChildWellbeing } from '@/context/ChildWellbeingContext';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import { useChildPersistence } from '@/hooks/useChildPersistence';

interface InteractiveHerbariumProps {
  books?: InteractiveBook[];
  onNavigateToBook?: (bookId?: string) => void;
  onNavigateToGame?: () => void;
  onRequestParentalUpgrade?: (featureTitle: string) => void;
}

const HERBARIUM_CATEGORIES: {
  id: 'TODAS' | HerbariumCategory;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeColor: string;
}[] = [
  {
    id: 'TODAS',
    label: 'Todo o Herbário',
    subtitle: 'Coleção completa da natureza',
    icon: Sparkles,
    badgeColor: 'bg-amber-500 text-stone-950',
  },
  {
    id: 'SEMENTES_HORTALICAS',
    label: 'Sementes & Hortaliças',
    subtitle: 'Girassol, cenoura e tomate',
    icon: Sprout,
    badgeColor: 'bg-emerald-700 text-white',
  },
  {
    id: 'INSETOS_AMIGOS',
    label: 'Insetos Amigos da Horta',
    subtitle: 'Abelha, minhoca e joaninha',
    icon: Bug,
    badgeColor: 'bg-amber-600 text-white',
  },
  {
    id: 'ARVORES_FLORES',
    label: 'Árvores & Flores',
    subtitle: 'Flores solares e composteira',
    icon: Flower2,
    badgeColor: 'bg-sky-600 text-white',
  },
  {
    id: 'PRATOS_COLORIDOS',
    label: 'Pratos Coloridos',
    subtitle: 'Receitas do Pequeno Chef',
    icon: Utensils,
    badgeColor: 'bg-orange-600 text-white',
  },
];

export function InteractiveHerbarium({
  books = [],
  onNavigateToBook,
  onNavigateToGame,
  onRequestParentalUpgrade,
}: InteractiveHerbariumProps) {
  const { activeChild, familySubscription, rewardGoldenSeeds } = useVivilandia();
  const { calmMode } = useChildWellbeing();
  const { speak, playSound, isSpeaking } = useVivilandiaAudio();
  const {
    persistence,
    stickerCatalog,
    earnedStickersCount,
    totalStickersCount,
    unlockSticker,
  } = useChildPersistence(activeChild.id);

  const [selectedCategory, setSelectedCategory] = useState<
    'TODAS' | HerbariumCategory
  >('TODAS');
  const [activeSticker, setActiveSticker] =
    useState<AlbumStickerDefinition | null>(null);
  const [animatingStickerId, setAnimatingStickerId] = useState<string | null>(
    null
  );
  const [packFeedback, setPackFeedback] = useState<string | null>(null);

  const isSubscriber =
    familySubscription.status === 'ACTIVE' &&
    (familySubscription.billingCycle === 'MONTHLY' ||
      familySubscription.billingCycle === 'ANNUAL');

  const filteredStickers = stickerCatalog.filter((sticker) => {
    if (selectedCategory === 'TODAS') return true;
    return sticker.herbariumCategory === selectedCategory;
  });

  const lockedStickers = stickerCatalog.filter(
    (s) => !persistence.earnedStickers[s.id]
  );

  const renderStickerVisualIcon = (
    iconName: AlbumStickerDefinition['iconName'],
    className = 'w-9 h-9'
  ) => {
    switch (iconName) {
      case 'seed':
      case 'carrot':
      case 'tomato':
        return <Sprout className={className} />;
      case 'worm':
      case 'bee':
        return <Bug className={className} />;
      case 'sun':
        return <Sun className={className} />;
      case 'watering_can':
      case 'cloud_rain':
        return <CloudRain className={className} />;
      case 'compost':
        return <Flower2 className={className} />;
      case 'chef_hat':
      default:
        return <Utensils className={className} />;
    }
  };

  const handleClickSticker = (sticker: AlbumStickerDefinition) => {
    const isEarned = Boolean(persistence.earnedStickers[sticker.id]);
    setActiveSticker(sticker);

    if (isEarned) {
      setAnimatingStickerId(sticker.id);
      playSound(sticker.rarity === 'LENDARIA_DOURADA' ? 'fanfare' : 'magic');
      const spokenText =
        sticker.spokenCuriosity ||
        `${sticker.title}! ${sticker.scientificSecret}`;
      speak(`Figurinha Sonora: ${sticker.title}. ${spokenText}`);
    } else {
      playSound('water');
      speak(
        `Silhueta misteriosa! Para descobrir esta figurinha: ${sticker.unlockConditionLabel}`
      );
    }
  };

  const handleOpenSeedStickerPack = () => {
    if (lockedStickers.length === 0) {
      playSound('fanfare');
      const msg =
        'Parabéns! Você já completou 100% das figurinhas sonoras do Meu Herbário Mágico!';
      setPackFeedback(msg);
      speak(msg);
      return;
    }

    // Se o usuário estiver no plano FREE e já tiver 5+ figurinhas, incentiva assinatura para pacotes raros
    if (!isSubscriber && earnedStickersCount >= 6) {
      if (onRequestParentalUpgrade) {
        onRequestParentalUpgrade(
          'Pacote Lendário do Herbário Mágico (Planos Mensal e Anual)'
        );
      }
      return;
    }

    const nextSticker = lockedStickers[0];
    const unlocked = unlockSticker(
      nextSticker.id,
      'Pacote de Sementes Mágicas do Herbário'
    );
    if (unlocked) {
      playSound('fanfare');
      rewardGoldenSeeds(unlocked.bonusSeeds, 'Plantar');
      setActiveSticker(unlocked);
      setAnimatingStickerId(unlocked.id);
      const spokenText = unlocked.spokenCuriosity || unlocked.scientificSecret;
      const msg = `Nova figurinha colada no Herbário: ${unlocked.title}! +${unlocked.bonusSeeds} Sementes Douradas!`;
      setPackFeedback(msg);
      speak(`${msg} ${spokenText}`);
    }
  };

  const completionPercentage = Math.round(
    (earnedStickersCount / Math.max(1, totalStickersCount)) * 100
  );

  return (
    <div className="space-y-6">
      {/* Cabeçalho do Herbário Mágico + Pacotinho de Figurinhas */}
      <div
        className={`rounded-[2rem] border-4 p-6 sm:p-8 shadow-xl transition-colors ${
          calmMode
            ? 'bg-[#F6F8F4] border-[#B8CEB8]'
            : 'bg-gradient-to-br from-amber-50 via-white to-emerald-50 border-amber-300'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-800 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5" />
                Meu Herbário Mágico · Álbum de Figurinhas Sonoras
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-200 text-amber-950 text-xs font-black">
                {earnedStickersCount} de {totalStickersCount} Descobertas (
                {completionPercentage}%)
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-900">
              Herbário Sonoro de {activeChild.name}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Toque nas figurinhas conquistadas para vê-las ganhar vida e ouvir
              as curiosidades da <strong>Prof.ª Dra. Vivi Pretz</strong>! As
              silhuetas misteriosas mostram qual livro ou mini-jogo desbloqueia
              cada segredo da natureza.
            </p>
          </div>

          {/* Card de Pacotinho de Sementes / Figurinhas */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-amber-300 shadow-md flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-stone-950 flex items-center justify-center shrink-0 shadow-xs">
              <Gift className="w-8 h-8" />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-xs font-black uppercase tracking-wider text-amber-900">
                Pacotinho de Sementes & Figurinhas
              </p>
              <p className="text-xs text-stone-600 max-w-xs">
                {lockedStickers.length > 0
                  ? `Faltam ${lockedStickers.length} figurinhas no seu Herbário! Abra um pacote com suas conquistas.`
                  : 'Você já descobriu todas as figurinhas do Herbário!'}
              </p>
              <button
                type="button"
                onClick={handleOpenSeedStickerPack}
                disabled={lockedStickers.length === 0}
                className="px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-300 text-white text-xs font-black inline-flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                {lockedStickers.length === 0
                  ? 'Herbário 100% Completo!'
                  : !isSubscriber && earnedStickersCount >= 6
                  ? 'Destravar Pacotes Lendários (Assinantes)'
                  : 'Abrir Pacotinho de Figurinha Agora'}
              </button>
            </div>
          </div>
        </div>

        {/* Barra de Progresso Visual do Herbário */}
        <div className="mt-5 space-y-1.5">
          <div className="w-full h-3.5 rounded-full bg-stone-200/80 overflow-hidden p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-400"
            />
          </div>
          {packFeedback && (
            <p className="text-xs font-black text-emerald-800 flex items-center gap-1.5 pt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              {packFeedback}
            </p>
          )}
        </div>
      </div>

      {/* Abas de Categorias do Herbário */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {HERBARIUM_CATEGORIES.map((cat) => {
          const IconComp = cat.icon;
          const isSelected = selectedCategory === cat.id;
          const countInCategory =
            cat.id === 'TODAS'
              ? stickerCatalog.length
              : stickerCatalog.filter((s) => s.herbariumCategory === cat.id)
                  .length;
          const earnedInCategory =
            cat.id === 'TODAS'
              ? earnedStickersCount
              : stickerCatalog.filter(
                  (s) =>
                    s.herbariumCategory === cat.id &&
                    Boolean(persistence.earnedStickers[s.id])
                ).length;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4 rounded-3xl border-3 text-left transition-all flex items-center gap-3 ${
                isSelected
                  ? 'bg-emerald-900 text-white border-amber-300 shadow-md'
                  : 'bg-white/95 text-stone-900 border-stone-200 hover:border-amber-300'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-amber-400 text-stone-950' : cat.badgeColor
                }`}
              >
                <IconComp className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-black uppercase tracking-wider opacity-80 block">
                  {earnedInCategory}/{countInCategory} Coladas
                </span>
                <span className="font-serif text-sm sm:text-base font-black block truncate">
                  {cat.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Palco de Destaque Sonoro quando a criança clica em uma figurinha */}
      <AnimatePresence mode="wait">
        {activeSticker && (
          <motion.div
            key={activeSticker.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`rounded-3xl border-4 p-5 sm:p-6 shadow-lg flex flex-col md:flex-row items-center justify-between gap-5 ${
              persistence.earnedStickers[activeSticker.id]
                ? 'bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white border-amber-300'
                : 'bg-stone-900 text-stone-100 border-stone-700'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <motion.div
                animate={
                  calmMode
                    ? undefined
                    : { scale: [1, 1.12, 1], rotate: [0, -6, 6, 0] }
                }
                transition={{ duration: 0.9 }}
                className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 border-4 ${
                  persistence.earnedStickers[activeSticker.id]
                    ? 'bg-amber-400 text-stone-950 border-white shadow-lg'
                    : 'bg-stone-800 text-stone-500 border-stone-600'
                }`}
              >
                {persistence.earnedStickers[activeSticker.id] ? (
                  renderStickerVisualIcon(activeSticker.iconName, 'w-10 h-10')
                ) : (
                  <HelpCircle className="w-10 h-10" />
                )}
              </motion.div>

              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-300 text-stone-950 text-xs font-black">
                    Figurinha {activeSticker.code}
                  </span>
                  <span className="text-xs font-bold text-amber-200">
                    {persistence.earnedStickers[activeSticker.id]
                      ? 'Figurinha Sonora Desbloqueada!'
                      : 'Silhueta Misteriosa (Ainda não colada)'}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-black">
                  {persistence.earnedStickers[activeSticker.id]
                    ? activeSticker.title
                    : `Silhueta Misteriosa ${activeSticker.code}`}
                </h3>

                {persistence.earnedStickers[activeSticker.id] ? (
                  <p className="text-sm sm:text-base text-emerald-50 font-medium leading-relaxed">
                    &ldquo;
                    {activeSticker.spokenCuriosity ||
                      activeSticker.scientificSecret}
                    &rdquo;
                  </p>
                ) : (
                  <p className="text-sm text-amber-200 leading-relaxed">
                    <strong>Como descobrir esta figurinha:</strong>{' '}
                    {activeSticker.unlockConditionLabel}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {persistence.earnedStickers[activeSticker.id] ? (
                <button
                  type="button"
                  onClick={() =>
                    speak(
                      activeSticker.spokenCuriosity ||
                        activeSticker.scientificSecret
                    )
                  }
                  className="px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center gap-2 shadow-md transition-colors whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" />
                  {isSpeaking
                    ? 'Ouvindo a Prof.ª Vivi...'
                    : 'Ouvir Curiosidade da Prof.ª Vivi'}
                </button>
              ) : (
                <>
                  {activeSticker.unlockSourceType === 'BOOK' &&
                    onNavigateToBook && (
                      <button
                        type="button"
                        onClick={() => onNavigateToBook(books[0]?.id)}
                        className="px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center gap-2 shadow-md transition-colors whitespace-nowrap"
                      >
                        <BookOpen className="w-4 h-4" />
                        Ir para o Livro Desbloquear
                      </button>
                    )}
                  {activeSticker.unlockSourceType === 'GAME' &&
                    onNavigateToGame && (
                      <button
                        type="button"
                        onClick={onNavigateToGame}
                        className="px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-black flex items-center gap-2 shadow-md transition-colors whitespace-nowrap"
                      >
                        <Gamepad2 className="w-4 h-4" />
                        Jogar para Desbloquear
                      </button>
                    )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grade de Figurinhas do Herbário (Conquistadas + Silhuetas Misteriosas) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredStickers.map((sticker) => {
          const earnedRecord = persistence.earnedStickers[sticker.id];
          const isUnlocked = Boolean(earnedRecord);
          const isAnimating = animatingStickerId === sticker.id;

          return (
            <motion.div
              key={sticker.id}
              whileHover={calmMode ? undefined : { y: -4 }}
              onClick={() => handleClickSticker(sticker)}
              className={`cursor-pointer rounded-[2rem] p-5 border-4 transition-all flex flex-col justify-between gap-4 relative overflow-hidden ${
                isUnlocked
                  ? sticker.rarity === 'LENDARIA_DOURADA'
                    ? 'bg-gradient-to-b from-amber-50 via-white to-amber-100/70 border-amber-400 shadow-md'
                    : 'bg-white border-emerald-400 shadow-md'
                  : 'bg-stone-100/95 border-dashed border-stone-300 opacity-95 hover:border-amber-400'
              }`}
            >
              {/* Topo do Card: Código, Raridade e Status */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    isUnlocked
                      ? sticker.rarity === 'LENDARIA_DOURADA'
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-emerald-700 text-white'
                      : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {sticker.code} •{' '}
                  {sticker.rarity === 'LENDARIA_DOURADA'
                    ? 'Dourada Rara'
                    : sticker.rarity === 'RARA'
                    ? 'Especial'
                    : 'Horta Viva'}
                </span>

                <span
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-black flex items-center gap-1 ${
                    isUnlocked
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {isUnlocked ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                      Toque p/ Ouvir
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      Silhueta
                    </>
                  )}
                </span>
              </div>

              {/* Ilustração Central da Figurinha ou Silhueta Misteriosa */}
              <div className="my-2 flex flex-col items-center text-center space-y-3">
                <motion.div
                  animate={
                    isAnimating && !calmMode
                      ? {
                          scale: [1, 1.18, 0.95, 1.08, 1],
                          rotate: [0, -8, 8, -4, 0],
                        }
                      : undefined
                  }
                  transition={{ duration: 0.7 }}
                  className={`w-24 h-24 rounded-3xl flex items-center justify-center border-4 shadow-md transition-all ${
                    isUnlocked
                      ? sticker.rarity === 'LENDARIA_DOURADA'
                        ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white border-white'
                        : 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-white'
                      : 'bg-stone-800/90 text-stone-500 border-stone-300 grayscale'
                  }`}
                >
                  {isUnlocked ? (
                    renderStickerVisualIcon(sticker.iconName, 'w-12 h-12')
                  ) : (
                    <div className="relative flex items-center justify-center">
                      <div className="opacity-25 blur-[0.5px]">
                        {renderStickerVisualIcon(sticker.iconName, 'w-12 h-12')}
                      </div>
                      <HelpCircle className="w-8 h-8 text-amber-300 absolute" />
                    </div>
                  )}
                </motion.div>

                {isUnlocked ? (
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg sm:text-xl font-black text-stone-900 leading-snug">
                      {sticker.title}
                    </h3>
                    <p className="text-xs font-bold text-emerald-800">
                      {sticker.subtitle}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-black text-stone-700">
                      Figurinha Misteriosa {sticker.code}
                    </h3>
                    <p className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3 py-1 rounded-xl inline-block">
                      {sticker.unlockSourceTitle || 'Explore os Livros e Jogos'}
                    </p>
                  </div>
                )}
              </div>

              {/* Rodapé do Card: Curiosidade Falada ou Pista de Desbloqueio */}
              {isUnlocked ? (
                <div className="p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-200 space-y-2">
                  <p className="text-xs text-stone-800 font-medium leading-relaxed">
                    &ldquo;
                    {sticker.spokenCuriosity || sticker.scientificSecret}
                    &rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[11px] font-black text-emerald-900">
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-amber-600" />+
                      {sticker.bonusSeeds} Sementes
                    </span>
                    <span className="underline">Ouvir Voz da Dra. Vivi</span>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-white/90 border border-stone-200 space-y-2.5">
                  <p className="text-xs text-stone-600 leading-relaxed">
                    <strong className="text-stone-900">Onde encontrar:</strong>{' '}
                    {sticker.unlockConditionLabel}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-bold text-amber-800">
                      Vale +{sticker.bonusSeeds} Sementes
                    </span>
                    {sticker.unlockSourceType === 'BOOK' ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateToBook?.(books[0]?.id);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-[11px] font-black flex items-center gap-1"
                      >
                        <BookOpen className="w-3 h-3" />
                        Abrir Livro
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateToGame?.();
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-black flex items-center gap-1"
                      >
                        <Gamepad2 className="w-3 h-3" />
                        Ir ao Jogo
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
