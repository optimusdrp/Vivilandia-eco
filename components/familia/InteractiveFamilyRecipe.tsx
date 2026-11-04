'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChefHat,
  ShieldAlert,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  Clock,
  Users,
  BookOpen,
  Gamepad2,
  Lock,
  Unlock,
  ArrowLeft,
  ArrowRight,
  Award,
  Heart,
  Utensils,
  Sprout,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { canAccessContent } from '@/types/vivilandia';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import {
  INTERACTIVE_FAMILY_RECIPES,
  InteractiveFamilyRecipe as InteractiveFamilyRecipeType,
} from '@/lib/pedagogical-kitchen-bncc-data';

interface InteractiveFamilyRecipeProps {
  initialRecipeId?: string;
  isChildView?: boolean;
  onRequestParentalUpgrade?: (lockedTitle: string) => void;
}

export function InteractiveFamilyRecipe({
  initialRecipeId,
  isChildView = false,
  onRequestParentalUpgrade,
}: InteractiveFamilyRecipeProps) {
  const {
    activeChild,
    family,
    familySubscription,
    rewardGoldenSeeds,
    updateFamilySubscription,
  } = useVivilandia();
  const { speak, stop, playSound, isMuted, toggleMute } = useVivilandiaAudio();

  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(
    initialRecipeId || INTERACTIVE_FAMILY_RECIPES[0].id
  );
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [completedStepKeys, setCompletedStepKeys] = useState<
    Record<string, boolean>
  >({});
  const [tastedRecipes, setTastedRecipes] = useState<Record<string, boolean>>(
    {}
  );
  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(
    null
  );

  const selectedRecipe: InteractiveFamilyRecipeType =
    INTERACTIVE_FAMILY_RECIPES.find((r) => r.id === selectedRecipeId) ||
    INTERACTIVE_FAMILY_RECIPES[0];

  const isRecipeUnlocked = (recipe: InteractiveFamilyRecipeType) =>
    canAccessContent(
      familySubscription,
      recipe.accessType,
      family.purchasedItemIds,
      recipe.unlockedBySource.itemId
    );

  const currentStep =
    selectedRecipe.steps[activeStepIndex] || selectedRecipe.steps[0];

  const stepKey = `${selectedRecipe.id}-step-${currentStep.stepNumber}`;
  const isCurrentStepDone = Boolean(completedStepKeys[stepKey]);

  const handleSelectRecipe = (recipe: InteractiveFamilyRecipeType) => {
    const unlocked = isRecipeUnlocked(recipe);
    if (!unlocked) {
      playSound('error');
      speak(
        `A receita ${recipe.title} faz parte do livro ou jogo completo para assinantes Vivilândia. Peça ajuda a um adulto!`
      );
      if (onRequestParentalUpgrade) {
        onRequestParentalUpgrade(`Receita em Família: ${recipe.title}`);
      }
      return;
    }

    stop();
    playSound('magic');
    setSelectedRecipeId(recipe.id);
    setActiveStepIndex(0);
    setCelebrationMessage(null);
    speak(
      `Receita selecionada: ${recipe.title}. Vamos cozinhar juntos em família!`
    );
  };

  const handleNarrateCurrentStep = () => {
    playSound('magic');
    speak(
      `${currentStep.littleChefMission.spokenNarrationForChild} Enquanto isso, a missão do adulto guardião é: ${currentStep.adultGuardianMission.actionTitle}.`
    );
  };

  const handleCompleteCurrentStep = () => {
    setCompletedStepKeys((prev) => ({ ...prev, [stepKey]: true }));
    playSound('sprout');
    rewardGoldenSeeds(5, 'Cozinhar');

    if (activeStepIndex < selectedRecipe.steps.length - 1) {
      const nextIdx = activeStepIndex + 1;
      setActiveStepIndex(nextIdx);
      const nextStep = selectedRecipe.steps[nextIdx];
      speak(
        `Muito bem, Pequeno Chef! Passo ${currentStep.stepNumber} concluído! Agora vamos para o passo ${nextStep.stepNumber}: ${nextStep.title}.`
      );
    } else {
      speak(
        `Parabéns! Vocês terminaram todos os passos da receita ${selectedRecipe.title}! Agora é hora de provar juntos!`
      );
    }
  };

  const handleCelebrateTasting = () => {
    if (tastedRecipes[selectedRecipe.id]) return;
    setTastedRecipes((prev) => ({ ...prev, [selectedRecipe.id]: true }));
    playSound('fanfare');
    rewardGoldenSeeds(selectedRecipe.rewardGoldenSeeds, 'Cozinhar');
    const msg = `Conquista desbloqueada por ${activeChild.name}: "${selectedRecipe.selectivityVictoryBadge}" (+${selectedRecipe.rewardGoldenSeeds} Sementinhas Douradas)!`;
    setCelebrationMessage(msg);
    speak(
      `Que orgulho, ${activeChild.name}! Você preparou e experimentou ${selectedRecipe.featuredFoodName} com sua família e ganhou o selo ${selectedRecipe.selectivityVictoryBadge}!`
    );
  };

  return (
    <section className="rounded-[2rem] bg-white border-4 border-orange-300 shadow-xl p-6 sm:p-8 space-y-8">
      {/* Cabeçalho da Cozinha Pedagógica Interativa */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b-2 border-orange-100 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
              <ChefHat className="w-4 h-4 text-orange-700" />
              Cozinha Pedagógica Interativa · Cozinhando em Família
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
              Metodologia Dra. Vivi Pretz contra Seletividade Alimentar
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-900 leading-tight">
            Do Livro e do Jogo para a Mesa da Família
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Quando <strong>{activeChild.name}</strong> interage com os livros e
            jogos da Vivilândia, desbloqueia receitas reais divididas entre a{' '}
            <strong className="text-emerald-800">
              Missão do Pequeno Chef (Criança)
            </strong>{' '}
            e a{' '}
            <strong className="text-amber-900">
              Missão do Adulto Guardião
            </strong>
            , com narração passo a passo para estimular a experimentação alimentar!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 border-2 transition-colors ${
              isMuted
                ? 'bg-rose-50 text-rose-900 border-rose-300'
                : 'bg-sky-50 text-sky-950 border-sky-300 hover:bg-sky-100'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4" />
                Áudio Silenciado
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-sky-700" />
                Voz do Chef Ativa
              </>
            )}
          </button>
        </div>
      </div>

      {/* Seletor de Receitas Desbloqueadas pelos Livros e Jogos */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-stone-600">
            Receitas Conectadas aos Livros e Jogos ({INTERACTIVE_FAMILY_RECIPES.length})
          </span>
          <span className="text-xs font-semibold text-orange-800">
            Selecione uma receita para iniciar o Modo Passo a Passo Falado:
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {INTERACTIVE_FAMILY_RECIPES.map((recipe) => {
            const unlocked = isRecipeUnlocked(recipe);
            const isSelected = selectedRecipe.id === recipe.id;
            const isTasted = Boolean(tastedRecipes[recipe.id]);

            return (
              <div
                key={recipe.id}
                onClick={() => handleSelectRecipe(recipe)}
                className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-orange-50/90 border-orange-600 shadow-md'
                    : unlocked
                    ? 'bg-stone-50/70 border-stone-200 hover:border-orange-400'
                    : 'bg-stone-100/80 border-stone-300 opacity-90'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase flex items-center gap-1 ${
                        unlocked
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-amber-200 text-amber-950'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <Unlock className="w-3 h-3" />
                          {recipe.accessType === 'FREE'
                            ? 'GRATUITA'
                            : 'ASSINANTE'}
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" />
                          ASSINANTES
                        </>
                      )}
                    </span>

                    <span className="text-[11px] font-mono text-stone-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {recipe.prepTimeMinutes} min
                    </span>
                  </div>

                  <h3 className="text-sm font-black text-stone-900 leading-snug">
                    {recipe.title}
                  </h3>

                  <p className="text-[11px] text-stone-600 flex items-center gap-1.5">
                    {recipe.unlockedBySource.sourceType === 'BOOK' ? (
                      <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    ) : (
                      <Gamepad2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    )}
                    <span className="truncate">
                      Origem: {recipe.unlockedBySource.itemTitle}
                    </span>
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-orange-900">
                    +{recipe.rewardGoldenSeeds} Sementinhas
                  </span>
                  {isTasted ? (
                    <span className="text-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Experimentada!
                    </span>
                  ) : (
                    <span className="text-stone-700">
                      {unlocked ? 'Abrir Passo a Passo' : 'Desbloquear'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Painel da Receita Ativa: Ingredientes Sensoriais + Modo Passo a Passo Dividido */}
      {isRecipeUnlocked(selectedRecipe) ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Coluna Esquerda (4 cols): Ficha Sensorial, Ingredientes e Ciência Nutricional */}
          <div className="lg:col-span-4 rounded-3xl bg-[#FAF8F5] border-2 border-stone-200 p-5 space-y-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedRecipe.bnccCodes.map((code) => (
                  <span
                    key={code}
                    className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[10px] font-mono font-bold"
                  >
                    BNCC {code}
                  </span>
                ))}
              </div>
              <h3 className="font-serif text-xl font-black text-stone-900">
                {selectedRecipe.title}
              </h3>
              <p className="text-xs text-stone-600">{selectedRecipe.subtitle}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-stone-700 bg-white p-3 rounded-2xl border border-stone-200">
              <span className="flex items-center gap-1.5 font-bold">
                <Clock className="w-4 h-4 text-orange-600" />
                {selectedRecipe.prepTimeMinutes} min
              </span>
              <span className="flex items-center gap-1.5 font-bold">
                <Users className="w-4 h-4 text-emerald-700" />
                {selectedRecipe.servings}
              </span>
            </div>

            {/* Lista de Ingredientes com Descoberta Sensorial */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-black uppercase tracking-wider text-stone-700">
                Ingredientes & Texturas para Explorar:
              </h4>
              <ul className="space-y-2">
                {selectedRecipe.ingredients.map((ing, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-2xl bg-white border border-stone-200 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-stone-900">
                      <span>{ing.name}</span>
                      <span className="text-orange-800 font-mono shrink-0">
                        {ing.amount}
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-800 font-medium">
                      ✨ Sensorial: {ing.sensoryNote}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Curiosidade Científica da Dra. Vivi Pretz */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1 text-xs">
              <p className="font-black text-emerald-950 flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-700" />
                Nutrição & Ciência (Dra. Vivi Pretz):
              </p>
              <p className="text-stone-700 leading-relaxed">
                {selectedRecipe.nutritionalScienceFact}
              </p>
            </div>
          </div>

          {/* Coluna Direita (8 cols): Modo Passo a Passo Dividido (Pequeno Chef vs. Adulto Guardião) */}
          <div className="lg:col-span-8 rounded-3xl bg-gradient-to-b from-orange-50/70 via-white to-amber-50/50 border-3 border-orange-300 p-6 space-y-6">
            {/* Barra de Progresso dos Passos */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-orange-200 pb-4">
              <div className="flex items-center gap-2">
                {selectedRecipe.steps.map((st, idx) => {
                  const done = Boolean(
                    completedStepKeys[
                      `${selectedRecipe.id}-step-${st.stepNumber}`
                    ]
                  );
                  const active = idx === activeStepIndex;
                  return (
                    <button
                      key={st.stepNumber}
                      type="button"
                      onClick={() => {
                        setActiveStepIndex(idx);
                        playSound('sprout');
                      }}
                      className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-1.5 ${
                        active
                          ? 'bg-orange-600 text-white shadow-sm scale-105'
                          : done
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-orange-300'
                      }`}
                    >
                      {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                      Passo {st.stepNumber}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNarrateCurrentStep}
                className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs sm:text-sm font-black flex items-center gap-2 shadow-sm transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                Ouvir Passo {currentStep.stepNumber} em Voz Alta
              </button>
            </div>

            {/* Título do Passo Atual */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedRecipe.id}-step-${currentStep.stepNumber}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-orange-800">
                      Etapa {currentStep.stepNumber} de{' '}
                      {selectedRecipe.steps.length} • ~
                      {currentStep.durationMinutes} minutos
                    </span>
                    <h4 className="font-serif text-2xl font-black text-stone-900">
                      {currentStep.title}
                    </h4>
                  </div>
                  {isCurrentStepDone && (
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      Passo Concluído!
                    </span>
                  )}
                </div>

                {/* DIVISÃO VISUAL LADO A LADO: MISSÃO DO PEQUENO CHEF vs. MISSÃO DO ADULTO GUARDIÃO */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                  {/* Card 1: Missão do Pequeno Chef (Criança) */}
                  <div className="rounded-3xl bg-emerald-50/90 border-3 border-emerald-400 p-5 flex flex-col justify-between space-y-4 shadow-sm">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                          <ChefHat className="w-4 h-4 text-amber-300" />
                          Missão do Pequeno Chef ({activeChild.name})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            playSound('magic');
                            speak(
                              currentStep.littleChefMission
                                .spokenNarrationForChild
                            );
                          }}
                          className="p-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300"
                          title="Narrar para a criança"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <h5 className="font-serif text-lg font-black text-emerald-950 leading-snug">
                        {currentStep.littleChefMission.actionTitle}
                      </h5>

                      <p className="text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
                        {currentStep.littleChefMission.detailedInstruction}
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/90 border border-emerald-200 text-xs text-emerald-950">
                      <strong className="block text-emerald-800 mb-0.5">
                        🖐️ Descoberta Sensorial da Criança:
                      </strong>
                      {currentStep.littleChefMission.sensoryDiscovery}
                    </div>
                  </div>

                  {/* Card 2: Missão do Adulto Guardião (Pais / Responsáveis) */}
                  <div className="rounded-3xl bg-amber-50/90 border-3 border-amber-300 p-5 flex flex-col justify-between space-y-4 shadow-sm">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-stone-800 text-amber-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4 text-amber-400" />
                          Missão do Adulto Guardião
                        </span>
                      </div>

                      <h5 className="font-serif text-lg font-black text-stone-900 leading-snug">
                        {currentStep.adultGuardianMission.actionTitle}
                      </h5>

                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                        {currentStep.adultGuardianMission.detailedInstruction}
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/90 border border-amber-300 text-xs text-amber-950">
                      <strong className="block text-amber-900 mb-0.5">
                        ⚠️ Segurança na Cozinha (Faca / Fogo / Elétricos):
                      </strong>
                      {currentStep.adultGuardianMission.safetyAlert}
                    </div>
                  </div>
                </div>

                {/* Dica Científica contra Seletividade Alimentar neste Passo */}
                <div className="p-4 rounded-2xl bg-white border-2 border-orange-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <p className="font-black text-orange-950 uppercase tracking-wider">
                      Dica para Vencer a Seletividade Alimentar (Dra. Vivi Pretz):
                    </p>
                    <p className="text-stone-700 leading-relaxed font-medium">
                      {currentStep.foodSelectivityTip}
                    </p>
                  </div>
                </div>

                {/* Controles de Navegação entre os Passos + Botão de Degustação */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={activeStepIndex === 0}
                    onClick={() =>
                      setActiveStepIndex((prev) => Math.max(0, prev - 1))
                    }
                    className="px-4 py-2.5 rounded-2xl border-2 border-stone-200 bg-white hover:bg-stone-50 disabled:opacity-40 text-xs font-bold text-stone-700 flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Passo Anterior
                  </button>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCompleteCurrentStep}
                      className="px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-black flex items-center gap-2 shadow-md transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-300" />
                      {activeStepIndex < selectedRecipe.steps.length - 1
                        ? `Concluir Passo ${currentStep.stepNumber} & Avançar (+5 Sementinhas)`
                        : 'Concluir Preparo da Receita!'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Card Final: Desafio "Experimentei o que Ajudei a Preparar!" */}
            <div className="pt-4 border-t-2 border-orange-200">
              <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-100 via-orange-100 to-emerald-100 border-2 border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-orange-900 flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5" />
                    Momento da Mordidinha Curiosa
                  </span>
                  <h5 className="font-serif text-lg font-black text-stone-900">
                    {activeChild.name} experimentou o prato que ajudou a preparar?
                  </h5>
                  <p className="text-xs text-stone-700">
                    Conquiste o selo{' '}
                    <strong>&ldquo;{selectedRecipe.selectivityVictoryBadge}&rdquo;</strong>{' '}
                    e receba +{selectedRecipe.rewardGoldenSeeds} Sementinhas
                    Douradas!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCelebrateTasting}
                  disabled={Boolean(tastedRecipes[selectedRecipe.id])}
                  className={`px-5 py-3.5 rounded-2xl text-xs font-black flex items-center gap-2 shrink-0 shadow-md transition-all ${
                    tastedRecipes[selectedRecipe.id]
                      ? 'bg-emerald-800 text-white'
                      : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                  }`}
                >
                  <Award className="w-5 h-5" />
                  {tastedRecipes[selectedRecipe.id]
                    ? `Selo "${selectedRecipe.selectivityVictoryBadge}" Conquistado!`
                    : `Sim! Experimentamos Juntos (+${selectedRecipe.rewardGoldenSeeds} Sementinhas)`}
                </button>
              </div>

              {celebrationMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 p-3.5 rounded-2xl bg-emerald-800 text-white text-xs font-black flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{celebrationMessage}</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Caso a receita selecionada seja PAID e a família esteja no plano FREE */
        <div className="rounded-3xl bg-amber-50 border-3 border-amber-300 p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-200 text-amber-950 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="font-serif text-2xl font-black text-stone-900">
            Receita Exclusiva para Assinantes: {selectedRecipe.title}
          </h3>
          <p className="text-sm text-stone-700 max-w-xl mx-auto">
            Esta receita passo a passo faz parte do acervo completo Vivilândia
            (Planos Mensal e Anual). Desbloqueie todas as receitas da Cozinha
            Pedagógica da Dra. Vivi Pretz!
          </p>
          {!isChildView && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => updateFamilySubscription('ANNUAL', 'ACTIVE')}
                className="px-5 py-3 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-black"
              >
                Ativar Plano Anual (-20%) e Liberar Todas as Receitas
              </button>
              <button
                type="button"
                onClick={() => updateFamilySubscription('MONTHLY', 'ACTIVE')}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black"
              >
                Ativar Plano Mensal
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
