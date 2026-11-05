'use client';

import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Unlock,
  Lock,
  BookOpen,
  Gamepad2,
  Package,
  Compass,
  Search,
  Play,
  Users,
  GraduationCap,
  Layers,
  CheckCircle2,
  RotateCcw,
  GitBranch,
  CreditCard,
  ShoppingBag,
  Music,
  Award,
} from 'lucide-react';
import {
  useVivilandia,
  UpsertItemInput,
} from '@/context/vivilandia-context';
import {
  ContentFormat,
  EducationalItem,
  PedagogicalPillar,
} from '@/types/vivilandia';
import { PublicationFormModal } from '@/components/backoffice/publication-form-modal';
import { VisualBookEditor } from '@/components/backoffice/visual-book-editor';
import { PlansManagement } from '@/components/backoffice/PlansManagement';
import { CommerceAndInventoryManager } from '@/components/backoffice/CommerceAndInventoryManager';
import { MusicRadioManager } from '@/components/backoffice/MusicRadioManager';
import { GamificationRulesAdmin } from '@/components/backoffice/GamificationRulesAdmin';
import { InteractivePlayerModal } from '@/components/interactive-player-modal';

type FormatFilter = 'ALL' | ContentFormat;
type AccessFilter = 'ALL' | 'FREE' | 'PAID';
type PillarFilter = 'ALL' | PedagogicalPillar;
type WorkspaceSection =
  | 'catalogo'
  | 'editor-livros'
  | 'planos-saas'
  | 'loja-hibrida'
  | 'radio-musicas'
  | 'gamificacao'
  | 'usuarios';

