'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sprout,
  Sun,
  CloudRain,
  Cloud,
  Droplets,
  Sparkles,
  Volume2,
  CheckCircle2,
  Lock,
  Plus,
  ChefHat,
  Award,
  Calendar,
  BookOpen,
  Heart,
  Flower2,
  MessageSquarePlus,
  Check,
  Crown,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import { useRealGardenStore } from '@/lib/real-garden-store';
import {
  RealPlantSpecies,
  RealWeatherCondition,
} from '@/types/real-garden';

interface RealGardenTrackerProps {
  onRequestParentalUpgrade?: (lockedFeatureTitle: string) => void;
}

const DISCOVERY_PRESETS_BY_STAGE: Record<1 | 2 | 3 | 4, string[]> = {
  1: [
    'Coloquei minha sementinha no vasinho e molhei com carinho!',
    'A semente está quentinha dormindo no algodão/terra úmida!',
    'Escolhi o cantinho mais iluminado da janela para o meu vasinho!',
  ],
  2: [
    'A casquinha abriu e apontou uma raiz branquinha!',
    'Nasceu o primeiro brotinho verde procurando a luz!',
    'Toquei na terra fofinha e vi o caule começando a subir!',
  ],
  3: [
    'As folhinhas solares abriram bem verdinhas hoje!',
    'Minha plantinha cresceu bastante e sentiu o perfume da manhã!',
    'Contei novas folhas verdes tomando sol na janela!',
  ],
  4: [
    'Minha plantinha chegou na hora de colher e cozinhar em família!',
    'Colhemos juntos com cuidado e levamos para lavar na cozinha!',
    'Hora de preparar a receita especial da Dra. Vivi Pretz!',
  ],
};

