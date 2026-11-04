'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Bug,
  CheckCircle2,
  CloudRain,
  Database,
  Droplets,
  Flower2,
  Lock,
  Play,
  Recycle,
  RotateCcw,
  Sparkles,
  Sprout,
  Sun,
  Utensils,
  Volume2,
  Compass,
} from 'lucide-react';
import {
  AlbumStickerDefinition,
  HotspotIconName,
  InteractiveBook,
  StickerCategory,
} from '@/types/interactive-engine';
import { useVivilandia } from '@/context/vivilandia-context';
import { useChildPersistence } from '@/hooks/useChildPersistence';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';

interface StickerSeedAlbumProps {
  books: InteractiveBook[];
  onResumeBookAtSavedPage: (book: InteractiveBook) => void;
  onGoToMiniGame: () => void;
}

export function StickerSeedAlbum({
  books,
  onResumeBookAtSavedPage,
  onGoToMiniGame,
}: StickerSeedAlbumProps) {
  const { activeChild } = useVivilandia();
  const {
    persistence,
    isHydrated,
    earnedStickersCount,
    totalStickersCount,
    stickerCatalog,
    getBookProgress,
    resetAllChildProgress,
  } = useChildPersistence(activeChild.id);
  const { speak, playSound } = useVivilandiaAudio();

  const [selectedCategory, setSelectedCategory] = useState<
    'TODAS' | StickerCategory
  >('TODAS');
  const [activeSpokenStickerId, setActiveSpokenStickerId] = useState<
    string | null
  >(null);

  const filteredStickers =
    selectedCategory === 'TODAS'
      ? stickerCatalog
      : stickerCatalog.filter((s) => s.category === selectedCategory);

  const completionPct = Math.round(
    (earnedStickersCount / Math.max(1, totalStickersCount)) * 100
  );

  const renderStickerIcon = (
    iconName: HotspotIconName,
    className = 'w-8 h-8'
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

  const getRarityBadge = (rarity: AlbumStickerDefinition['rarity']) => {
    switch (rarity) {
      case 'LENDARIA_DOURADA':
        return {
          label: 'Semente Lendária Dourada',
          classes: 'bg-amber-400 text-stone-950 border-amber-600',
        };
      case 'RARA':
        return {
          label: 'Figurinha Rara',
          classes: 'bg-emerald-700 text-white border-emerald-900',
        };
      case 'COMUM':
        return {
          label: 'Figurinha da Horta',
          classes: 'bg-sky-600 text-white border-sky-800',
        };
    }
  };

  const handleListenStickerSecret = (sticker: AlbumStickerDefinition) => {
    playSound('magic');
    setActiveSpokenStickerId(sticker.id);
    speak(
      `Figurinha ${sticker.code}: ${sticker.title}. Segredo da Doutora Vivi: ${sticker.scientificSecret}`
    );
  };

  return (
    <div className="space-y-8">
      {/* Banner Principal do Álbum & Status da Persistência Local (IndexedDB + LocalStorage) */}
      <div className="bg-white/95 rounded-[2rem] border-4 border-amber-400 shadow-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-stone-100 pb-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-black uppercase tracking-wider">
                Coleção Oficial de {activeChild.name}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                {isHydrated
                  ? 'Salvo em IndexedDB + LocalStorage Tipado'
                  : 'Sincronizando Banco Local...'}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-900">
              Álbum de Figurinhas, Sementes & Descobertas
            </h2>
            <p className="text-sm text-stone-600 font-medium">
              Suas páginas lidas, escolhas ramificadas, finais descobertos e
              figurinhas ficam salvos automaticamente no seu dispositivo!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-5 py-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-right">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 block">
                Álbum Completo
              </span>
              <span className="font-serif text-2xl font-black text-stone-900">
                {earnedStickersCount} / {totalStickersCount}{' '}
                <span className="text-sm font-bold text-amber-800">
                  ({completionPct}%)
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('water');
                void resetAllChildProgress();
                speak(
                  `O marcador de páginas e o álbum de ${activeChild.name} foram reiniciados para uma nova aventura!`
                );
              }}
              className="px-4 py-3 rounded-2xl border-2 border-stone-300 hover:bg-stone-100 text-stone-700 text-xs font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Zerar Progresso Local
            </button>
          </div>
        </div>

        {/* Barra de Progresso Visual do Álbum */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-black text-stone-700">
            <span>Progresso de Colagem das Figurinhas da Natureza</span>
            <span className="text-emerald-800">
              {earnedStickersCount} coladas • Faltam{' '}
              {Math.max(0, totalStickersCount - earnedStickersCount)}
            </span>
          </div>
          <div className="w-full h-5 rounded-full bg-stone-100 border-2 border-stone-200 overflow-hidden p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPct}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-orange-500"
            />
          </div>
        </div>
      </div>

      {/* SEÇÃO 1: MARCADOR DE PÁGINA SALVO E FINAIS DAS ESCOLHAS RAMIFICADAS */}
      <div className="bg-white/95 rounded-[2rem] border-4 border-emerald-400 shadow-md p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-800 block">
              Memória de Leitura & Caminhos Ramificados
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-black text-stone-900">
              Onde Você Parou e Finais Descobertos nos Livros
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {books.map((book) => {
            const progress = getBookProgress(book.id, book.initialNodeId);
            const savedNode =
              book.nodes.find((n) => n.id === progress.currentNodeId) ||
              book.nodes[0];

            // Contabiliza total de escolhas ramificadas e finais disponíveis no livro
            const allBookChoices = book.nodes.flatMap((n) => n.choices || []);
            const allBookEndings = book.nodes.filter((n) => n.isEndingNode);
            const allBookHotspots = book.nodes.flatMap((n) => n.hotspots || []);

            const discoveredChoicesCount = allBookChoices.filter((c) =>
              progress.discoveredChoiceIds.includes(c.id)
            ).length;
            const discoveredEndingsCount = allBookEndings.filter((e) =>
              progress.discoveredEndingIds.includes(e.id)
            ).length;
            const discoveredHotspotsCount = allBookHotspots.filter((h) =>
              progress.visitedHotspotIds.includes(h.id)
            ).length;

            return (
              <div
                key={book.id}
                className="rounded-3xl border-4 border-emerald-200 bg-emerald-50/50 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-emerald-800 text-white text-xs font-black uppercase">
                        Marcador Salvo: Página {savedNode.pageNumber} de{' '}
                        {book.nodes.length}
                      </span>
                      <h4 className="font-serif text-xl font-black text-stone-900 mt-1.5">
                        {book.title}
                      </h4>
                      <p className="text-xs font-bold text-emerald-900">
                        Última cena aberta: “{savedNode.title}”
                      </p>
                    </div>
                  </div>

                  {/* Métricas de Ramificações, Finais e Segredos */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="p-3 rounded-2xl bg-white border border-emerald-200 text-center">
                      <span className="text-lg font-black text-emerald-800 block">
                        {discoveredChoicesCount}/{allBookChoices.length}
                      </span>
                      <span className="text-[11px] font-bold text-stone-600 block">
                        Escolhas Testadas
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-white border border-emerald-200 text-center">
                      <span className="text-lg font-black text-amber-700 block">
                        {discoveredEndingsCount}/{allBookEndings.length}
                      </span>
                      <span className="text-[11px] font-bold text-stone-600 block">
                        Finais Descobertos
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-white border border-emerald-200 text-center">
                      <span className="text-lg font-black text-sky-700 block">
                        {discoveredHotspotsCount}/{allBookHotspots.length}
                      </span>
                      <span className="text-[11px] font-bold text-stone-600 block">
                        Segredos Tocados
                      </span>
                    </div>
                  </div>

                  {/* Lista de Escolhas Ramificadas Já Descobertas */}
                  {allBookChoices.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <p className="text-xs font-black uppercase tracking-wider text-stone-600">
                        Mapa de Decisões Ramificadas:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {allBookChoices.map((choice) => {
                          const discovered =
                            progress.discoveredChoiceIds.includes(choice.id);
                          return (
                            <span
                              key={choice.id}
                              className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 border ${
                                discovered
                                  ? choice.isCorrectEcologicalChoice
                                    ? 'bg-emerald-100 text-emerald-950 border-emerald-400'
                                    : 'bg-amber-100 text-amber-950 border-amber-400'
                                  : 'bg-stone-100 text-stone-400 border-stone-200'
                              }`}
                            >
                              {discovered ? (
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <Lock className="w-3 h-3 shrink-0" />
                              )}
                              {discovered ? choice.label : 'Caminho Secreto'}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-emerald-200/80 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-stone-600">
                    {progress.completedCount > 0
                      ? `História concluída ${progress.completedCount}x`
                      : 'Leitura em andamento'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onResumeBookAtSavedPage(book)}
                    className="px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4" />
                    Continuar da Pág. {savedNode.pageNumber}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SEÇÃO 2: GRADE DE FIGURINHAS & SEMENTES CONQUISTADAS */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-2xl font-black text-stone-900">
            Suas Figurinhas e Sementes Raras ({earnedStickersCount}/
            {totalStickersCount})
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'TODAS', label: 'Todas as Figurinhas' },
                { id: 'SEMENTE_MAGICA', label: 'Sementes Mágicas' },
                { id: 'GUARDIAO_DO_SOLO', label: 'Guardiões do Solo' },
                { id: 'COLHEITA_VIVA', label: 'Colheita Viva' },
                { id: 'CHEF_COLORIDO', label: 'Chef Colorido' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all whitespace-nowrap shrink-0 ${
                  selectedCategory === tab.id
                    ? 'bg-amber-400 text-stone-950 shadow-sm border-2 border-amber-600'
                    : 'bg-white text-stone-700 border-2 border-stone-200 hover:border-amber-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredStickers.map((sticker) => {
            const earnedRecord = persistence.earnedStickers[sticker.id];
            const isUnlocked = Boolean(earnedRecord);
            const rarityInfo = getRarityBadge(sticker.rarity);
            const isSpeakingThis = activeSpokenStickerId === sticker.id;

            return (
              <motion.div
                key={sticker.id}
                whileHover={{ y: -4 }}
                className={`rounded-3xl p-5 border-4 flex flex-col justify-between gap-4 transition-all relative overflow-hidden ${
                  isUnlocked
                    ? sticker.rarity === 'LENDARIA_DOURADA'
                      ? 'bg-gradient-to-b from-amber-50 via-white to-amber-100/80 border-amber-400 shadow-md'
                      : 'bg-white border-emerald-500 shadow-md'
                    : 'bg-stone-100/90 border-stone-300 border-dashed opacity-90'
                }`}
              >
                <div className="space-y-3">
                  {/* Topo do Card: Código + Raridade */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-xl bg-stone-900 text-amber-300 font-mono text-xs font-black">
                      {sticker.code}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border ${
                        isUnlocked
                          ? rarityInfo.classes
                          : 'bg-stone-200 text-stone-600 border-stone-300'
                      }`}
                    >
                      {isUnlocked ? rarityInfo.label : 'Ainda Misteriosa'}
                    </span>
                  </div>

                  {/* Ilustração Central da Figurinha */}
                  <div className="py-4 flex flex-col items-center justify-center text-center">
                    <div
                      className={`w-20 h-20 rounded-3xl flex items-center justify-center border-4 shadow-md transition-transform ${
                        isUnlocked
                          ? sticker.rarity === 'LENDARIA_DOURADA'
                            ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white border-white'
                            : 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-white'
                          : 'bg-stone-300 text-stone-500 border-stone-200'
                      }`}
                    >
                      {isUnlocked ? (
                        renderStickerIcon(sticker.iconName, 'w-10 h-10')
                      ) : (
                        <Lock className="w-9 h-9" />
                      )}
                    </div>

                    <h4 className="font-serif text-lg font-black text-stone-900 mt-3 leading-snug">
                      {isUnlocked ? sticker.title : `Figurinha ${sticker.code}`}
                    </h4>
                    <p className="text-xs font-bold text-emerald-800 mt-0.5">
                      {isUnlocked
                        ? sticker.subtitle
                        : 'Continue explorando para colar!'}
                    </p>
                  </div>

                  {/* Segredo Científico ou Dica de Desbloqueio */}
                  {isUnlocked ? (
                    <div className="p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-xs font-bold text-stone-800 leading-relaxed">
                      “{sticker.scientificSecret}”
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-white/80 border border-stone-200 text-xs text-stone-600 font-semibold">
                      <span className="font-black text-stone-800 block mb-0.5">
                        Como conquistar:
                      </span>
                      {sticker.unlockConditionLabel}
                    </div>
                  )}
                </div>

                {/* Rodapé do Card */}
                {isUnlocked ? (
                  <div className="space-y-2 pt-2 border-t border-stone-200/80">
                    <div className="flex items-center justify-between text-[11px] font-bold text-stone-500">
                      <span>Conquistada!</span>
                      <span className="text-amber-800 font-black">
                        +{sticker.bonusSeeds} Sementes Bônus
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleListenStickerSecret(sticker)}
                      className={`w-full py-2.5 px-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                        isSpeakingThis
                          ? 'bg-amber-400 text-stone-950'
                          : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      Ouvir Segredo da Figurinha
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (sticker.unlockConditionLabel.includes('Mini-Jogo')) {
                        onGoToMiniGame();
                      } else if (books[0]) {
                        onResumeBookAtSavedPage(books[0]);
                      }
                    }}
                    className="w-full py-2.5 px-3 rounded-2xl bg-stone-800 hover:bg-stone-900 text-white text-xs font-black flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    Ir Desbloquear Agora
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
