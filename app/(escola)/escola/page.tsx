'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Users,
  Plus,
  BookOpen,
  Gamepad2,
  Package,
  Compass,
  FileText,
  Play,
  Lock,
  Unlock,
  Building2,
  ClipboardCheck,
  CheckCircle2,
  Music,
  ShoppingBag,
  TreePine,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { EducationalItem } from '@/types/vivilandia';
import { LessonPlansLibrary } from '@/components/escola/lesson-plans-library';
import { BnccPlanner } from '@/components/escola/BnccPlanner';
import { InteractivePlayerModal } from '@/components/interactive-player-modal';
import { VivilandiaMusicPlayer } from '@/components/crianca/VivilandiaMusicPlayer';
import { ProductCatalog } from '@/components/commerce/ProductCatalog';
import { GamificationHub } from '@/components/crianca/GamificationHub';
import {
  HybridCartTriggerButton,
  HybridCartDrawer,
} from '@/components/commerce/HybridCartDrawer';

type SchoolPortalTab =
  | 'gerador_bncc'
  | 'planos_aula'
  | 'turmas_rubricas'
  | 'materiais_sala'
  | 'radio_escola'
  | 'loja_escola'
  | 'horta_coletiva';

export default function EscolaB2BPage() {
  const {
    classrooms,
    catalog,
    lessonPlans,
    schoolTenant,
    setSchoolLicensePlan,
    addClassroom,
    updateRubricLevel,
  } = useVivilandia();

  const [activeTab, setActiveTab] = useState<SchoolPortalTab>('gerador_bncc');
  const [selectedClassroomId, setSelectedClassroomId] = useState<string>(
    classrooms[0]?.id || 'turma-jardim-1'
  );
  const [showNewClassModal, setShowNewClassModal] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassAge, setNewClassAge] = useState('Pré-Escola (4 a 6 anos)');
  const [newClassTeacher, setNewClassTeacher] = useState('');
  const [newClassStudents, setNewClassStudents] = useState(16);
  const [newClassGarden, setNewClassGarden] = useState(
    'Canteiro de Sementes e Composteira Sensorial'
  );

  // Interactive Smartboard Player Modal
  const [smartboardItem, setSmartboardItem] = useState<EducationalItem | null>(
    null
  );

  const selectedClassroom =
    classrooms.find((c) => c.id === selectedClassroomId) || classrooms[0];

  const isFullLicense =
    schoolTenant.licensePlan === 'PARTNER_FULL_ECOSYSTEM' ||
    schoolTenant.licensePlan === 'PARTNER_STANDARD';

  const handleCreateClassroom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim() || !newClassTeacher.trim()) return;
    addClassroom(
      newClassName.trim(),
      newClassAge,
      newClassTeacher.trim(),
      newClassStudents,
      newClassGarden.trim()
    );
    setNewClassName('');
    setNewClassTeacher('');
    setShowNewClassModal(false);
  };

  const levelLabels: Record<1 | 2 | 3 | 4, string> = {
    1: '1 · Inicial',
    2: '2 · Em Desenvolvimento',
    3: '3 · Consolidado',
    4: '4 · Autônomo',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-stone-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Vivilândia · Escolas B2B
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link
              href="/"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Vitrine Pública
            </Link>
            <Link
              href="/escola"
              className="text-emerald-900 font-semibold underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Portal da Escola
            </Link>
            <Link
              href="/escola/acesso"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Acesso Institucional
            </Link>
            <Link
              href="/pais"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Módulo Família
            </Link>
            <Link
              href="/backoffice"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Backoffice Gestora
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowNewClassModal(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Cadastrar Nova Turma
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 space-y-10">
        {/* Institutional Header & License Control Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-7 flex flex-col justify-between space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-emerald-800">
                  Módulo Independente B2B · Educação Infantil & BNCC
                </p>
                <h1
                  className="text-2xl md:text-3xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {schoolTenant.institutionName}
                </h1>
                <p className="text-xs text-stone-500">
                  CNPJ: <span className="font-mono">{schoolTenant.cnpj}</span> ·{' '}
                  {schoolTenant.cityState} · Coordenação:{' '}
                  <strong className="text-stone-800">
                    {schoolTenant.coordinatorName}
                  </strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <HybridCartTriggerButton />
                <Link
                  href="/escola/acesso"
                  className="px-3.5 py-2 rounded-xl border border-stone-200 hover:bg-stone-100 text-xs font-semibold text-stone-700 flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-800" />
                  Credenciar / Trocar Escola
                </Link>
              </div>
            </div>

            {/* Active Classroom Quick Selector */}
            <div className="pt-3 border-t border-stone-100 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-stone-700">
                  Turma Ativa em Sala / Canteiro ({classrooms.length} turmas):
                </span>
                <button
                  type="button"
                  onClick={() => setShowNewClassModal(true)}
                  className="font-semibold text-emerald-800 hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Nova Turma
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {classrooms.map((cls) => (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setSelectedClassroomId(cls.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      cls.id === selectedClassroom.id
                        ? 'bg-emerald-900 text-white border-emerald-950'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                    }`}
                  >
                    {cls.name} ({cls.studentsCount} alunos)
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right B2B License Status Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F3EFEA] border border-stone-200 p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-600">
                <span className="font-semibold">Licenciamento Escolar B2B</span>
                <GraduationCap className="w-5 h-5 text-emerald-800" />
              </div>
              <h2
                className="text-2xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {isFullLicense
                  ? 'Licença Parceira Ecossistema BNCC (Completa)'
                  : 'Licença Degustação Escolar (TRIAL Gratuito)'}
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                {isFullLicense
                  ? 'Sua escola tem acesso liberado a todos os planos de aula da Prof.ª Dra. Vivi Pretz, rubricas BNCC e projeção ilimitada de livros e jogos na lousa.'
                  : 'No modo TRIAL Gratuito, os educadores acessam os planos de aula e materiais marcados como Gratuitos. Ative a Licença Parceira para liberar todo o currículo.'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-stone-200 flex items-center justify-between text-xs">
              <span className="text-stone-600">Cota de Alunos Licenciados:</span>
              <span className="font-mono tabular-nums font-bold text-emerald-900">
                {schoolTenant.activeStudentsCount} /{' '}
                {schoolTenant.licensedStudentQuota} alunos ativos
              </span>
            </div>

            <div>
              {isFullLicense ? (
                <button
                  type="button"
                  onClick={() => setSchoolLicensePlan('TRIAL')}
                  className="w-full py-2.5 px-4 rounded-xl border border-stone-300 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Simular Modo Degustação Gratuita (TRIAL)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setSchoolLicensePlan('PARTNER_FULL_ECOSYSTEM')
                  }
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Ativar Licença Parceira Ecossistema BNCC (Liberar Tudo)
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 4-Tab Portal Navigation */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4">
            <button
              type="button"
              onClick={() => setActiveTab('gerador_bncc')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'gerador_bncc'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Compass className="w-4 h-4" />
              1. Gerador de Trilhas BNCC & Relatório Pedagógico
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('planos_aula')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'planos_aula'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              2. Biblioteca de Planos de Aula Dra. Vivi ({lessonPlans.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('turmas_rubricas')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'turmas_rubricas'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              3. Gestão de Turmas & Rubricas BNCC ({classrooms.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('materiais_sala')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'materiais_sala'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              4. Materiais Pedagógicos & Projeção em Sala ({catalog.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('radio_escola')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'radio_escola'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Music className="w-4 h-4" />
              5. Rádio & Músicas na Sala de Aula
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('loja_escola')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'loja_escola'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              6. Kits Escolares & Combos Phygital
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('horta_coletiva')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'horta_coletiva'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <TreePine className="w-4 h-4 text-emerald-400" />
              7. Horta Coletiva & Gamificação da Turma
            </button>
          </div>

          {/* Tab 0: Gerador Inteligente de Trilhas BNCC e Relatório Pedagógico */}
          {activeTab === 'gerador_bncc' && (
            <BnccPlanner
              activeClassroom={selectedClassroom}
              onOpenInteractiveItem={(item) => setSmartboardItem(item)}
            />
          )}

          {/* Tab 1: Biblioteca de Planos de Aula da Dra. Vivi Pretz */}
          {activeTab === 'planos_aula' && (
            <LessonPlansLibrary
              activeClassroom={selectedClassroom}
              onOpenInteractiveItem={(item) => setSmartboardItem(item)}
            />
          )}

          {/* Tab 2: Gestão de Turmas & Rubricas BNCC */}
          {activeTab === 'turmas_rubricas' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Classrooms List (4 cols) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-stone-900">
                    Turmas Cadastradas ({classrooms.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowNewClassModal(true)}
                    className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Nova Turma
                  </button>
                </div>

                <div className="space-y-3">
                  {classrooms.map((cls) => {
                    const isSelected = cls.id === selectedClassroom.id;
                    const pct = Math.round(
                      (cls.completedActivities / cls.totalActivities) * 100
                    );
                    return (
                      <button
                        key={cls.id}
                        type="button"
                        onClick={() => setSelectedClassroomId(cls.id)}
                        className={`w-full text-left p-5 rounded-2xl border transition-all space-y-3 ${
                          isSelected
                            ? 'bg-emerald-900 text-white border-emerald-950'
                            : 'bg-white hover:bg-stone-50 text-stone-900 border-stone-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-base font-bold leading-snug">
                              {cls.name}
                            </p>
                            <p
                              className={`text-xs mt-0.5 ${
                                isSelected
                                  ? 'text-emerald-200'
                                  : 'text-stone-500'
                              }`}
                            >
                              {cls.teacherName} · {cls.ageGroup}
                            </p>
                          </div>
                          <span
                            className={`text-xs font-mono tabular-nums font-semibold shrink-0 ${
                              isSelected ? 'text-amber-300' : 'text-emerald-800'
                            }`}
                          >
                            {cls.studentsCount} alunos
                          </span>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono tabular-nums">
                            <span>Trilha Anual BNCC</span>
                            <span>
                              {cls.completedActivities}/{cls.totalActivities} (
                              {pct}%)
                            </span>
                          </div>
                          <div
                            className={`w-full h-2 rounded-full overflow-hidden ${
                              isSelected ? 'bg-emerald-950' : 'bg-stone-100'
                            }`}
                          >
                            <div
                              className={`h-full rounded-full ${
                                isSelected ? 'bg-amber-400' : 'bg-emerald-700'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Selected Classroom Rubric Assessment Matrix (8 cols) */}
              <div className="lg:col-span-8 rounded-2xl bg-white border border-stone-200 p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
                    <div>
                      <p className="text-xs font-semibold text-emerald-800">
                        Matriz de Avaliação Formativa por Rubricas (BNCC)
                      </p>
                      <h2
                        className="text-2xl font-bold text-stone-900"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {selectedClassroom.name}
                      </h2>
                      <p className="text-xs text-stone-600 mt-0.5">
                        Status do Canteiro Escolar:{' '}
                        <strong>{selectedClassroom.gardenStatus}</strong>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono tabular-nums text-stone-500">
                        Docente: {selectedClassroom.teacherName}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {selectedClassroom.rubrics.map((rub) => (
                      <div
                        key={rub.id}
                        className="p-5 rounded-xl bg-stone-50 border border-stone-200/90 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <p className="text-sm font-bold text-stone-900">
                            {rub.competency}
                          </p>
                          <span className="text-xs font-mono font-semibold text-emerald-800 shrink-0">
                            Código BNCC: {rub.bnccCode}
                          </span>
                        </div>

                        <p className="text-xs text-stone-600">
                          Observação docente: {rub.notes}
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {([1, 2, 3, 4] as const).map((lvl) => {
                            const active = rub.level === lvl;
                            return (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() =>
                                  updateRubricLevel(
                                    selectedClassroom.id,
                                    rub.id,
                                    lvl
                                  )
                                }
                                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                  active
                                    ? 'bg-emerald-800 text-white'
                                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                                }`}
                              >
                                {levelLabels[lvl]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span>
                    Planos de aula já aplicados nesta turma:{' '}
                    <strong className="font-mono text-stone-900">
                      {(selectedClassroom.appliedLessonPlanIds || []).length}
                    </strong>
                  </span>
                  <span className="font-semibold text-emerald-800">
                    Avaliação sincronizada em tempo real
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Materiais Pedagógicos & Projeção em Sala */}
          {activeTab === 'materiais_sala' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-800">
                  Recursos Multimídia, Kits de Plantio e Guias Digitais
                </p>
                <h2
                  className="text-2xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Acervo Pedagógico para Uso em Sala de Aula e Canteiro
                </h2>
                <p className="text-xs text-stone-600">
                  Projete os livros narrados e jogos educativos na lousa digital para a turma <strong>{selectedClassroom.name}</strong> ou baixe os materiais de apoio.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {catalog.map((item) => {
                  const isFree =
                    item.accessType === 'FREE' || item.accessTier === 'gratuito';
                  const isUnlockedForSchool = isFree || isFullLicense;
                  const isInteractive =
                    item.format === 'INTERACTIVE_BOOK' ||
                    item.format === 'INTERACTIVE_GAME';

                  return (
                    <div
                      key={item.id}
                      className="p-6 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between space-y-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span
                            className={`font-semibold flex items-center gap-1 ${
                              isUnlockedForSchool
                                ? 'text-emerald-800'
                                : 'text-amber-800'
                            }`}
                          >
                            {isUnlockedForSchool ? (
                              <>
                                <Unlock className="w-3.5 h-3.5" />
                                {isFree ? 'Acesso Livre' : 'Licenciado Escola'}
                              </>
                            ) : (
                              <>
                                <Lock className="w-3.5 h-3.5" />
                                Exclusivo Licença Parceira
                              </>
                            )}
                          </span>
                          <span className="text-stone-500">
                            Pilar {item.pillar}
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
                            {item.format === 'INTERACTIVE_BOOK' && (
                              <BookOpen className="w-5 h-5 text-emerald-800" />
                            )}
                            {item.format === 'INTERACTIVE_GAME' && (
                              <Gamepad2 className="w-5 h-5 text-emerald-800" />
                            )}
                            {item.format === 'PHYSICAL' && (
                              <Package className="w-5 h-5 text-amber-800" />
                            )}
                            {item.format === 'DIGITAL' && (
                              <Compass className="w-5 h-5 text-orange-800" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-stone-900 leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-xs text-stone-500 mt-0.5">
                              {item.scientificTopic} · {item.ageRange}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                        <span className="text-xs text-stone-500">
                          {item.durationOrPages}
                        </span>

                        {isUnlockedForSchool ? (
                          isInteractive ? (
                            <button
                              type="button"
                              onClick={() => setSmartboardItem(item)}
                              className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                            >
                              <Play className="w-3.5 h-3.5" />
                              Projetar para a Turma
                            </button>
                          ) : (
                            <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Liberado p/
                              Docentes
                            </span>
                          )
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setSchoolLicensePlan('PARTNER_FULL_ECOSYSTEM')
                            }
                            className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            Liberar com Licença
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 5: Rádio & Músicas na Sala de Aula */}
          {activeTab === 'radio_escola' && (
            <VivilandiaMusicPlayer mode="SCHOOL" />
          )}

          {/* Tab 6: Kits Escolares & Combos Phygital */}
          {activeTab === 'loja_escola' && <ProductCatalog variant="PARENT" />}

          {/* Tab 7: Horta Coletiva & Gamificação da Turma */}
          {activeTab === 'horta_coletiva' && (
            <div className="rounded-3xl bg-white border border-stone-200 p-6 shadow-sm">
              <GamificationHub
                mode="SCHOOL"
                childName={selectedClassroom.name}
              />
            </div>
          )}
        </section>
      </main>

      {/* Modal Cadastrar Nova Turma */}
      {showNewClassModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateClassroom}
            className="w-full max-w-md rounded-2xl bg-white border border-stone-200 p-6 space-y-5 shadow-xl"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-stone-900">
                Cadastrar Nova Turma Escolar
              </h3>
              <p className="text-xs text-stone-600">
                Vincule uma turma à Trilha Anual de Educação Ambiental da Dra. Vivi Pretz.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nome da Turma
                </label>
                <input
                  type="text"
                  required
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="Ex: Pré-Escola II — Pequenos Botânicos"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Professor(a) Responsável
                </label>
                <input
                  type="text"
                  required
                  value={newClassTeacher}
                  onChange={(e) => setNewClassTeacher(e.target.value)}
                  placeholder="Ex: Prof.ª Beatriz Nunes"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Faixa Etária
                  </label>
                  <select
                    value={newClassAge}
                    onChange={(e) => setNewClassAge(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm bg-white"
                  >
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

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nº de Crianças
                  </label>
                  <input
                    type="number"
                    min={4}
                    max={35}
                    value={newClassStudents}
                    onChange={(e) => setNewClassStudents(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Projeto / Status Atual do Canteiro da Turma
                </label>
                <input
                  type="text"
                  value={newClassGarden}
                  onChange={(e) => setNewClassGarden(e.target.value)}
                  placeholder="Ex: Cultivo de Girassóis e Tomate-Cereja"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewClassModal(false)}
                className="px-4 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-700"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold"
              >
                Salvar Turma
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Smartboard Projection Modal for Interactive Books & Games */}
      <InteractivePlayerModal
        item={smartboardItem}
        onClose={() => setSmartboardItem(null)}
        isChildMode={true}
      />

      {/* Hybrid Cart Drawer (SaaS + E-commerce) */}
      <HybridCartDrawer />
    </div>
  );
}