export default function BackofficeGestoraPage() {
  const {
    catalog,
    interactiveBooks,
    subscriptionPlans,
    musicTracks,
    adminUser,
    parentUser,
    schoolTenant,
    family,
    toggleItemAccessTier,
    addCatalogItem,
    updateCatalogItem,
    deleteCatalogItem,
    setSubscriptionTier,
  } = useVivilandia();

  const [activeSection, setActiveSection] =
    useState<WorkspaceSection>('catalogo');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('ALL');
  const [accessFilter, setAccessFilter] = useState<AccessFilter>('ALL');
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state for Create / Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EducationalItem | null>(null);

  // Interactive preview modal state
  const [previewItem, setPreviewItem] = useState<EducationalItem | null>(null);
  const [visualEditorBookId, setVisualEditorBookId] = useState<
    string | undefined
  >(undefined);

  // Feedback banner state
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackMessage(msg);
  };

  const filteredCatalog = catalog.filter((item) => {
    const matchesFormat =
      formatFilter === 'ALL' || item.format === formatFilter;
    const isFree = item.accessType === 'FREE' || item.accessTier === 'gratuito';
    const matchesAccess =
      accessFilter === 'ALL' ||
      (accessFilter === 'FREE' && isFree) ||
      (accessFilter === 'PAID' && !isFree);
    const matchesPillar =
      pillarFilter === 'ALL' || item.pillar === pillarFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.scientificTopic.toLowerCase().includes(q) ||
      (item.bnccCodes || []).some((c) => c.toLowerCase().includes(q));

    return matchesFormat && matchesAccess && matchesPillar && matchesSearch;
  });

  const totalItems = catalog.length;
  const freeItemsCount = catalog.filter(
    (i) => i.accessType === 'FREE' || i.accessTier === 'gratuito'
  ).length;
  const paidItemsCount = totalItems - freeItemsCount;
  const interactiveCount = catalog.filter(
    (i) => i.format === 'INTERACTIVE_BOOK' || i.format === 'INTERACTIVE_GAME'
  ).length;

  const handleOpenCreate = (presetFormat?: ContentFormat) => {
    setEditingItem(null);
    if (presetFormat) {
      setFormatFilter(presetFormat);
    }
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item: EducationalItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleSaveItem = (data: UpsertItemInput, editingId?: string) => {
    if (editingId) {
      updateCatalogItem(editingId, data);
      showToast(
        `Publicação "${data.title}" atualizada com sucesso (${
          data.accessTier === 'gratuito' ? 'GRATUITA' : 'PAGA / PREMIUM'
        }).`
      );
    } else {
      addCatalogItem(data);
      showToast(
        `Nova publicação "${data.title}" adicionada ao acervo (${
          data.accessTier === 'gratuito' ? 'GRATUITA' : 'PAGA / PREMIUM'
        }).`
      );
    }
    setIsFormOpen(false);
    setEditingItem(null);
  };

  const handleQuickToggleAccess = (item: EducationalItem) => {
    const wasFree =
      item.accessType === 'FREE' || item.accessTier === 'gratuito';
    toggleItemAccessTier(item.id);
    showToast(
      `Regra de acesso alterada: "${item.title}" agora é ${
        wasFree
          ? 'PAGO / PREMIUM (Exige assinatura ou compra)'
          : 'GRATUITO (Liberado para todas as famílias e crianças)'
      }.`
    );
  };

  const getFormatLabel = (format: ContentFormat) => {
    switch (format) {
      case 'INTERACTIVE_BOOK':
        return 'Livro Interativo';
      case 'INTERACTIVE_GAME':
        return 'Jogo Educativo';
      case 'DIGITAL':
        return 'Material Digital';
      case 'PHYSICAL':
        return 'Material Físico';
    }
  };

  const getAudienceLabel = (audience: EducationalItem['targetAudience']) => {
    switch (audience) {
      case 'CHILD':
        return 'Criança (Vivilândia)';
      case 'PARENTS':
        return 'Família / Pais';
      case 'SCHOOL':
        return 'Escola (B2B)';
    }
  };

  const resetAllFilters = () => {
    setFormatFilter('ALL');
    setAccessFilter('ALL');
    setPillarFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="flex-1 max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row">
      {/* Left Workspace Sidebar (260px on Desktop) */}
      <aside className="w-full lg:w-[260px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-stone-200 p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          {/* Curator Profile Summary */}
          <div className="pb-4 border-b border-stone-200 space-y-1">
            <p className="text-xs font-semibold text-emerald-800">
              Gestora & Curadora
            </p>
            <p className="text-sm font-bold text-stone-900">{adminUser.name}</p>
            <p className="text-[11px] text-stone-500 leading-snug">
              Plantar, Colher e Cozinhar
            </p>
          </div>

          {/* Primary Workspace Views */}
          <div className="space-y-1">
            <p className="px-2.5 text-[11px] font-semibold text-stone-400">
              Painel de Gestão
            </p>
            <button
              type="button"
              onClick={() => setActiveSection('catalogo')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'catalogo'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Acervo & Publicações
              </span>
              <span className="font-mono tabular-nums">{totalItems}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('editor-livros')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'editor-livros'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <GitBranch className="w-4 h-4" />
                Editor Visual de Livros
              </span>
              <span className="font-mono tabular-nums">
                {interactiveBooks.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('planos-saas')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'planos-saas'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Planos Mensal & Anual
              </span>
              <span className="font-mono tabular-nums">
                {subscriptionPlans.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('loja-hibrida')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'loja-hibrida'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                E-commerce & Combos Phygital
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                VIP
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('radio-musicas')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'radio-musicas'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <Music className="w-4 h-4" />
                Rádio & Músicas Vivilândia
              </span>
              <span className="font-mono tabular-nums">
                {musicTracks.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('gamificacao')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'gamificacao'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Gamificação & Medalhas
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">
                Novo
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('usuarios')}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeSection === 'usuarios'
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Famílias & Escolas
              </span>
              <span className="font-mono tabular-nums">2</span>
            </button>
          </div>

          {/* Quick Format Filters in Sidebar */}
          {activeSection === 'catalogo' && (
            <div className="space-y-1 pt-2 border-t border-stone-200">
              <p className="px-2.5 text-[11px] font-semibold text-stone-400">
                Filtrar por Formato
              </p>
              {(
                [
                  { id: 'ALL', label: 'Todos os Formatos', icon: Layers },
                  {
                    id: 'INTERACTIVE_BOOK',
                    label: 'Livros Interativos',
                    icon: BookOpen,
                  },
                  {
                    id: 'INTERACTIVE_GAME',
                    label: 'Jogos Educativos',
                    icon: Gamepad2,
                  },
                  {
                    id: 'DIGITAL',
                    label: 'Materiais Digitais',
                    icon: Compass,
                  },
                  {
                    id: 'PHYSICAL',
                    label: 'Materiais Físicos',
                    icon: Package,
                  },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = formatFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFormatFilter(item.id)}
                    className={`w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${
                      active
                        ? 'bg-stone-200/80 text-stone-950 font-semibold'
                        : 'text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-emerald-800" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Create Action in Sidebar Bottom */}
        <div className="pt-4 border-t border-stone-200">
          <button
            type="button"
            onClick={() => handleOpenCreate()}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Cadastrar Publicação
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-x-hidden">
        {/* Top Header & Primary CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-800">
              Backoffice Administrativo · Plantar, Colher e Cozinhar
            </p>
            <h1
              className="text-2xl md:text-3xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {activeSection === 'catalogo'
                ? 'Gestão de Livros, Jogos e Materiais (Gratuitos vs. Pagos)'
                : activeSection === 'editor-livros'
                ? 'Editor Visual de Livros Interativos (Páginas, Hotspots & Escolhas Ramificadas)'
                : activeSection === 'planos-saas'
                ? 'Gestão de Planos de Assinatura (Mensal & Anual • Família e Escola)'
                : activeSection === 'loja-hibrida'
                ? 'E-commerce Híbrido, Estoque & Combos Phygital'
                : activeSection === 'radio-musicas'
                ? 'Rádio & Músicas Pedagógicas da Vivilândia'
                : activeSection === 'gamificacao'
                ? 'Regras de Gamificação, Moedas Pedagógicas & Medalhas Ecológicas'
                : 'Visão de Assinantes: Famílias (B2C) e Escolas Parceiras (B2B)'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveSection(
                  activeSection === 'planos-saas' ? 'catalogo' : 'planos-saas'
                )
              }
              className="px-4 py-2.5 rounded-xl border border-amber-500 bg-amber-50 text-amber-950 hover:bg-amber-100 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <CreditCard className="w-4 h-4" />
              {activeSection === 'planos-saas'
                ? 'Ver Catálogo'
                : 'Planos Mensal/Anual'}
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveSection(
                  activeSection === 'editor-livros'
                    ? 'catalogo'
                    : 'editor-livros'
                )
              }
              className="px-4 py-2.5 rounded-xl border border-emerald-800 text-emerald-900 hover:bg-emerald-50 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <GitBranch className="w-4 h-4" />
              {activeSection === 'editor-livros'
                ? 'Ver Tabela do Catálogo'
                : 'Editor Visual de Livros'}
            </button>
            <button
              type="button"
              onClick={() => handleOpenCreate()}
              className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Nova Publicação
            </button>
          </div>
        </div>

        {/* Real-Time Feedback Notification Banner */}
        {feedbackMessage && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className="font-medium">{feedbackMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedbackMessage(null)}
              className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0"
            >
              Dispensar
            </button>
          </div>
        )}

        {/* KPI Summary Row (Tabular Numerals) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-white border border-stone-200">
            <p className="text-xs text-stone-500">Total no Acervo</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-stone-900 mt-1">
              {totalItems} Itens
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Sincronizados em toda a plataforma
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white border border-stone-200">
            <p className="text-xs text-stone-500">Liberados (Gratuitos / FREE)</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-emerald-800 mt-1">
              {freeItemsCount} Itens
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Abertos para degustação e impacto social
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white border border-stone-200">
            <p className="text-xs text-stone-500">Exclusivos (Pagos / PAID)</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-amber-800 mt-1">
              {paidItemsCount} Itens
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Assinatura Família Semeadora ou Loja
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white border border-stone-200">
            <p className="text-xs text-stone-500">Livros & Jogos Vivilândia</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-stone-900 mt-1">
              {interactiveCount} Ativos
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Com narração em voz e missões
            </p>
          </div>
        </div>

        {activeSection === 'catalogo' ? (
          <div className="space-y-5">
            {/* Search and Filter Toolbar */}
            <div className="p-4 rounded-xl bg-white border border-stone-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por título, tema agronômico ou código BNCC..."
                  className="w-full pl-9 pr-4 py-2 rounded-lg border border-stone-200 text-xs text-stone-900 focus:outline-none focus:border-emerald-800"
                />
              </div>

              {/* Segmented Filter Controls */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Access Filter */}
                <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
                  {(
                    [
                      { id: 'ALL', label: 'Todos' },
                      { id: 'FREE', label: 'Gratuitos (FREE)' },
                      { id: 'PAID', label: 'Pagos (PAID)' },
                    ] as const
                  ).map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setAccessFilter(acc.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        accessFilter === acc.id
                          ? 'bg-white text-stone-900 shadow-2xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {acc.label}
                    </button>
                  ))}
                </div>

                {/* Pillar Filter */}
                <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
                  {(
                    [
                      { id: 'ALL', label: 'Todos Pilares' },
                      { id: 'Plantar', label: 'Plantar' },
                      { id: 'Colher', label: 'Colher' },
                      { id: 'Cozinhar', label: 'Cozinhar' },
                    ] as const
                  ).map((pil) => (
                    <button
                      key={pil.id}
                      type="button"
                      onClick={() => setPillarFilter(pil.id)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        pillarFilter === pil.id
                          ? 'bg-white text-stone-900 shadow-2xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {pil.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Data Table or Empty State */}
            {filteredCatalog.length === 0 ? (
              <div className="p-12 rounded-2xl bg-white border border-stone-200 text-center space-y-4">
                <p className="text-base font-bold text-stone-900">
                  Nenhuma publicação encontrada com os filtros atuais
                </p>
                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  Limpe a busca ou cadastre um novo livro interativo, jogo educativo ou material físico/digital.
                </p>
                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100 flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Limpar Filtros
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenCreate()}
                    className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Cadastrar Publicação
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-white border border-stone-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
                        <th className="py-3.5 px-5">
                          Publicação & Tópico Agronômico
                        </th>
                        <th className="py-3.5 px-4">Formato & Público</th>
                        <th className="py-3.5 px-4">Pilar · Idade</th>
                        <th className="py-3.5 px-4 text-right">Preço / Estoque</th>
                        <th className="py-3.5 px-5">
                          Toggle Rápido (Gratuito vs. Pago)
                        </th>
                        <th className="py-3.5 px-5 text-right">
                          Editar / Testar / Excluir
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-sm">
                      {filteredCatalog.map((item) => {
                        const isFree =
                          item.accessType === 'FREE' ||
                          item.accessTier === 'gratuito';
                        const isInteractive =
                          item.format === 'INTERACTIVE_BOOK' ||
                          item.format === 'INTERACTIVE_GAME';

                        return (
                          <tr
                            key={item.id}
                            className="hover:bg-stone-50/90 transition-colors"
                          >
                            {/* Title & Scientific metadata */}
                            <td className="py-3.5 px-5 max-w-xs">
                              <p className="font-bold text-stone-900 leading-snug">
                                {item.title}
                              </p>
                              <p className="text-xs text-stone-500 mt-0.5 truncate">
                                {item.scientificTopic} · {item.durationOrPages}
                              </p>
                            </td>

                            {/* Format & Target Audience */}
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <p className="text-xs font-semibold text-stone-800">
                                {getFormatLabel(item.format)}
                              </p>
                              <p className="text-[11px] text-stone-500 mt-0.5">
                                {getAudienceLabel(item.targetAudience)}
                              </p>
                            </td>

                            {/* Pillar & Age Range */}
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <p className="text-xs font-semibold text-emerald-900">
                                {item.pillar}
                              </p>
                              <p className="text-[11px] font-mono tabular-nums text-stone-500 mt-0.5">
                                {item.ageRange}
                              </p>
                            </td>

                            {/* Price & Stock (Tabular Numerals, Right-aligned) */}
                            <td className="py-3.5 px-4 text-right whitespace-nowrap font-mono tabular-nums">
                              <p className="text-xs font-bold text-stone-900">
                                {isFree
                                  ? 'R$ 0,00'
                                  : `R$ ${(item.priceBRL ?? item.price ?? 0)
                                      .toFixed(2)
                                      .replace('.', ',')}`}
                              </p>
                              {item.format === 'PHYSICAL' && (
                                <p className="text-[11px] text-stone-500 mt-0.5">
                                  Estoque: {item.stockQuantity ?? 30} un.
                                </p>
                              )}
                            </td>

                            {/* Quick Toggle Button (FREE <-> PAID) */}
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleQuickToggleAccess(item)}
                                className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                                  isFree
                                    ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border border-emerald-300'
                                    : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300'
                                }`}
                                title="Clique para alternar instantaneamente entre Gratuito e Pago"
                              >
                                {isFree ? (
                                  <>
                                    <Unlock className="w-3.5 h-3.5 text-emerald-800" />
                                    <span>GRATUITO · Tornar Pago</span>
                                  </>
                                ) : (
                                  <>
                                    <Lock className="w-3.5 h-3.5 text-amber-800" />
                                    <span>PAGO · Tornar Gratuito</span>
                                  </>
                                )}
                              </button>
                            </td>

                            {/* Row Actions: Preview, Edit, Delete */}
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center justify-end gap-1.5">
                                {item.format === 'INTERACTIVE_BOOK' && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setVisualEditorBookId(item.id);
                                      setActiveSection('editor-livros');
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-800 hover:text-white text-emerald-900 border border-emerald-300 text-xs font-bold flex items-center gap-1 transition-colors"
                                    title="Abrir no Editor Visual de Nós, Hotspots e Escolhas"
                                  >
                                    <GitBranch className="w-3.5 h-3.5" />
                                    Editor Visual
                                  </button>
                                )}

                                {isInteractive && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewItem(item)}
                                    className="px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-800 hover:text-white text-stone-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                                    title="Simular livro/jogo"
                                  >
                                    <Play className="w-3.5 h-3.5" />
                                    Testar
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleOpenEdit(item)}
                                  className="px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                                  title="Editar publicação"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  Editar
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteCatalogItem(item.id);
                                    showToast(
                                      `Publicação "${item.title}" removida do catálogo.`
                                    );
                                  }}
                                  className="p-1.5 rounded-lg text-stone-400 hover:text-red-700 hover:bg-red-50 transition-colors"
                                  aria-label={`Excluir ${item.title}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : activeSection === 'editor-livros' ? (
          /* Section 1.5: Editor Visual de Livros Interativos */
          <VisualBookEditor
            initialBookId={visualEditorBookId}
            onNotify={showToast}
          />
        ) : activeSection === 'planos-saas' ? (
          /* Section 1.8: Gestão de Planos Mensal e Anual (Família e Escola) */
          <PlansManagement onNotify={showToast} />
        ) : activeSection === 'loja-hibrida' ? (
          /* Section 1.9: E-commerce, Estoque, Descontos VIP e Combos Phygital */
          <CommerceAndInventoryManager />
        ) : activeSection === 'radio-musicas' ? (
          /* Section 1.95: Gestão da Rádio & Músicas da Vivilândia */
          <MusicRadioManager />
        ) : activeSection === 'gamificacao' ? (
          /* Section 1.98: Regras de Gamificação e Medalhas Ecológicas */
          <GamificationRulesAdmin />
        ) : (
          /* Section 2: Famílias & Escolas (Tenants Overview) */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Family Tenant Card */}
            <div className="rounded-xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="font-semibold text-emerald-800">
                    Conta Familiar Ativa (Módulo Família)
                  </span>
                  <Users className="w-4 h-4 text-emerald-800" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-900">
                    {parentUser.name}
                  </h3>
                  <p className="text-xs text-stone-500">
                    {parentUser.email} · Plano atual:{' '}
                    <strong className="text-stone-900">
                      {parentUser.subscriptionPlanName}
                    </strong>
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-stone-700">
                    Perfis Infantis Vinculados ({parentUser.children.length}):
                  </p>
                  {parentUser.children.map((ch) => (
                    <div
                      key={ch.id}
                      className="p-3 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-stone-900">
                          {ch.name}
                        </span>{' '}
                        <span className="text-stone-500">({ch.age} anos)</span>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-emerald-800">
                        {ch.goldenSeeds} Sementes Douradas
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                <span className="text-xs text-stone-500">
                  Simular status de assinatura da família:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextTier =
                      family.subscriptionTier === 'gratuito'
                        ? 'premium'
                        : 'gratuito';
                    setSubscriptionTier(nextTier);
                    showToast(
                      `Assinatura da família ${parentUser.name} alterada para ${
                        nextTier === 'premium'
                          ? 'Família Semeadora (Premium)'
                          : 'Explorador (Gratuito)'
                      }.`
                    );
                  }}
                  className="px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  Alternar Plano da Família (
                  {family.subscriptionTier === 'premium'
                    ? 'Premium → Gratuito'
                    : 'Gratuito → Premium'}
                  )
                </button>
              </div>
            </div>

            {/* School Tenant Card */}
            <div className="rounded-xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="font-semibold text-emerald-800">
                    Instituição Parceira Ativa (Módulo Escola B2B)
                  </span>
                  <GraduationCap className="w-4 h-4 text-emerald-800" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-900">
                    {schoolTenant.institutionName}
                  </h3>
                  <p className="text-xs text-stone-500">
                    CNPJ: <span className="font-mono">{schoolTenant.cnpj}</span>{' '}
                    · {schoolTenant.cityState} · Coord.{' '}
                    {schoolTenant.coordinatorName}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-stone-700">
                    Turmas Cadastradas ({schoolTenant.classrooms.length}):
                  </p>
                  {schoolTenant.classrooms.map((cls) => (
                    <div
                      key={cls.id}
                      className="p-3 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-stone-900">
                          {cls.name}
                        </span>{' '}
                        <span className="text-stone-500">
                          ({cls.teacherName})
                        </span>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-stone-800">
                        {cls.studentsCount} alunos
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                <span>Licença B2B: Ecossistema Completo BNCC</span>
                <span className="font-mono tabular-nums font-bold text-emerald-800">
                  {schoolTenant.activeStudentsCount} /{' '}
                  {schoolTenant.licensedStudentQuota} vagas utilizadas
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Create / Edit Modal */}
      <PublicationFormModal
        isOpen={isFormOpen}
        editingItem={editingItem}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
      />

      {/* Interactive Book / Game Preview Modal */}
      <InteractivePlayerModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
        isChildMode={false}
      />
    </div>
  );
}