export function RealGardenTracker({
  onRequestParentalUpgrade,
}: RealGardenTrackerProps) {
  const {
    activeChild,
    familySubscription,
    rewardGoldenSeeds,
  } = useVivilandia();
  const { speak, playSound } = useVivilandiaAudio();
  const {
    speciesCatalog,
    gardens,
    createNewRealPot,
    addDailyCheckIn,
    addParentNoteToLog,
    completeCookingMissionAndCertificate,
  } = useRealGardenStore(activeChild.id);

  const isSubscriber =
    (familySubscription.billingCycle === 'MONTHLY' ||
      familySubscription.billingCycle === 'ANNUAL') &&
    familySubscription.status === 'ACTIVE';

  const [selectedPotId, setSelectedPotId] = useState<string>('');
  const [showNewPotModal, setShowNewPotModal] = useState(false);
  const [newPotSpeciesId, setNewPotSpeciesId] = useState<string>(
    'feijao-magico-algodao'
  );
  const [newPotNickname, setNewPotNickname] = useState<string>('');

  // Estados do Check-in Diário Interativo
  const [weatherOnWindow, setWeatherOnWindow] =
    useState<RealWeatherCondition>('SUNNY');
  const [wateredToday, setWateredToday] = useState<boolean | null>(true);
  const [sunlightToday, setSunlightToday] = useState<boolean | null>(true);
  const [observedStage, setObservedStage] = useState<1 | 2 | 3 | 4 | null>(null);
  const [customDiscoveryText, setCustomDiscoveryText] = useState<string>('');
  const [parentQuickNote, setParentQuickNote] = useState<string>('');
  const [checkInSuccessBanner, setCheckInSuccessBanner] = useState<string | null>(
    null
  );

  // Estado para edição rápida de nota dos pais no histórico
  const [editingLogId, setEditingLogId] = useState<string | null>(null);
  const [editingParentNoteText, setEditingParentNoteText] =
    useState<string>('');

  // Modal do Certificado Guardião da Terra
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const activePot =
    gardens.find((g) => g.potId === selectedPotId) || gardens[0];

  const activeSpecies: RealPlantSpecies =
    speciesCatalog.find((s) => s.id === activePot?.speciesId) ||
    speciesCatalog[0];

  const effectiveObservedStage: 1 | 2 | 3 | 4 =
    observedStage ?? activePot?.currentStageNumber ?? 1;

  const currentStageData =
    activeSpecies.stages.find(
      (st) => st.stageNumber === (activePot?.currentStageNumber ?? 1)
    ) || activeSpecies.stages[0];

  const handleOpenNewPotCreator = () => {
    // Regra de Negócio #4: Usuários no plano FREE podem cultivar 1 vasinho ativo por vez
    if (!isSubscriber && gardens.length >= 1) {
      playSound('error');
      const msg =
        'No Plano Gratuito você pode cultivar 1 vasinho vivo por vez! Peça ajuda a um adulto para assinar o Plano Mensal ou Anual e liberar a horta completa!';
      speak(msg);
      if (onRequestParentalUpgrade) {
        onRequestParentalUpgrade(
          'Horta Phygital Completa (Múltiplos Vasinhos Reais)'
        );
      }
      return;
    }

    playSound('magic');
    setNewPotSpeciesId(speciesCatalog[0].id);
    setNewPotNickname('');
    setShowNewPotModal(true);
  };

  const handleSelectSpeciesForNewPot = (species: RealPlantSpecies) => {
    if (species.accessType === 'PAID' && !isSubscriber) {
      playSound('error');
      speak(
        `O cultivo de ${species.name} faz parte da Horta Completa para assinantes Mensal ou Anual. Peça ajuda a um adulto!`
      );
      if (onRequestParentalUpgrade) {
        onRequestParentalUpgrade(`Cultivo Real: ${species.name}`);
      }
      return;
    }
    playSound('sprout');
    setNewPotSpeciesId(species.id);
    speak(`${species.name}. ${species.subtitle}`);
  };

  const handleConfirmCreatePot = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenSpecies =
      speciesCatalog.find((s) => s.id === newPotSpeciesId) || speciesCatalog[0];
    const defaultName = `${chosenSpecies.name} de ${activeChild.name}`;
    const created = createNewRealPot(
      chosenSpecies.id,
      newPotNickname.trim() || defaultName
    );
    setSelectedPotId(created.potId);
    setObservedStage(1);
    setShowNewPotModal(false);
    playSound('fanfare');
    rewardGoldenSeeds(15, 'Plantar');
    speak(
      `Parabéns! Seu novo vasinho vivo de ${chosenSpecies.name} começou! Você ganhou 15 Sementinhas Douradas!`
    );
  };

  const handleSaveDailyCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePot) return;

    const stageToRecord = effectiveObservedStage;
    const defaultDiscovery =
      customDiscoveryText.trim() ||
      DISCOVERY_PRESETS_BY_STAGE[stageToRecord][0];

    addDailyCheckIn(activePot.potId, {
      weatherOnWindow,
      wateredRealPot: Boolean(wateredToday),
      tookSunlight: Boolean(sunlightToday),
      observedStageNumber: stageToRecord,
      childDiscoveryText: defaultDiscovery,
      parentObservationNote: parentQuickNote.trim() || undefined,
    });

    playSound('fanfare');
    rewardGoldenSeeds(20, 'Plantar');
    const feedback = `Check-in do Dia salvo no Diário de ${activeChild.name}! +20 Sementinhas Douradas!`;
    setCheckInSuccessBanner(feedback);
    speak(
      `Muito bem, ${activeChild.name}! Você cuidou da sua plantinha de verdade hoje e ganhou vinte sementinhas douradas!`
    );
    setCustomDiscoveryText('');
    setParentQuickNote('');
    setTimeout(() => setCheckInSuccessBanner(null), 6000);
  };

  const handleCompleteCookingMission = () => {
    if (!activePot) return;
    if (!isSubscriber) {
      playSound('error');
      speak(
        'As Missões Culinárias Pós-Colheita e o Certificado Guardião da Terra são exclusivos dos Planos Mensal e Anual! Peça ajuda a um adulto!'
      );
      if (onRequestParentalUpgrade) {
        onRequestParentalUpgrade(
          'Missão Culinária Pós-Colheita & Certificado Guardião da Terra'
        );
      }
      return;
    }

    playSound('fanfare');
    completeCookingMissionAndCertificate(activePot.potId);
    rewardGoldenSeeds(30, 'Cozinhar');
    speak(
      `Parabéns, Guardião da Terra ${activeChild.name}! Você colheu, cozinhou em família e conquistou seu Certificado Oficial da Dra. Vivi Pretz!`
    );
    setShowCertificateModal(true);
  };

  const handleSaveParentNote = (logId: string) => {
    if (!activePot) return;
    addParentNoteToLog(activePot.potId, logId, editingParentNoteText);
    setEditingLogId(null);
    setEditingParentNoteText('');
    playSound('success');
  };

  return (
    <div className="space-y-8">
      {/* Cabeçalho Encantado do Meu Vasinho Vivo */}
      <div className="bg-white/95 rounded-[2rem] border-4 border-emerald-400 shadow-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-700" />
                Diário Phygital de Plantio Real em Casa
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${
                  isSubscriber
                    ? 'bg-amber-300 text-stone-950'
                    : 'bg-stone-200 text-stone-800'
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                {isSubscriber
                  ? `Horta Completa Liberada (${
                      familySubscription.billingCycle === 'ANNUAL'
                        ? 'Plano Anual'
                        : 'Plano Mensal'
                    })`
                  : 'Plano Explorador Gratuito (1 Vasinho Ativo)'}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl font-black text-stone-900 leading-tight">
              Meu Vasinho Vivo: Da Semente na Janela ao Prato!
            </h2>
            <p className="text-sm sm:text-base text-stone-700 font-medium leading-relaxed">
              Plante uma semente de verdade em casa com sua família e conte todos os
              dias para a Dra. Vivi Pretz como está o clima na janela, se você deu
              água e como a sua plantinha real está crescendo!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                speak(
                  `Bem-vindo ao Meu Vasinho Vivo, ${activeChild.name}! Aqui você cuida da plantinha de verdade que você plantou em casa! Hoje ela está no estágio ${currentStageData.dayMilestoneLabel}: ${currentStageData.title}.`
                )
              }
              className="px-4 py-3 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-xs sm:text-sm font-black flex items-center gap-2 border-2 border-sky-300 transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-5 h-5 text-sky-700" />
              Ouvir Explicação da Dra. Vivi
            </button>

            <button
              type="button"
              onClick={handleOpenNewPotCreator}
              className="px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-black flex items-center gap-2 shadow-md transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-5 h-5" />
              Plantar Novo Vasinho em Casa
            </button>
          </div>
        </div>

        {/* Seletor de Vasinhos Ativos + Vitrine de Cultivos Reais */}
        <div className="mt-6 pt-6 border-t-2 border-stone-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-stone-600">
              Meus Vasinhos Reais em Casa ({gardens.length}{' '}
              {!isSubscriber ? 'de 1 no Plano Gratuito' : 'ativos'})
            </span>
            <span className="text-xs font-bold text-emerald-800">
              Toque em uma planta do catálogo abaixo para conhecer ou iniciar o cultivo:
            </span>
          </div>

          {/* Lista de Vasinhos Ativos da Criança */}
          <div className="flex flex-wrap items-center gap-3">
            {gardens.map((pot) => {
              const sp =
                speciesCatalog.find((s) => s.id === pot.speciesId) ||
                speciesCatalog[0];
              const isSelected = pot.potId === activePot?.potId;
              return (
                <button
                  key={pot.potId}
                  type="button"
                  onClick={() => {
                    setSelectedPotId(pot.potId);
                    setObservedStage(pot.currentStageNumber);
                    playSound('sprout');
                    speak(
                      `Vasinho ${pot.customPotNickname}, estágio ${pot.currentStageNumber} de 4.`
                    );
                  }}
                  className={`px-4 py-3 rounded-2xl border-3 text-left transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'bg-emerald-800 border-emerald-950 text-white shadow-md'
                      : 'bg-emerald-50/80 border-emerald-200 text-stone-900 hover:border-emerald-400'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-emerald-700 text-white'
                    }`}
                  >
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-black leading-tight">
                      {pot.customPotNickname}
                    </p>
                    <p
                      className={`text-xs font-bold ${
                        isSelected ? 'text-emerald-200' : 'text-stone-600'
                      }`}
                    >
                      {sp.name} • Estágio {pot.currentStageNumber}/4 ({pot.checkInLogs.length}{' '}
                      registros)
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Catálogo Rápido das 5 Espécies Reais (Feijão FREE + 4 Espécies Assinantes) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
            {speciesCatalog.map((species) => {
              const isLocked = species.accessType === 'PAID' && !isSubscriber;
              const isCurrentSpecies = activeSpecies.id === species.id;

              return (
                <div
                  key={species.id}
                  onClick={() => {
                    if (isLocked) {
                      handleSelectSpeciesForNewPot(species);
                    } else {
                      const existingPot = gardens.find(
                        (g) => g.speciesId === species.id
                      );
                      if (existingPot) {
                        setSelectedPotId(existingPot.potId);
                        setObservedStage(existingPot.currentStageNumber);
                        playSound('sprout');
                        speak(`Mostrando seu vasinho de ${species.name}!`);
                      } else {
                        setNewPotSpeciesId(species.id);
                        setNewPotNickname('');
                        setShowNewPotModal(true);
                      }
                    }
                  }}
                  className={`cursor-pointer p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-2 ${
                    isCurrentSpecies
                      ? 'bg-amber-50 border-emerald-600 shadow-sm'
                      : isLocked
                      ? 'bg-stone-100/90 border-stone-300 opacity-90 hover:border-amber-400'
                      : 'bg-white border-stone-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                          species.accessType === 'FREE'
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-amber-200 text-amber-950'
                        }`}
                      >
                        {species.accessType === 'FREE'
                          ? 'GRATUITO'
                          : 'ASSINANTES'}
                      </span>
                      {isLocked ? (
                        <Lock className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                      ) : (
                        <Sprout className="w-4 h-4 text-emerald-700 shrink-0" />
                      )}
                    </div>
                    <h3 className="text-xs font-black text-stone-900 leading-snug">
                      {species.name}
                    </h3>
                    <p className="text-[11px] text-stone-600 line-clamp-2">
                      {species.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-stone-200/70 flex items-center justify-between text-[11px] font-bold">
                    <span className="text-stone-500">
                      ~{species.estimatedDaysToHarvest} dias
                    </span>
                    <span
                      className={
                        isLocked ? 'text-amber-900 font-black' : 'text-emerald-800'
                      }
                    >
                      {isCurrentSpecies
                        ? 'Ativo'
                        : isLocked
                        ? 'Desbloquear'
                        : 'Plantar'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Área Principal em 12 Colunas: Ilustração Viva + Linha do Tempo (Esquerda) e Check-in Diário com Áudio (Direita) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COLUNA ESQUERDA (7 COLUNAS): PALCO VISUAL DO VASINHO VIVO + LINHA DO TEMPO VIVA */}
        <div className="lg:col-span-7 bg-white/95 rounded-[2rem] border-4 border-amber-300 shadow-lg p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-800 block">
                {activeSpecies.name} ({activeSpecies.scientificName})
              </span>
              <h3 className="font-serif text-2xl font-black text-stone-900">
                {activePot?.customPotNickname}
              </h3>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-black">
              Iniciado em {activePot?.startedAt}
            </span>
          </div>

          {/* Ilustração Dinâmica do Vasinho na Janela mudando conforme o estágio */}
          <div className="relative rounded-3xl overflow-hidden border-4 border-sky-200 bg-gradient-to-b from-sky-200 via-sky-50 to-amber-100 p-6 min-h-[290px] flex flex-col justify-between">
            {/* Clima na Janela no Topo da Ilustração */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 shadow-xs text-xs font-black text-stone-800">
                {weatherOnWindow === 'SUNNY' && (
                  <>
                    <Sun className="w-4 h-4 text-amber-500" />
                    Janela Ensolarada
                  </>
                )}
                {weatherOnWindow === 'RAINY' && (
                  <>
                    <CloudRain className="w-4 h-4 text-sky-600" />
                    Chuvinha na Janela
                  </>
                )}
                {weatherOnWindow === 'CLOUDY' && (
                  <>
                    <Cloud className="w-4 h-4 text-stone-500" />
                    Dia Nublado e Fresquinho
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('magic');
                  speak(
                    `${currentStageData.dayMilestoneLabel}. ${currentStageData.title}. ${currentStageData.childObservationPrompt} Curiosidade científica da Doutora Vivi: ${currentStageData.scientificExplanation}`
                  );
                }}
                className="px-3.5 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                Ouvir Estágio Atual
              </button>
            </div>

            {/* Centro Visual: Vaso de Barro / Potinho de Algodão + Planta Evoluindo */}
            <div className="my-4 flex flex-col items-center justify-center z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePot?.potId}-stage-${activePot?.currentStageNumber}`}
                  initial={{ scale: 0.75, opacity: 0, y: 15 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.75, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="flex flex-col items-center"
                >
                  {/* Copa / Parte Aérea da Planta conforme estágio 1 a 4 */}
                  <div className="relative flex flex-col items-center">
                    {activePot?.currentStageNumber === 1 && (
                      <div className="w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center shadow-md mb-1">
                        <Sparkles className="w-9 h-9 text-amber-600" />
                      </div>
                    )}

                    {activePot?.currentStageNumber === 2 && (
                      <div className="w-24 h-24 rounded-full bg-emerald-100 border-4 border-emerald-500 flex items-center justify-center shadow-md mb-1">
                        <Sprout className="w-12 h-12 text-emerald-700" />
                      </div>
                    )}

                    {activePot?.currentStageNumber === 3 && (
                      <div className="w-28 h-28 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center shadow-lg mb-1">
                        <Flower2 className="w-14 h-14 text-white" />
                      </div>
                    )}

                    {activePot?.currentStageNumber === 4 && (
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-600 via-teal-600 to-amber-500 border-4 border-white flex flex-col items-center justify-center shadow-xl mb-1 text-white">
                        <Award className="w-14 h-14 text-amber-200" />
                        <span className="text-[10px] font-black uppercase tracking-wider mt-0.5">
                          Pronto!
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Vasinho Físico Representado */}
                  <div className="w-40 h-16 rounded-b-3xl rounded-t-xl bg-gradient-to-b from-[#B45309] to-[#78350F] border-4 border-amber-900 shadow-lg flex flex-col items-center justify-center text-amber-100 px-3">
                    <span className="text-[11px] font-black uppercase tracking-wider">
                      Estágio {activePot?.currentStageNumber} de 4
                    </span>
                    <span className="text-xs font-bold truncate max-w-full">
                      {currentStageData.dayMilestoneLabel}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Balão de Observação Científica da Dra. Vivi Pretz */}
            <div className="bg-white/95 rounded-2xl p-4 border-2 border-emerald-300 shadow-xs z-10 space-y-1.5">
              <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
                {currentStageData.dayMilestoneLabel} — {currentStageData.title}
              </p>
              <p className="text-sm font-bold text-stone-900">
                👀 Pergunta para a Criança: &ldquo;
                {currentStageData.childObservationPrompt}&rdquo;
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">
                🔬 <strong>Ciência da Dra. Vivi:</strong>{' '}
                {currentStageData.scientificExplanation}
              </p>
            </div>
          </div>

          {/* LINHA DO TEMPO VIVA (4 Estágios Reais de Crescimento) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-stone-700">
                Linha do Tempo Viva do Seu Cultivo Real
              </span>
              <span className="text-xs font-bold text-emerald-800">
                Toque em um estágio para ouvir o que acontece com a planta!
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {activeSpecies.stages.map((st) => {
                const isReached =
                  (activePot?.currentStageNumber ?? 1) >= st.stageNumber;
                const isCurrent =
                  (activePot?.currentStageNumber ?? 1) === st.stageNumber;

                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setObservedStage(st.stageNumber);
                      playSound('sprout');
                      speak(
                        `${st.dayMilestoneLabel}. ${st.title}. ${st.childObservationPrompt}`
                      );
                    }}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-2 ${
                      isCurrent
                        ? 'bg-emerald-800 text-white border-emerald-950 shadow-md'
                        : isReached
                        ? 'bg-emerald-50 text-stone-900 border-emerald-300'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-amber-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center ${
                          isCurrent
                            ? 'bg-amber-400 text-stone-950'
                            : isReached
                            ? 'bg-emerald-700 text-white'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {st.stageNumber}
                      </span>
                      {isReached && (
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isCurrent ? 'text-amber-300' : 'text-emerald-700'
                          }`}
                        />
                      )}
                    </div>

                    <div>
                      <p
                        className={`text-[11px] font-black uppercase ${
                          isCurrent ? 'text-amber-300' : 'text-emerald-800'
                        }`}
                      >
                        {st.dayMilestoneLabel}
                      </p>
                      <p className="text-xs font-bold leading-snug mt-0.5">
                        {st.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Materiais Caseiros Recomendados para este Vasinho */}
          <div className="p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-200 space-y-2">
            <p className="text-xs font-black uppercase tracking-wider text-amber-950">
              O que você e seus pais usam em casa para este cultivo:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-stone-800 font-medium">
              {activeSpecies.materialsAtHome.map((mat, idx) => (
                <li
                  key={idx}
                  className="p-2.5 rounded-xl bg-white border border-amber-200 flex items-start gap-2"
                >
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* COLUNA DIREITA (5 COLUNAS): CHECK-IN DIÁRIO INTERATIVO COM BOTÕES DE ÁUDIO */}
        <form
          onSubmit={handleSaveDailyCheckIn}
          className="lg:col-span-5 bg-white/95 rounded-[2rem] border-4 border-sky-300 shadow-lg p-6 sm:p-7 space-y-6"
        >
          <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-sky-800 block">
                Check-in Diário com Voz
              </span>
              <h3 className="font-serif text-2xl font-black text-stone-900">
                Como está sua plantinha hoje?
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-black shrink-0">
              +20 Sementinhas
            </span>
          </div>

          {/* PERGUNTA 1: Clima na Janela */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm font-black text-stone-900">
                1. Como está o tempo na sua janela hoje?
              </label>
              <button
                type="button"
                onClick={() =>
                  speak('Como está o tempo na janela da sua casa hoje? Tem sol, chuva ou está nublado?')
                }
                className="p-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900"
                title="Ouvir pergunta"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  {
                    id: 'SUNNY',
                    label: 'Sol Brilhando',
                    icon: Sun,
                    spoken: 'Hoje tem sol brilhando na minha janela!',
                    activeClass: 'bg-amber-400 border-amber-600 text-stone-950',
                  },
                  {
                    id: 'RAINY',
                    label: 'Chuvinha',
                    icon: CloudRain,
                    spoken: 'Hoje está chovendo lá fora!',
                    activeClass: 'bg-sky-600 border-sky-800 text-white',
                  },
                  {
                    id: 'CLOUDY',
                    label: 'Nublado',
                    icon: Cloud,
                    spoken: 'Hoje o céu está nublado com nuvens fofinhas!',
                    activeClass: 'bg-stone-700 border-stone-900 text-white',
                  },
                ] as const
              ).map((w) => {
                const IconComp = w.icon;
                const isSelected = weatherOnWindow === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      setWeatherOnWindow(w.id);
                      playSound('magic');
                      speak(w.spoken);
                    }}
                    className={`p-3.5 rounded-2xl border-3 flex flex-col items-center gap-1.5 font-black text-xs transition-all ${
                      isSelected
                        ? `${w.activeClass} shadow-md scale-[1.02]`
                        : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-sky-300'
                    }`}
                  >
                    <IconComp className="w-7 h-7" />
                    <span>{w.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PERGUNTA 2 (Obrigatória com Áudio): "Você deu água para sua plantinha de verdade hoje?" */}
          <div className="space-y-2.5 p-4 rounded-2xl bg-sky-50/90 border-2 border-sky-200">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-black text-sky-950">
                2. &ldquo;Você deu água para sua plantinha de verdade hoje?&rdquo;
              </p>
              <button
                type="button"
                onClick={() =>
                  speak('Você deu água para sua plantinha de verdade hoje?')
                }
                className="px-2.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black flex items-center gap-1 shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Ouvir
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setWateredToday(true);
                  playSound('water');
                  speak(
                    'Sim! Eu coloquei água fresquinha no meu vasinho de verdade hoje!'
                  );
                }}
                className={`py-3.5 px-4 rounded-2xl border-3 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                  wateredToday === true
                    ? 'bg-sky-600 border-sky-900 text-white shadow-md'
                    : 'bg-white border-sky-200 text-stone-800 hover:border-sky-400'
                }`}
              >
                <Droplets className="w-5 h-5" />
                Sim, dei aguinha!
              </button>

              <button
                type="button"
                onClick={() => {
                  setWateredToday(false);
                  playSound('sprout');
                  speak(
                    'A terra já estava úmida hoje, não precisou de mais água!'
                  );
                }}
                className={`py-3.5 px-4 rounded-2xl border-3 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                  wateredToday === false
                    ? 'bg-emerald-700 border-emerald-950 text-white shadow-md'
                    : 'bg-white border-sky-200 text-stone-800 hover:border-sky-400'
                }`}
              >
                <CheckCircle2 className="w-5 h-5" />
                Já estava úmida!
              </button>
            </div>
          </div>

          {/* PERGUNTA 3 (Obrigatória com Áudio): "Ela tomou solzinho?" */}
          <div className="space-y-2.5 p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-200">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-black text-amber-950">
                3. &ldquo;Ela tomou solzinho?&rdquo;
              </p>
              <button
                type="button"
                onClick={() =>
                  speak('Ela tomou solzinho ou claridade na janela hoje?')
                }
                className="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black flex items-center gap-1 shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Ouvir
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setSunlightToday(true);
                  playSound('magic');
                  speak(
                    'Sim! Minha plantinha tomou solzinho e luz na janela para fazer fotossíntese!'
                  );
                }}
                className={`py-3.5 px-4 rounded-2xl border-3 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                  sunlightToday === true
                    ? 'bg-amber-400 border-amber-600 text-stone-950 shadow-md'
                    : 'bg-white border-amber-200 text-stone-800 hover:border-amber-400'
                }`}
              >
                <Sun className="w-5 h-5" />
                Sim, tomou solzinho!
              </button>

              <button
                type="button"
                onClick={() => {
                  setSunlightToday(false);
                  playSound('sprout');
                  speak('Hoje ficou na sombra fresquinha dentro de casa!');
                }}
                className={`py-3.5 px-4 rounded-2xl border-3 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                  sunlightToday === false
                    ? 'bg-stone-700 border-stone-900 text-white shadow-md'
                    : 'bg-white border-amber-200 text-stone-800 hover:border-amber-400'
                }`}
              >
                <Cloud className="w-5 h-5" />
                Ficou na sombrinha
              </button>
            </div>
          </div>

          {/* PERGUNTA 4: Como a plantinha está hoje? (Estágio 1 a 4 + Frase de descoberta) */}
          <div className="space-y-2.5">
            <label className="block text-sm font-black text-stone-900">
              4. Como a sua plantinha está hoje no vasinho?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {activeSpecies.stages.map((st) => {
                const isSelected = effectiveObservedStage === st.stageNumber;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setObservedStage(st.stageNumber);
                      setCustomDiscoveryText(
                        DISCOVERY_PRESETS_BY_STAGE[st.stageNumber][0]
                      );
                      playSound('sprout');
                      speak(st.dayMilestoneLabel);
                    }}
                    className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-emerald-800 border-emerald-950 text-white shadow-xs'
                        : 'bg-stone-50 border-stone-200 text-stone-800 hover:border-emerald-400'
                    }`}
                  >
                    <span className="block font-black">
                      Estágio {st.stageNumber}
                    </span>
                    <span className="text-[11px] opacity-90">
                      {st.dayMilestoneLabel.split('·')[1] || st.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nota Opcional dos Pais já durante o Check-in */}
          <div className="space-y-1.5">
            <label className="block text-xs font-black uppercase tracking-wider text-stone-600">
              Observação dos Pais (Opcional — O que {activeChild.name} aprendeu
              mexendo na terra?)
            </label>
            <input
              type="text"
              value={parentQuickNote}
              onChange={(e) => setParentQuickNote(e.target.value)}
              placeholder="Ex: Ficou encantada ao ver a primeira raiz branca apontando!"
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-stone-200 text-xs font-medium text-stone-800 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {checkInSuccessBanner && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 text-xs font-black flex items-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>{checkInSuccessBanner}</span>
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm sm:text-base font-black flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            Registrar Cuidado de Hoje no Diário (+20 Sementinhas)
          </button>
        </form>
      </div>

      {/* MISSÃO CULINÁRIA PÓS-COLHEITA & CERTIFICADO "GUARDIÃO DA TERRA" */}
      <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-emerald-100 rounded-[2rem] border-4 border-amber-300 p-6 sm:p-8 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <ChefHat className="w-4 h-4" />
                Pilar Colher & Cozinhar em Família
              </span>
              {!isSubscriber && (
                <span className="px-3 py-1 rounded-full bg-amber-300 text-stone-950 text-xs font-black uppercase flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  Exclusivo Planos Mensal e Anual
                </span>
              )}
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-black text-stone-900">
              Missão Culinária: {activeSpecies.postHarvestCookingMission.recipeTitle}
            </h3>

            <p className="text-sm text-stone-800 font-medium leading-relaxed">
              <strong>Tarefa de Mini-Chef para {activeChild.name}:</strong>{' '}
              {activeSpecies.postHarvestCookingMission.childTask}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-white/90 border border-amber-200 text-xs text-stone-700">
                <strong className="text-amber-900 block mb-0.5">
                  🛡️ Dica de Segurança para os Pais:
                </strong>
                {activeSpecies.postHarvestCookingMission.parentSafetyTip}
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 border border-emerald-200 text-xs text-stone-700">
                <strong className="text-emerald-900 block mb-0.5">
                  🥗 Segredo Nutricional da Dra. Vivi:
                </strong>
                {activeSpecies.postHarvestCookingMission.nutritionalFact}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-stretch sm:items-end justify-center gap-3">
            <button
              type="button"
              onClick={handleCompleteCookingMission}
              className={`w-full py-4 px-5 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                isSubscriber
                  ? 'bg-emerald-800 hover:bg-emerald-900 text-white'
                  : 'bg-stone-800 hover:bg-stone-900 text-amber-300'
              }`}
            >
              {isSubscriber ? (
                <>
                  <Award className="w-5 h-5 text-amber-300" />
                  {activePot?.certificateIssued
                    ? 'Ver Certificado Guardião da Terra'
                    : 'Concluir Colheita & Emitir Certificado'}
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Liberar Missão & Certificado (Mensal/Anual)
                </>
              )}
            </button>
            <p className="text-[11px] text-stone-600 text-center sm:text-right font-medium">
              Assinado digitalmente pela Prof.ª Dra. Vivi Pretz para{' '}
              <strong>{activeChild.name}</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* DIÁRIO DE CONQUISTAS DO PLANTIO REAL (Histórico de Check-ins + Notas dos Pais) */}
      <div className="bg-white/95 rounded-[2rem] border-4 border-emerald-300 shadow-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-800 block">
              Memórias Afetivas e Científicas da Família
            </span>
            <h3 className="font-serif text-2xl font-black text-stone-900">
              Diário de Conquistas do Vasinho ({activePot?.checkInLogs.length || 0}{' '}
              registros)
            </h3>
          </div>
          <p className="text-xs text-stone-600 font-medium">
            Os pais podem registrar notas sobre o que {activeChild.name} descobriu
            tocando na terra real.
          </p>
        </div>

        <div className="space-y-4">
          {activePot?.checkInLogs.map((log) => (
            <div
              key={log.id}
              className="p-5 rounded-2xl bg-stone-50 border-2 border-stone-200 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-800 text-white text-xs font-black flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {log.dayLabel}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-black">
                    Estágio {log.observedStageNumber}/4
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 text-xs font-bold flex items-center gap-1">
                    {log.weatherOnWindow === 'SUNNY' && (
                      <>
                        <Sun className="w-3.5 h-3.5 text-amber-500" /> Sol na Janela
                      </>
                    )}
                    {log.weatherOnWindow === 'RAINY' && (
                      <>
                        <CloudRain className="w-3.5 h-3.5 text-sky-600" /> Dia de Chuva
                      </>
                    )}
                    {log.weatherOnWindow === 'CLOUDY' && (
                      <>
                        <Cloud className="w-3.5 h-3.5 text-stone-500" /> Nublado
                      </>
                    )}
                  </span>
                  {log.wateredRealPot && (
                    <span className="px-2.5 py-1 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5" /> Regou o Vasinho
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speak(
                      `${log.dayLabel}. ${log.childDiscoveryText}. ${
                        log.parentObservationNote
                          ? `Nota da família: ${log.parentObservationNote}`
                          : ''
                      }`
                    )
                  }
                  className="px-3 py-1 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-100 flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                  Ouvir Registro
                </button>
              </div>

              <p className="text-sm font-bold text-stone-900">
                🌱 <strong>Descoberta de {activeChild.name}:</strong> &ldquo;
                {log.childDiscoveryText}&rdquo;
              </p>

              {/* Nota dos Pais ou Botão para Adicionar Nota */}
              {editingLogId === log.id ? (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-stone-200">
                  <input
                    type="text"
                    value={editingParentNoteText}
                    onChange={(e) => setEditingParentNoteText(e.target.value)}
                    placeholder="Escreva o que a criança aprendeu ou sentiu mexendo na terra..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSaveParentNote(log.id)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-black"
                    >
                      Salvar Nota
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingLogId(null)}
                      className="px-3 py-2 rounded-xl bg-stone-200 text-stone-700 text-xs font-bold"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-stone-200/80">
                  {log.parentObservationNote ? (
                    <p className="text-xs text-emerald-950 bg-emerald-50/90 px-3.5 py-2 rounded-xl border border-emerald-200 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        <strong>Olhar dos Pais:</strong> {log.parentObservationNote}
                      </span>
                    </p>
                  ) : (
                    <span className="text-xs text-stone-500 italic">
                      Nenhuma observação dos pais adicionada neste dia ainda.
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setEditingLogId(log.id);
                      setEditingParentNoteText(log.parentObservationNote || '');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white border border-stone-300 hover:bg-stone-100 text-xs font-bold text-emerald-800 flex items-center gap-1.5 self-start sm:self-auto shrink-0"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    {log.parentObservationNote
                      ? 'Editar Nota dos Pais'
                      : 'Adicionar Nota dos Pais'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MODAL CRIAR NOVO VASINHO REAL */}
      <AnimatePresence>
        {showNewPotModal && (
          <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.form
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onSubmit={handleConfirmCreatePot}
              className="bg-white rounded-[2rem] max-w-lg w-full p-6 sm:p-8 border-4 border-emerald-400 shadow-2xl space-y-5"
            >
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
                  Novo Cultivo Phygital em Casa
                </span>
                <h3 className="font-serif text-2xl font-black text-stone-900">
                  O que vocês plantaram em casa?
                </h3>
                <p className="text-xs text-stone-600">
                  Escolha a semente real e dê um apelido carinhoso para o vasinho de{' '}
                  {activeChild.name}.
                </p>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {speciesCatalog.map((sp) => {
                  const locked = sp.accessType === 'PAID' && !isSubscriber;
                  const selected = newPotSpeciesId === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => handleSelectSpeciesForNewPot(sp)}
                      className={`w-full p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${
                        selected
                          ? 'bg-emerald-800 text-white border-emerald-950'
                          : locked
                          ? 'bg-stone-100 text-stone-500 border-stone-200'
                          : 'bg-stone-50 text-stone-900 border-stone-200 hover:border-emerald-400'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-black">{sp.name}</p>
                        <p
                          className={`text-xs ${
                            selected ? 'text-emerald-100' : 'text-stone-500'
                          }`}
                        >
                          {sp.difficulty} • Colheita em ~{sp.estimatedDaysToHarvest}{' '}
                          dias
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase shrink-0 ${
                          sp.accessType === 'FREE'
                            ? 'bg-emerald-200 text-emerald-950'
                            : 'bg-amber-300 text-stone-950'
                        }`}
                      >
                        {locked ? 'Assinantes' : sp.accessType === 'FREE' ? 'Gratuito' : 'Liberado'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-black text-stone-700 mb-1">
                  Apelido Carinhoso do Vasinho
                </label>
                <input
                  type="text"
                  value={newPotNickname}
                  onChange={(e) => setNewPotNickname(e.target.value)}
                  placeholder={`Ex: Vasinho Encantado de ${activeChild.name}`}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-stone-300 text-sm font-bold text-stone-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewPotModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black"
                >
                  Começar Diário deste Vasinho
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL CERTIFICADO "GUARDIÃO DA TERRA" */}
      <AnimatePresence>
        {showCertificateModal && (
          <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-b from-amber-50 via-white to-emerald-50 rounded-[2rem] max-w-xl w-full p-6 sm:p-8 border-4 border-amber-400 shadow-2xl text-center space-y-5"
            >
              <div className="w-20 h-20 rounded-3xl bg-amber-400 text-stone-950 flex items-center justify-center mx-auto shadow-lg border-4 border-white">
                <Award className="w-11 h-11" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-widest text-emerald-800">
                  Certificado Oficial • Plantar, Colher e Cozinhar
                </span>
                <h3 className="font-serif text-3xl font-black text-stone-900">
                  Guardião da Terra Vivilândia
                </h3>
              </div>

              <p className="text-sm text-stone-700 leading-relaxed">
                Certificamos com muito orgulho que{' '}
                <strong className="text-emerald-900 text-base">
                  {activeChild.name} ({activeChild.age} anos)
                </strong>{' '}
                plantou, regou, acompanhou o ciclo solar e realizou a colheita
                culinária do cultivo real{' '}
                <strong>{activeSpecies.name}</strong> ({activePot?.customPotNickname}
                ), realizando <strong>{activePot?.checkInLogs.length}</strong>{' '}
                registros no Diário Phygital!
              </p>

              <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 text-xs text-stone-700 space-y-1">
                <p className="font-black text-emerald-900">
                  Receita Concluída em Família:
                </p>
                <p>{activeSpecies.postHarvestCookingMission.recipeTitle}</p>
              </div>

              <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs text-stone-600">
                <span>Profa. Dra. Vivi Pretz (Doutora em Agronomia)</span>
                <span>Vivilândia • Educação Ambiental Infantil</span>
              </div>

              <button
                type="button"
                onClick={() => setShowCertificateModal(false)}
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-black shadow-md"
              >
                Fechar e Continuar Cuidando da Horta
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
