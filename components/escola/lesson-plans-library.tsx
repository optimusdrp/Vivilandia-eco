'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Lock,
  Unlock,
  Sprout,
  Sun,
  Utensils,
  FileText,
  X,
  Play,
  ClipboardCheck,
  Search,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import {
  EducationalItem,
  LessonPlan,
  PedagogicalPillar,
  SchoolClassroom,
} from '@/types/vivilandia';

interface LessonPlansLibraryProps {
  activeClassroom: SchoolClassroom;
  onOpenInteractiveItem: (item: EducationalItem) => void;
}

export function LessonPlansLibrary({
  activeClassroom,
  onOpenInteractiveItem,
}: LessonPlansLibraryProps) {
  const {
    lessonPlans,
    catalog,
    schoolTenant,
    setSchoolLicensePlan,
    applyLessonPlanToClassroom,
  } = useVivilandia();

  const [pillarFilter, setPillarFilter] = useState<'ALL' | PedagogicalPillar>(
    'ALL'
  );
  const [ageFilter, setAgeFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<LessonPlan | null>(null);
  const [appliedToast, setAppliedToast] = useState<string | null>(null);

  const isFullLicense =
    schoolTenant.licensePlan === 'PARTNER_FULL_ECOSYSTEM' ||
    schoolTenant.licensePlan === 'PARTNER_STANDARD';

  const filteredPlans = lessonPlans.filter((plan) => {
    const matchesPillar =
      pillarFilter === 'ALL' || plan.pillar === pillarFilter;
    const matchesAge = ageFilter === 'ALL' || plan.ageGroup === ageFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      plan.title.toLowerCase().includes(q) ||
      plan.subtitle.toLowerCase().includes(q) ||
      plan.code.toLowerCase().includes(q) ||
      plan.bnccCodes.some((c) => c.toLowerCase().includes(q));

    return matchesPillar && matchesAge && matchesSearch;
  });

  const handleApplyToClassroom = (plan: LessonPlan) => {
    applyLessonPlanToClassroom(activeClassroom.id, plan.id);
    setAppliedToast(
      `Plano de aula "${plan.code} — ${plan.title}" registrado com sucesso no diário da turma ${activeClassroom.name}!`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Search/Filters */}
      <div className="p-6 rounded-2xl bg-white border border-stone-200 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-800">
              Currículo Oficial · Autoria Prof.ª Dra. Vivi Pretz
            </p>
            <h2
              className="text-2xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Biblioteca de Planos de Aula de Educação Ambiental (BNCC)
            </h2>
            <p className="text-xs text-stone-600 max-w-2xl">
              Sequências didáticas estruturadas com fundamentação agronômica, lista de insumos de horta/culinária, passo a passo cronometrado e ponte com o Módulo Família.
            </p>
          </div>

          <div className="text-xs text-stone-500 shrink-0">
            Turma selecionada para registro:{' '}
            <strong className="text-emerald-900">{activeClassroom.name}</strong>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-stone-100">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar plano por título, código (PL-BNCC) ou código BNCC..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-emerald-800"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Pillar Filter */}
            <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
              {(
                [
                  { id: 'ALL', label: 'Todos Pilares' },
                  { id: 'Plantar', label: '1. Plantar' },
                  { id: 'Colher', label: '2. Colher' },
                  { id: 'Cozinhar', label: '3. Cozinhar' },
                ] as const
              ).map((pil) => (
                <button
                  key={pil.id}
                  type="button"
                  onClick={() => setPillarFilter(pil.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    pillarFilter === pil.id
                      ? 'bg-white text-stone-900 shadow-2xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {pil.label}
                </button>
              ))}
            </div>

            {/* Age Group Select */}
            <select
              value={ageFilter}
              onChange={(e) => setAgeFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 bg-white"
            >
              <option value="ALL">Todas as Faixas Etárias</option>
              <option value="Berçário (2 a 3 anos)">
                Berçário (2 a 3 anos)
              </option>
              <option value="Maternal (3 a 4 anos)">
                Maternal (3 a 4 anos)
              </option>
              <option value="Pré-Escola (4 a 6 anos)">
                Pré-Escola (4 a 6 anos)
              </option>
            </select>
          </div>
        </div>
      </div>

      {appliedToast && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="font-medium">{appliedToast}</span>
          </div>
          <button
            type="button"
            onClick={() => setAppliedToast(null)}
            className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Lesson Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPlans.map((plan) => {
          const isUnlocked = plan.accessType === 'FREE' || isFullLicense;
          const isApplied = (
            activeClassroom.appliedLessonPlanIds || []
          ).includes(plan.id);

          return (
            <article
              key={plan.id}
              className="rounded-2xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-5 hover:border-stone-300 transition-colors"
            >
              <div className="space-y-3">
                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-emerald-900">
                      {plan.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-stone-700">
                      Pilar {plan.pillar}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.ageGroup}</span>
                  </div>

                  <span
                    className={`font-semibold flex items-center gap-1 ${
                      isUnlocked ? 'text-emerald-800' : 'text-amber-800'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        {plan.accessType === 'FREE'
                          ? 'Aberto (Gratuito)'
                          : 'Licenciado'}
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        Requer Licença Parceira
                      </>
                    )}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-stone-900 leading-snug">
                    {plan.title}
                  </h3>
                  <p className="text-xs font-medium text-stone-600 mt-0.5">
                    {plan.subtitle}
                  </p>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed">
                  <strong>Base Agronômica:</strong> {plan.scientificFoundation}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-stone-500">
                  <span className="flex items-center gap-1 font-mono tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-emerald-800" />
                    {plan.durationMinutes} min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">
                    BNCC: {plan.bnccCodes.join(', ')}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                {isApplied ? (
                  <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Aplicada na turma {activeClassroom.name}
                  </span>
                ) : (
                  <span className="text-xs text-stone-500">
                    {plan.steps.length} etapas práticas
                  </span>
                )}

                <div className="flex items-center gap-2">
                  {isUnlocked ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedPlan(plan)}
                        className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Abrir Plano Completo
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setSchoolLicensePlan('PARTNER_FULL_ECOSYSTEM')
                      }
                      className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Ativar Licença Parceira BNCC
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full Lesson Plan Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl rounded-2xl bg-white border border-stone-200 shadow-xl overflow-hidden my-8">
            <div className="px-6 py-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Plano de Aula Oficial · {selectedPlan.code} · Pilar{' '}
                  {selectedPlan.pillar}
                </p>
                <h3 className="text-lg font-bold text-stone-900">
                  {selectedPlan.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="p-2 rounded-lg text-stone-500 hover:bg-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* Metadata Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs">
                <div>
                  <span className="text-stone-500 block">Faixa Etária:</span>
                  <strong className="text-stone-900">
                    {selectedPlan.ageGroup}
                  </strong>
                </div>
                <div>
                  <span className="text-stone-500 block">Tempo Estimado:</span>
                  <strong className="text-stone-900 font-mono tabular-nums">
                    {selectedPlan.durationMinutes} minutos
                  </strong>
                </div>
                <div>
                  <span className="text-stone-500 block">Códigos BNCC:</span>
                  <strong className="text-emerald-900 font-mono">
                    {selectedPlan.bnccCodes.join(', ')}
                  </strong>
                </div>
              </div>

              {/* Scientific Foundation */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Fundamentação Agronômica e Pedagógica (Prof.ª Dra. Vivi Pretz)
                </h4>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {selectedPlan.scientificFoundation}
                </p>
                <p className="text-xs text-stone-500">
                  Campo de Experiência BNCC: <strong>{selectedPlan.bnccField}</strong>
                </p>
              </div>

              {/* Materials Checklist */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Materiais e Insumos para Sala / Canteiro Escolar
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedPlan.materialsNeeded.map((mat) => (
                    <li
                      key={mat}
                      className="p-3 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-800 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step-by-Step Sequence */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Roteiro Didático Passo a Passo
                </h4>
                <div className="space-y-2.5">
                  {selectedPlan.steps.map((step) => (
                    <div
                      key={step.phaseTitle}
                      className="p-4 rounded-xl bg-white border border-stone-200 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-stone-900">
                        <span>{step.phaseTitle}</span>
                        <span className="font-mono text-emerald-800">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bridge with Family Module */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <p className="text-xs font-bold text-amber-950">
                  Ponte Escola-Família (Integração com a Área da Criança):
                </p>
                <p className="text-xs text-amber-900">
                  {selectedPlan.familyBridgeActivity}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              {selectedPlan.relatedCatalogItemId && (
                <button
                  type="button"
                  onClick={() => {
                    const found = catalog.find(
                      (i) => i.id === selectedPlan.relatedCatalogItemId
                    );
                    if (found) {
                      setSelectedPlan(null);
                      onOpenInteractiveItem(found);
                    }
                  }}
                  className="px-4 py-2 rounded-xl border border-emerald-700 text-emerald-900 hover:bg-emerald-50 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  Projetar Livro/Jogo Relacionado na Lousa
                </button>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleApplyToClassroom(selectedPlan);
                    setSelectedPlan(null);
                  }}
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  Registrar Aula Aplicada em {activeClassroom.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
