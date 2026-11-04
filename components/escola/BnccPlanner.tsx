'use client';

import React, { useState } from 'react';
import {
  FileText,
  BookOpen,
  Gamepad2,
  Sprout,
  Lock,
  Unlock,
  CheckCircle2,
  Printer,
  Filter,
  GraduationCap,
  Sparkles,
  Play,
  ChefHat,
  ClipboardCheck,
  X,
  RotateCcw,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import {
  BnccAgeStage,
  BnccEnvironmentalTheme,
  BnccFieldCode,
  EducationalItem,
  SchoolClassroom,
} from '@/types/vivilandia';
import {
  BNCC_ENVIRONMENTAL_THEMES,
  BNCC_EXPERIENCE_FIELDS,
  BNCC_OFFICIAL_DESCRIPTORS,
  BNCC_PEDAGOGICAL_TRAILS,
  BnccPedagogicalTrail,
  INTERACTIVE_FAMILY_RECIPES,
} from '@/lib/pedagogical-kitchen-bncc-data';

interface BnccPlannerProps {
  activeClassroom?: SchoolClassroom;
  onOpenInteractiveItem?: (item: EducationalItem) => void;
}

export function BnccPlanner({
  activeClassroom,
  onOpenInteractiveItem,
}: BnccPlannerProps) {
  const {
    catalog,
    schoolTenant,
    schoolSubscription,
    setSchoolLicensePlan,
    updateSchoolSubscription,
    applyLessonPlanToClassroom,
  } = useVivilandia();

  const [selectedAgeStage, setSelectedAgeStage] = useState<
    'ALL' | BnccAgeStage
  >('ALL');
  const [selectedFieldCode, setSelectedFieldCode] = useState<
    'ALL' | BnccFieldCode
  >('ALL');
  const [selectedTheme, setSelectedTheme] = useState<
    'ALL' | BnccEnvironmentalTheme
  >('ALL');

  const [activeReportTrail, setActiveReportTrail] =
    useState<BnccPedagogicalTrail | null>(null);
  const [appliedTrailIds, setAppliedTrailIds] = useState<
    Record<string, boolean>
  >({});
  const [UpgradeModalTrail, setUpgradeModalTrail] =
    useState<BnccPedagogicalTrail | null>(null);

  // Verifica se a escola possui Plano Escolar Assinante (MONTHLY ou ANNUAL ativo) ou Licença Parceira
  const hasSchoolPaidPlan =
    (schoolSubscription.status === 'ACTIVE' &&
      (schoolSubscription.billingCycle === 'MONTHLY' ||
        schoolSubscription.billingCycle === 'ANNUAL')) ||
    schoolTenant.licensePlan === 'PARTNER_STANDARD' ||
    schoolTenant.licensePlan === 'PARTNER_FULL_ECOSYSTEM';

  const filteredTrails = BNCC_PEDAGOGICAL_TRAILS.filter((trail) => {
    const matchesAge =
      selectedAgeStage === 'ALL' || trail.ageStage === selectedAgeStage;
    const matchesField =
      selectedFieldCode === 'ALL' ||
      trail.fieldCode === selectedFieldCode ||
      trail.bnccObjectives.some((o) => o.fieldCode === selectedFieldCode);
    const matchesTheme =
      selectedTheme === 'ALL' || trail.environmentalTheme === selectedTheme;
    return matchesAge && matchesField && matchesTheme;
  });

  const handleActivateSchoolPlan = (cycle: 'MONTHLY' | 'ANNUAL') => {
    updateSchoolSubscription(cycle, 'ACTIVE');
    setSchoolLicensePlan(
      cycle === 'ANNUAL' ? 'PARTNER_FULL_ECOSYSTEM' : 'PARTNER_STANDARD'
    );
    setUpgradeModalTrail(null);
  };

  const handleDeactivateToFreeTrial = () => {
    updateSchoolSubscription('FREE', 'ACTIVE');
    setSchoolLicensePlan('TRIAL');
  };

  const handleOpenTrailPdfOrGate = (trail: BnccPedagogicalTrail) => {
    const isTrailUnlocked = trail.accessType === 'FREE' || hasSchoolPaidPlan;
    if (!isTrailUnlocked) {
      setUpgradeModalTrail(trail);
      return;
    }
    setActiveReportTrail(trail);
  };

  const handleProjectMediaOnSmartboard = (
    trail: BnccPedagogicalTrail,
    targetId: string
  ) => {
    const isTrailUnlocked = trail.accessType === 'FREE' || hasSchoolPaidPlan;
    if (!isTrailUnlocked) {
      setUpgradeModalTrail(trail);
      return;
    }
    if (!onOpenInteractiveItem) return;
    const foundItem =
      catalog.find((c) => c.id === targetId) ||
      catalog.find((c) => c.format === 'INTERACTIVE_BOOK') ||
      catalog[0];
    if (foundItem) {
      onOpenInteractiveItem(foundItem);
    }
  };

  const handleRegisterTrailInClassroom = (trail: BnccPedagogicalTrail) => {
    const isTrailUnlocked = trail.accessType === 'FREE' || hasSchoolPaidPlan;
    if (!isTrailUnlocked) {
      setUpgradeModalTrail(trail);
      return;
    }
    setAppliedTrailIds((prev) => ({ ...prev, [trail.id]: true }));
    if (activeClassroom) {
      applyLessonPlanToClassroom(activeClassroom.id, trail.id);
    }
  };

  const resetFilters = () => {
    setSelectedAgeStage('ALL');
    setSelectedFieldCode('ALL');
    setSelectedTheme('ALL');
  };

  return (
    <div className="space-y-8">
      {/* Cabeçalho do Gerador de Trilhas BNCC & Status do Plano Escolar (Mensal / Anual) */}
      <div className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-stone-200 pb-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-emerald-800" />
                Gerador Inteligente de Trilhas BNCC & Relatório Pedagógico
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                  hasSchoolPaidPlan
                    ? 'bg-amber-200 text-amber-950'
                    : 'bg-stone-200 text-stone-800'
                }`}
              >
                {hasSchoolPaidPlan ? (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-emerald-800" />
                    Plano Escolar Ativo (
                    {schoolSubscription.billingCycle === 'ANNUAL'
                      ? 'Anual · Ecossistema Completo'
                      : 'Mensal · Licenciado'}
                    )
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-amber-800" />
                    Modo Degustação Escolar (Plano Gratuito)
                  </>
                )}
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Planejador Curricular BNCC da Educação Infantil (Dra. Vivi Pretz)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Selecione a <strong>Faixa Etária (Creche ou Pré-Escola)</strong>, o{' '}
              <strong>Campo de Experiência da BNCC</strong> ou o{' '}
              <strong>Tema Ambiental</strong> para gerar a trilha completa com{' '}
              <strong>
                Livro Interativo + Mini-Jogo + Atividade Prática de Sala + Plano de
                Aula / Relatório BNCC em PDF
              </strong>
              .
            </p>
          </div>

          {/* Seletor Rápido de Plano Escolar B2B (Gratuito vs. Mensal vs. Anual) */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200 space-y-2.5 shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-600">
              Simulador de Assinatura Escolar (Trava B2B):
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDeactivateToFreeTrial}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  !hasSchoolPaidPlan
                    ? 'bg-stone-800 text-white'
                    : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                }`}
              >
                Gratuito (Trial)
              </button>
              <button
                type="button"
                onClick={() => handleActivateSchoolPlan('MONTHLY')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  hasSchoolPaidPlan &&
                  schoolSubscription.billingCycle === 'MONTHLY'
                    ? 'bg-emerald-800 text-white'
                    : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                }`}
              >
                Plano Mensal
              </button>
              <button
                type="button"
                onClick={() => handleActivateSchoolPlan('ANNUAL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 ${
                  hasSchoolPaidPlan &&
                  schoolSubscription.billingCycle === 'ANNUAL'
                    ? 'bg-amber-400 text-stone-950'
                    : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Plano Anual (-20%)
              </button>
            </div>
          </div>
        </div>

        {/* Barra de Filtros Inteligentes da BNCC */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Filtro 1: Faixa Etária Educação Infantil */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-emerald-800" />
              1. Etapa / Faixa Etária (BNCC):
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-100 rounded-xl">
              {(
                [
                  { id: 'ALL', label: 'Todas' },
                  { id: 'CRECHE', label: 'Creche (0-3a)' },
                  { id: 'PRE_ESCOLA', label: 'Pré-Escola (4-5a)' },
                ] as const
              ).map((age) => (
                <button
                  key={age.id}
                  type="button"
                  onClick={() => setSelectedAgeStage(age.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-bold transition-colors ${
                    selectedAgeStage === age.id
                      ? 'bg-emerald-900 text-white shadow-2xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {age.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtro 2: Campo de Experiência da BNCC */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700">
              2. Campo de Experiência da BNCC:
            </label>
            <select
              value={selectedFieldCode}
              onChange={(e) =>
                setSelectedFieldCode(e.target.value as 'ALL' | BnccFieldCode)
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-900"
            >
              <option value="ALL">
                Todos os 5 Campos de Experiência da BNCC
              </option>
              {BNCC_EXPERIENCE_FIELDS.map((field) => (
                <option key={field.code} value={field.code}>
                  [{field.code}] {field.title}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro 3: Tema Ambiental Vivilândia */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700">
              3. Tema de Educação Ambiental:
            </label>
            <select
              value={selectedTheme}
              onChange={(e) =>
                setSelectedTheme(
                  e.target.value as 'ALL' | BnccEnvironmentalTheme
                )
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-900"
            >
              <option value="ALL">
                Todos os Temas (Água, Solo, Polinizadores, Alimentação, Compostagem)
              </option>
              {BNCC_ENVIRONMENTAL_THEMES.map((th) => (
                <option key={th.id} value={th.id}>
                  {th.label} (Pilar {th.pillar})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Catálogo Rápido de Códigos BNCC Destacados */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-stone-800">
              Códigos BNCC Mapeados:
            </span>
            {BNCC_OFFICIAL_DESCRIPTORS.map((desc) => (
              <span
                key={desc.code}
                title={desc.description}
                className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 font-mono text-[11px] font-bold"
              >
                {desc.code}
              </span>
            ))}
          </div>

          {(selectedAgeStage !== 'ALL' ||
            selectedFieldCode !== 'ALL' ||
            selectedTheme !== 'ALL') && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-emerald-800 hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar filtros ({filteredTrails.length} trilhas encontradas)
            </button>
          )}
        </div>
      </div>

      {/* Lista de Trilhas Pedagógicas BNCC Geradas */}
      <div className="space-y-6">
        {filteredTrails.map((trail) => {
          const isUnlocked = trail.accessType === 'FREE' || hasSchoolPaidPlan;
          const isApplied = Boolean(appliedTrailIds[trail.id]);
          const familyBridgeRecipe = INTERACTIVE_FAMILY_RECIPES.find(
            (r) => r.id === trail.familyRecipeBridgeId
          );

          return (
            <div
              key={trail.id}
              className={`rounded-2xl border-2 p-6 sm:p-7 space-y-6 transition-all ${
                isUnlocked
                  ? 'bg-white border-stone-200 shadow-xs'
                  : 'bg-stone-50/95 border-amber-300'
              }`}
            >
              {/* Topo do Card da Trilha */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-stone-200 pb-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-stone-900 text-white font-mono text-xs font-bold">
                      {trail.code}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-900 text-xs font-bold">
                      {trail.ageGroupLabel}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-sky-100 text-sky-950 text-xs font-bold">
                      Tema: {trail.environmentalThemeLabel}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${
                        isUnlocked
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-200 text-amber-950'
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <Unlock className="w-3.5 h-3.5" />
                          {trail.accessType === 'FREE'
                            ? 'Trilha Gratuita Liberada'
                            : 'Liberada no Plano Escolar'}
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          Exclusiva Plano Escolar Mensal / Anual
                        </>
                      )}
                    </span>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold text-stone-900"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {trail.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600">
                    {trail.subtitle}
                  </p>
                </div>

                {/* Botões de Ação Principal da Trilha: Gerar PDF / Relatório BNCC + Aplicar na Turma */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenTrailPdfOrGate(trail)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
                      isUnlocked
                        ? 'bg-emerald-800 hover:bg-emerald-900 text-white'
                        : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <FileText className="w-4 h-4" />
                        Abrir Plano de Aula & Relatório BNCC (PDF)
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        Desbloquear Plano & Relatório (Mensal/Anual)
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRegisterTrailInClassroom(trail)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors ${
                      isApplied
                        ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                        : 'bg-white border-stone-300 hover:bg-stone-100 text-stone-800'
                    }`}
                  >
                    <ClipboardCheck className="w-4 h-4 text-emerald-700" />
                    {isApplied
                      ? `Aplicada na ${activeClassroom?.name || 'Turma'}`
                      : `Aplicar na ${activeClassroom?.name || 'Turma'}`}
                  </button>
                </div>
              </div>

              {/* Descritores Oficiais da BNCC desta Trilha */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Objetivos de Aprendizagem e Desenvolvimento da BNCC Comprovados:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {trail.bnccObjectives.map((obj) => (
                    <div
                      key={obj.code}
                      className="p-3.5 rounded-xl bg-[#FAF8F5] border border-stone-200 flex items-start gap-3"
                    >
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-900 text-amber-300 font-mono text-xs font-bold shrink-0">
                        {obj.code}
                      </span>
                      <div className="space-y-0.5 text-xs">
                        <p className="font-bold text-stone-900">
                          Campo: {obj.fieldLabel}
                        </p>
                        <p className="text-stone-600 leading-relaxed">
                          {obj.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Os 4 Componentes Integrados da Trilha Pronta */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 1. Livro Interativo */}
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-950">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-amber-700" />
                        1. Livro Interativo
                      </span>
                      <span>{trail.interactiveBookComponent.durationMinutes} min</span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {trail.interactiveBookComponent.title}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {trail.interactiveBookComponent.narrationFocus}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleProjectMediaOnSmartboard(
                        trail,
                        trail.interactiveBookComponent.bookId
                      )
                    }
                    className="w-full py-2 px-3 rounded-lg bg-white hover:bg-amber-100 border border-amber-300 text-xs font-bold text-stone-900 flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 text-amber-700" />
                    Projetar Livro na Lousa
                  </button>
                </div>

                {/* 2. Mini-Jogo Educativo */}
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-emerald-950">
                      <span className="flex items-center gap-1.5">
                        <Gamepad2 className="w-4 h-4 text-emerald-700" />
                        2. Mini-Jogo Digital
                      </span>
                      <span>{trail.miniGameComponent.durationMinutes} min</span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {trail.miniGameComponent.title}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {trail.miniGameComponent.pedagogicalMechanic}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleProjectMediaOnSmartboard(
                        trail,
                        trail.miniGameComponent.gameId
                      )
                    }
                    className="w-full py-2 px-3 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-xs font-bold text-emerald-950 flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-700" />
                    Abrir Jogo Coletivo
                  </button>
                </div>

                {/* 3. Atividade Prática de Sala de Aula / Canteiro */}
                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-sky-950">
                      <span className="flex items-center gap-1.5">
                        <Sprout className="w-4 h-4 text-sky-700" />
                        3. Prática em Sala/Horta
                      </span>
                      <span>
                        {trail.classroomPracticalActivity.durationMinutes} min
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {trail.classroomPracticalActivity.title}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {trail.classroomPracticalActivity.steps[0]}
                    </p>
                  </div>

                  <span className="text-[11px] font-semibold text-sky-900">
                    Materiais: {trail.classroomPracticalActivity.materials.length}{' '}
                    itens simples
                  </span>
                </div>

                {/* 4. Ponte Família: Receita Cozinhando em Família */}
                <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-orange-950">
                      <span className="flex items-center gap-1.5">
                        <ChefHat className="w-4 h-4 text-orange-700" />
                        4. Ponte Escola-Família
                      </span>
                      <span>Cozinha Viva</span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {familyBridgeRecipe?.title ||
                        'Receita em Família Desbloqueada'}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Desbloqueia no app dos pais a receita passo a passo com os
                      ingredientes trabalhados na escola.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenTrailPdfOrGate(trail)}
                    className="w-full py-2 px-3 rounded-lg bg-white hover:bg-orange-100 border border-orange-300 text-xs font-bold text-orange-950 flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-orange-700" />
                    Ver Ficha Completa
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL DE VISUALIZAÇÃO / IMPRESSÃO PDF DO PLANO DE AULA E RELATÓRIO PEDAGÓGICO BNCC */}
      {activeReportTrail && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 border-2 border-emerald-800 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Documento Oficial de Comprovação Pedagógica BNCC ·{' '}
                  {schoolTenant.institutionName}
                </span>
                <h3
                  className="text-2xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeReportTrail.code} — {activeReportTrail.title}
                </h3>
                <p className="text-xs text-stone-600">
                  Turma vinculada:{' '}
                  <strong>
                    {activeClassroom?.name || 'Educação Infantil'}
                  </strong>{' '}
                  ({activeClassroom?.teacherName || 'Corpo Docente'}) • Autoria
                  Científica: <strong>Prof.ª Dra. Vivi Pretz</strong>
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir / Salvar PDF
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReportTrail(null)}
                  className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 1. Enquadramento Curricular BNCC */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-stone-200 space-y-3">
              <h4 className="text-sm font-bold text-emerald-950 uppercase tracking-wider">
                1. Matriz de Alinhamento à BNCC da Educação Infantil
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-stone-500 block">Faixa Etária:</span>
                  <strong className="text-stone-900">
                    {activeReportTrail.ageGroupLabel}
                  </strong>
                </div>
                <div>
                  <span className="text-stone-500 block">
                    Campo de Experiência Principal:
                  </span>
                  <strong className="text-stone-900">
                    [{activeReportTrail.fieldCode}] {activeReportTrail.fieldLabel}
                  </strong>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                {activeReportTrail.bnccObjectives.map((obj) => (
                  <div
                    key={obj.code}
                    className="p-3 rounded-xl bg-white border border-stone-200 text-xs flex items-start gap-2.5"
                  >
                    <span className="px-2 py-0.5 rounded-md bg-emerald-800 text-white font-mono font-bold shrink-0">
                      {obj.code}
                    </span>
                    <span className="text-stone-800">{obj.description}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Roteiro Passo a Passo da Atividade Prática de Sala de Aula */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                2. Roteiro da Atividade Prática ({activeReportTrail.classroomPracticalActivity.title})
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                  <p className="font-bold text-stone-900">
                    Materiais Necessários em Sala:
                  </p>
                  <ul className="space-y-1.5 text-stone-700">
                    {activeReportTrail.classroomPracticalActivity.materials.map(
                      (m, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                  <p className="font-bold text-stone-900">
                    Sequência Didática Passo a Passo:
                  </p>
                  <ul className="space-y-1.5 text-stone-700">
                    {activeReportTrail.classroomPracticalActivity.steps.map(
                      (s, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {s}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. Fundamentação Científica & Evidência Observável para o Relatório Individual */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5 text-xs">
                <p className="font-bold text-emerald-950">
                  🔬 Fundamentação Agronômica e Pedagógica (Dra. Vivi Pretz):
                </p>
                <p className="text-stone-700 leading-relaxed">
                  {
                    activeReportTrail.classroomPracticalActivity
                      .draViviScientificNote
                  }
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5 text-xs">
                <p className="font-bold text-amber-950">
                  📋 Indicador de Evidência para o Parecer Descritivo BNCC:
                </p>
                <p className="text-stone-800 leading-relaxed">
                  {
                    activeReportTrail.classroomPracticalActivity
                      .observableEvidenceForReport
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE TRAVA DOS PLANOS ESCOLARES (MONTHLY / ANNUAL) */}
      {UpgradeModalTrail && (
        <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border-4 border-amber-400 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-black uppercase">
                Recurso Exclusivo · Escolas Assinantes
              </span>
              <button
                type="button"
                onClick={() => setUpgradeModalTrail(null)}
                className="p-1.5 rounded-full bg-stone-100 text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h3
                className="text-2xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Desbloqueie a Trilha &ldquo;{UpgradeModalTrail.title}&rdquo;
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                O gerador completo de Trilhas BNCC com exportação de Relatório
                Pedagógico em PDF, projeção de livros pagos na lousa e licenciamento
                de turmas está disponível nos planos escolares{' '}
                <strong>Mensal</strong> e <strong>Anual</strong>.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleActivateSchoolPlan('ANNUAL')}
                className="w-full py-3.5 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                Ativar Plano Escolar Anual (Economize 20% + Formação Dra. Vivi)
              </button>

              <button
                type="button"
                onClick={() => handleActivateSchoolPlan('MONTHLY')}
                className="w-full py-3.5 px-5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Ativar Plano Escolar Mensal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
