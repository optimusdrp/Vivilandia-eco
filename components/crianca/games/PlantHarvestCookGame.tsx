'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sprout,
  CloudRain,
  Sun,
  ShoppingBasket,
  Recycle,
  Utensils,
  Droplets,
  Award,
  Sparkles,
  Volume2,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  X,
} from 'lucide-react';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import { useVivilandia } from '@/context/vivilandia-context';
import { useChildPersistence } from '@/hooks/useChildPersistence';

interface PlantHarvestCookGameProps {
  onComplete?: () => void;
  onClose?: () => void;
  isEmbeddedInBook?: boolean;
}

interface SeedBed {
  id: string;
  name: string;
  colorClass: string;
  planted: boolean;
}

interface HarvestItem {
  id: string;
  label: string;
  destination: 'basket' | 'compost';
  sorted: boolean;
  spokenFeedback: string;
}

export function PlantHarvestCookGame({
  onComplete,
  onClose,
  isEmbeddedInBook = false,
}: PlantHarvestCookGameProps) {
  const { activeChild, rewardGoldenSeeds } = useVivilandia();
  const { speak, playSound } = useVivilandiaAudio();
  const { recordMiniGamePhaseCompleted } = useChildPersistence(activeChild.id);

  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1);

  // Phase 1 State (Plantar)
  const [beds, setBeds] = useState<SeedBed[]>([
    {
      id: 'tomate',
      name: 'Semente de Tomate-Cereja',
      colorClass: 'bg-red-100 border-red-400 text-red-950',
      planted: false,
    },
    {
      id: 'cenoura',
      name: 'Semente de Cenoura Doce',
      colorClass: 'bg-orange-100 border-orange-400 text-orange-950',
      planted: false,
    },
    {
      id: 'alface',
      name: 'Semente de Alface Crespa',
      colorClass: 'bg-emerald-100 border-emerald-400 text-emerald-950',
      planted: false,
    },
  ]);
  const [watered, setWatered] = useState(false);
  const [sunActivated, setSunActivated] = useState(false);

  // Phase 2 State (Colher & Compostar)
  const [harvestItems, setHarvestItems] = useState<HarvestItem[]>([
    {
      id: 'h-tomate',
      label: 'Tomate-Cereja Maduro',
      destination: 'basket',
      sorted: false,
      spokenFeedback:
        'Que delícia! O tomate-cereja vai para a cesta da nossa salada!',
    },
    {
      id: 'h-cenoura',
      label: 'Cenoura Laranja Crocante',
      destination: 'basket',
      sorted: false,
      spokenFeedback:
        'Muito bem! A raiz de cenoura está fresquinha na cesta!',
    },
    {
      id: 'h-alface',
      label: 'Folhas Verdes de Alface',
      destination: 'basket',
      sorted: false,
      spokenFeedback:
        'Isso mesmo! Folhas verdes cheias de vitaminas na cesta!',
    },
    {
      id: 'h-folhas-secas',
      label: 'Folhas Secas Amareladas',
      destination: 'compost',
      sorted: false,
      spokenFeedback:
        'Perfeito! Folhas secas vão para a composteira alimentar as minhocas!',
    },
    {
      id: 'h-casca-banana',
      label: 'Casca de Banana Orgânica',
      destination: 'compost',
      sorted: false,
      spokenFeedback:
        'Excelente! A casca de fruta vira adubo fértil na composteira!',
    },
  ]);
  const [selectedHarvestId, setSelectedHarvestId] = useState<string | null>(
    'h-tomate'
  );
  const [phase2Hint, setPhase2Hint] = useState<string>(
    'Toque em um item da horta e depois escolha: Cesta da Colheita ou Composteira!'
  );

  // Phase 3 State (Cozinhar)
  const [washedVeggies, setWashedVeggies] = useState(false);
  const [platedIngredients, setPlatedIngredients] = useState<string[]>([]);

  const allSeedsPlanted = beds.every((b) => b.planted);
  const phase1Ready = allSeedsPlanted && watered && sunActivated;
  const phase2Ready = harvestItems.every((i) => i.sorted);
  const kitchenIngredients = [
    {
      id: 'k-alface',
      label: 'Cama de Alface Fresca',
      spoken: 'Colocamos as folhas verdes de alface na base do prato!',
    },
    {
      id: 'k-cenoura',
      label: 'Rodelas de Cenoura Crocante',
      spoken: 'Adicionamos o laranja vibrante da cenoura cheia de vitamina A!',
    },
    {
      id: 'k-tomate',
      label: 'Tomatinhos-Cereja Doces',
      spoken: 'Agora o vermelho brilhante do tomate-cereja!',
    },
    {
      id: 'k-azeite',
      label: 'Fio de Azeite e Manjericão',
      spoken:
        'Um toque de azeite e folhas de manjericão perfumado! Nosso prato colorido está pronto!',
    },
  ];
  const phase3Ready =
    washedVeggies && platedIngredients.length === kitchenIngredients.length;

  const handlePlantBed = (id: string, name: string) => {
    setBeds((prev) =>
      prev.map((b) => (b.id === id ? { ...b, planted: true } : b))
    );
    playSound('sprout');
    speak(`Você plantou a ${name} no berço de terra fofinha!`);
  };

  const handleSortDestination = (target: 'basket' | 'compost') => {
    if (!selectedHarvestId) return;
    const item = harvestItems.find((i) => i.id === selectedHarvestId);
    if (!item || item.sorted) return;

    if (item.destination === target) {
      playSound('success');
      speak(item.spokenFeedback);
      setPhase2Hint(item.spokenFeedback);
      const updated = harvestItems.map((i) =>
        i.id === item.id ? { ...i, sorted: true } : i
      );
      setHarvestItems(updated);
      const nextUnsorted = updated.find((i) => !i.sorted);
      setSelectedHarvestId(nextUnsorted ? nextUnsorted.id : null);
    } else {
      playSound('error');
      const retryMsg =
        target === 'basket'
          ? 'Ops! Esse item não vai para a salada, ele prefere virar adubo na Composteira!'
          : 'Ops! Esse vegetal está fresquinho e nutritivo, coloque na Cesta da Colheita!';
      speak(retryMsg);
      setPhase2Hint(retryMsg);
    }
  };

  const handleResetGame = () => {
    setBeds((prev) => prev.map((b) => ({ ...b, planted: false })));
    setWatered(false);
    setSunActivated(false);
    setHarvestItems((prev) => prev.map((i) => ({ ...i, sorted: false })));
    setSelectedHarvestId('h-tomate');
    setWashedVeggies(false);
    setPlatedIngredients([]);
    setPhase(1);
    speak('Vamos brincar de novo! Fase 1: Plantar as sementinhas na terra!');
  };

  return (
    <div className="rounded-3xl bg-white border-4 border-emerald-600 shadow-md overflow-hidden">
      {/* Top Game Header & 3-Phase Stepper */}
      <div className="px-6 py-4 bg-emerald-800 text-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center font-extrabold shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold leading-tight">
              Mini-Jogo: Plantar, Colher e Cozinhar
            </h3>
            <p className="text-xs text-emerald-100">
              Toque nos elementos mágicos para cumprir as 3 etapas da natureza!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {[
            { num: 1, label: '1. Plantar' },
            { num: 2, label: '2. Colher' },
            { num: 3, label: '3. Cozinhar' },
          ].map((step) => (
            <div
              key={step.num}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap ${
                phase === step.num
                  ? 'bg-amber-400 text-stone-950'
                  : phase > step.num
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-950/60 text-emerald-200'
              }`}
            >
              {step.label}
            </div>
          ))}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white ml-2"
              aria-label="Fechar mini-jogo"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Playable Stage */}
      <div className="p-6 md:p-8 bg-gradient-to-b from-sky-50 via-emerald-50/60 to-amber-50/70">
        <AnimatePresence mode="wait">
          {/* FASE 1: PLANTAR */}
          {phase === 1 && (
            <motion.div
              key="phase-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border-2 border-emerald-200">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold text-emerald-800 uppercase">
                    Fase 1 de 3 · Mão na Terra
                  </p>
                  <h4 className="text-xl font-extrabold text-stone-900">
                    Plante as 3 sementes nos berços e depois chame a Chuva e o Sol!
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speak(
                      'Fase 1: Toque nos três berços de terra para plantar o tomate, a cenoura e a alface. Depois toque na nuvem de chuva e no sol!'
                    )
                  }
                  className="px-4 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs flex items-center gap-2 shrink-0 whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" />
                  Ouvir Instrução
                </button>
              </div>

              {/* 3 Interactive Soil Beds */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {beds.map((bed) => (
                  <motion.button
                    key={bed.id}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handlePlantBed(bed.id, bed.name)}
                    className={`p-6 rounded-3xl border-4 text-center flex flex-col items-center justify-between gap-3 min-h-[180px] transition-colors ${
                      bed.planted
                        ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                        : 'bg-amber-900/15 border-amber-800/50 text-stone-900 hover:bg-amber-900/25'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white border-2 border-stone-200 flex items-center justify-center shadow-xs">
                      <Sprout
                        className={`w-9 h-9 ${
                          bed.planted
                            ? sunActivated && watered
                              ? 'text-emerald-600 scale-125'
                              : 'text-amber-700'
                            : 'text-stone-400'
                        } transition-transform`}
                      />
                    </div>
                    <div>
                      <p className="text-base font-extrabold">{bed.name}</p>
                      <p className="text-xs font-bold mt-1">
                        {!bed.planted
                          ? 'Toque aqui para plantar!'
                          : watered && sunActivated
                          ? '★ Brotou forte e verdinho!'
                          : 'Semente no berço! Falta água e sol.'}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Weather & Nature Triggers (Rain Cloud & Sun) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.button
                  type="button"
                  disabled={!allSeedsPlanted}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setWatered(true);
                    playSound('water');
                    speak(
                      'Plim, plim! A chuva fresquinha molhou a terra e acordou as sementes!'
                    );
                  }}
                  className={`p-5 rounded-3xl border-4 flex items-center justify-between gap-4 transition-all ${
                    watered
                      ? 'bg-sky-500 text-white border-sky-700'
                      : allSeedsPlanted
                      ? 'bg-white hover:bg-sky-50 text-sky-950 border-sky-400 animate-pulse'
                      : 'bg-stone-100 text-stone-400 border-stone-300 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3 text-left">
                    <CloudRain className="w-10 h-10 shrink-0" />
                    <div>
                      <p className="text-base font-extrabold">
                        1. Regar com Chuva Fresca
                      </p>
                      <p className="text-xs font-bold opacity-85">
                        {watered
                          ? 'Terra úmida e fofinha!'
                          : 'Toque para chover no canteiro'}
                      </p>
                    </div>
                  </div>
                  {watered && <CheckCircle2 className="w-7 h-7 shrink-0" />}
                </motion.button>

                <motion.button
                  type="button"
                  disabled={!watered}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSunActivated(true);
                    playSound('magic');
                    rewardGoldenSeeds(15, 'Plantar');
                    speak(
                      'Uau! O Sol brilhou forte, fez fotossíntese e todas as plantinhas cresceram!'
                    );
                  }}
                  className={`p-5 rounded-3xl border-4 flex items-center justify-between gap-4 transition-all ${
                    sunActivated
                      ? 'bg-amber-400 text-stone-950 border-amber-600'
                      : watered
                      ? 'bg-white hover:bg-amber-50 text-amber-950 border-amber-400 animate-pulse'
                      : 'bg-stone-100 text-stone-400 border-stone-300 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3 text-left">
                    <Sun className="w-10 h-10 shrink-0" />
                    <div>
                      <p className="text-base font-extrabold">
                        2. Chamar o Sol Dourado
                      </p>
                      <p className="text-xs font-bold opacity-85">
                        {sunActivated
                          ? 'Plantas crescidas com energia solar!'
                          : 'Toque depois de regar'}
                      </p>
                    </div>
                  </div>
                  {sunActivated && (
                    <CheckCircle2 className="w-7 h-7 shrink-0" />
                  )}
                </motion.button>
              </div>

              {phase1Ready && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      recordMiniGamePhaseCompleted(
                        'game-plantar-colher-cozinhar',
                        1,
                        15
                      );
                      setPhase(2);
                      speak(
                        'Figurinha Semeador dos Três Canteiros salva no Álbum! Fase 2: Hora da Colheita! Coloque os vegetais frescos na Cesta e as folhas secas na Composteira!'
                      );
                    }}
                    className="px-6 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    Salvar Figurinha #06 & Avançar para Colheita (+15 Sementes)
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* FASE 2: COLHER & COMPOSTAR */}
          {phase === 2 && (
            <motion.div
              key="phase-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-emerald-800 uppercase">
                    Fase 2 de 3 · Colheita & Composteira
                  </p>
                  <h4 className="text-lg font-extrabold text-stone-900">
                    {phase2Hint}
                  </h4>
                </div>
                <span className="text-xs font-mono font-extrabold text-emerald-900 shrink-0">
                  Separados: {harvestItems.filter((i) => i.sorted).length} /{' '}
                  {harvestItems.length}
                </span>
              </div>

              {/* Unsorted Items Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {harvestItems.map((item) => {
                  const isSelected = selectedHarvestId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={item.sorted}
                      onClick={() => {
                        setSelectedHarvestId(item.id);
                        speak(item.label);
                      }}
                      className={`p-4 rounded-2xl border-4 text-left transition-all flex flex-col justify-between gap-2 ${
                        item.sorted
                          ? 'bg-emerald-100/80 border-emerald-400 text-emerald-900 opacity-60'
                          : isSelected
                          ? 'bg-amber-300 border-amber-600 text-stone-950 scale-105 shadow-xs'
                          : 'bg-white border-stone-200 text-stone-800 hover:bg-amber-50'
                      }`}
                    >
                      <span className="text-sm font-extrabold">
                        {item.label}
                      </span>
                      <span className="text-[11px] font-bold">
                        {item.sorted
                          ? '✓ Já guardado!'
                          : isSelected
                          ? 'Selecionado! Escolha abaixo ↓'
                          : 'Toque para pegar'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 2 Big Destination Containers: Harvest Basket vs Compost Bin */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  disabled={phase2Ready}
                  onClick={() => handleSortDestination('basket')}
                  className="p-6 rounded-3xl bg-amber-100 hover:bg-amber-200 border-4 border-amber-500 text-amber-950 flex items-center gap-4 text-left transition-colors"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shrink-0">
                    <ShoppingBasket className="w-9 h-9 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold">
                      Guardar na Cesta da Colheita
                    </p>
                    <p className="text-xs font-bold opacity-80">
                      Para os alimentos frescos que vamos cozinhar!
                    </p>
                  </div>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  disabled={phase2Ready}
                  onClick={() => handleSortDestination('compost')}
                  className="p-6 rounded-3xl bg-emerald-100 hover:bg-emerald-200 border-4 border-emerald-600 text-emerald-950 flex items-center gap-4 text-left transition-colors"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shrink-0">
                    <Recycle className="w-9 h-9 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold">
                      Levar para a Composteira Viva
                    </p>
                    <p className="text-xs font-bold opacity-80">
                      Para folhas secas e cascas virarem adubo de minhoca!
                    </p>
                  </div>
                </motion.button>
              </div>

              {phase2Ready && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      recordMiniGamePhaseCompleted(
                        'game-plantar-colher-cozinhar',
                        2,
                        15
                      );
                      rewardGoldenSeeds(15, 'Colher');
                      setPhase(3);
                      speak(
                        'Figurinha Guardião da Cesta da Colheita salva no Álbum! Fase 3: Estamos na Cozinha da Vivilândia! Primeiro lave os vegetais na água limpa e depois monte o prato colorido!'
                      );
                    }}
                    className="px-6 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    Salvar Figurinha #07 & Ir para Cozinha (+15 Sementes)
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* FASE 3: COZINHAR */}
          {phase === 3 && (
            <motion.div
              key="phase-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-orange-800 uppercase">
                    Fase 3 de 3 · Cozinha Experimental da Dra. Vivi
                  </p>
                  <h4 className="text-lg font-extrabold text-stone-900">
                    1º Lave a colheita em água corrente e 2º Monte o Prato Arco-Íris!
                  </h4>
                </div>
                <span className="text-xs font-mono font-extrabold text-emerald-900 shrink-0">
                  Ingredientes no prato: {platedIngredients.length} /{' '}
                  {kitchenIngredients.length}
                </span>
              </div>

              {/* Step 1: Wash Vegetables Button */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setWashedVeggies(true);
                  playSound('water');
                  speak(
                    'Chuá, chuá! Lavamos muito bem o tomate, a cenoura e a alface com água limpa! Agora toque nos ingredientes para montar o prato!'
                  );
                }}
                className={`w-full p-5 rounded-3xl border-4 flex items-center justify-between gap-4 transition-all ${
                  washedVeggies
                    ? 'bg-sky-500 text-white border-sky-700'
                    : 'bg-white hover:bg-sky-50 text-sky-950 border-sky-400 animate-pulse'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <Droplets className="w-9 h-9 shrink-0" />
                  <div>
                    <p className="text-base font-extrabold">
                      Passo 1: Lavar os Vegetais na Água Limpa
                    </p>
                    <p className="text-xs font-bold opacity-85">
                      {washedVeggies
                        ? 'Vegetais limpinhos e brilhando!'
                        : 'Toque aqui para lavar antes de cozinhar'}
                    </p>
                  </div>
                </div>
                {washedVeggies && <CheckCircle2 className="w-7 h-7 shrink-0" />}
              </motion.button>

              {/* Step 2: Assemble Colorful Plate */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {kitchenIngredients.map((ing) => {
                  const added = platedIngredients.includes(ing.id);
                  return (
                    <motion.button
                      key={ing.id}
                      type="button"
                      disabled={!washedVeggies || added}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        const next = [...platedIngredients, ing.id];
                        setPlatedIngredients(next);
                        playSound('magic');
                        speak(ing.spoken);
                      }}
                      className={`p-5 rounded-3xl border-4 text-left flex items-center justify-between gap-3 transition-all ${
                        added
                          ? 'bg-emerald-700 text-white border-emerald-900'
                          : washedVeggies
                          ? 'bg-white hover:bg-amber-50 text-stone-900 border-amber-400'
                          : 'bg-stone-100 text-stone-400 border-stone-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Utensils className="w-6 h-6 shrink-0" />
                        <div>
                          <p className="text-base font-extrabold">
                            {ing.label}
                          </p>
                          <p className="text-xs font-bold opacity-80">
                            {added
                              ? 'Já está no prato!'
                              : 'Toque para colocar no prato'}
                          </p>
                        </div>
                      </div>
                      {added && <CheckCircle2 className="w-6 h-6 shrink-0" />}
                    </motion.button>
                  );
                })}
              </div>

              {phase3Ready && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('fanfare');
                      recordMiniGamePhaseCompleted(
                        'game-plantar-colher-cozinhar',
                        3,
                        30
                      );
                      rewardGoldenSeeds(30, 'Cozinhar');
                      setPhase(4);
                      speak(
                        `Parabéns, ${activeChild.name}! A Professora Doutora Vivi Pretz está muito orgulhosa de você! Suas 3 figurinhas do jogo foram coladas no Álbum e você preparou um prato colorido e saudável!`
                      );
                    }}
                    className="px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-5 h-5" />
                    Colar Medalha #08 no Álbum (+30 Sementes)
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* FASE 4: MEDALHA DE VITÓRIA */}
          {phase === 4 && (
            <motion.div
              key="phase-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 px-4 text-center space-y-5"
            >
              <div className="w-24 h-24 rounded-3xl bg-amber-300 border-4 border-amber-500 flex items-center justify-center mx-auto shadow-md">
                <Award className="w-14 h-14 text-amber-900" />
              </div>

              <div className="space-y-2 max-w-lg mx-auto">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Medalha Conquistada · Plantar, Colher e Cozinhar
                </p>
                <h4
                  className="text-3xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Parabéns, Chef & Guardião {activeChild.name}!
                </h4>
                <p className="text-sm md:text-base text-stone-700 font-medium leading-relaxed">
                  “Você cuidou da terra com carinho, alimentou as minhocas da composteira e preparou uma salada arco-íris cheia de saúde!” — <strong>Prof.ª Dra. Vivi Pretz</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetGame}
                  className="px-5 py-3.5 rounded-2xl border-2 border-emerald-700 text-emerald-900 hover:bg-emerald-50 font-extrabold text-xs flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  Brincar Novamente
                </button>

                {onComplete && (
                  <button
                    type="button"
                    onClick={onComplete}
                    className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    {isEmbeddedInBook
                      ? 'Voltar para o Livro e Continuar História'
                      : 'Concluir Missão'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
