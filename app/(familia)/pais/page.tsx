'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Crown,
  Check,
  Volume2,
  Clock,
  Sprout,
  Sun,
  Moon,
  Sunset,
  Sparkles,
  Utensils,
  ShoppingBag,
  ArrowRight,
  Lock,
  Unlock,
  BookOpen,
  Gamepad2,
  Package,
  Compass,
  Play,
  UserCheck,
  Calendar,
  Droplets,
  MessageSquarePlus,
  Award,
  Heart,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import {
  useChildWellbeing,
  DailyScreenLimitMinutes,
} from '@/context/ChildWellbeingContext';
import {
  ChildProfile,
  EducationalItem,
  canAccessContent,
} from '@/types/vivilandia';
import { InteractivePlayerModal } from '@/components/interactive-player-modal';
import { SubscriptionManager } from '@/components/familia/SubscriptionManager';
import { InteractiveFamilyRecipe } from '@/components/familia/InteractiveFamilyRecipe';
import {
  HybridCartDrawer,
  HybridCartTriggerButton,
} from '@/components/commerce/HybridCartDrawer';
import { ProductCatalog } from '@/components/commerce/ProductCatalog';
import { useHybridCart } from '@/context/HybridCartContext';
import { useRealGardenStore } from '@/lib/real-garden-store';

export default function AreaDosPaisPage() {
  const router = useRouter();
  const {
    family,
    familySubscription,
    catalog,
    activeChild,
    selectActiveChild,
    addChildProfile,
    updateChildSettings,
    setSubscriptionTier,
    purchaseItem,
  } = useVivilandia();
  const { addCatalogItemToCart } = useHybridCart();
  const {
    dailyLimitMinutes,
    setDailyLimitMinutes,
    daylightPhase,
    formattedRemainingTime,
    calmMode,
    toggleCalmMode,
    triggerSunsetPreviewNow,
    triggerNightSleepNow,
    unlockNightModeWithParentalGate,
  } = useChildWellbeing();

  const [newChildName, setNewChildName] = useState('');
  const [newChildAge, setNewChildAge] = useState(4);
  const [newChildAvatar, setNewChildAvatar] =
    useState<ChildProfile['avatarTheme']>('girassol');
  const [showAddChildModal, setShowAddChildModal] = useState(false);

  // Content Access Filter in Parent Dashboard
  const [accessViewFilter, setAccessViewFilter] = useState<
    'todos' | 'liberados' | 'bloqueados'
  >('todos');
  const [previewModalItem, setPreviewModalItem] =
    useState<EducationalItem | null>(null);

  // Meu Vasinho Vivo (Diário Phygital de Plantio Real) sincronizado com a Criança
  const {
    speciesCatalog: realPlantCatalog,
    gardens: childRealGardens,
    addParentNoteToLog,
  } = useRealGardenStore(activeChild.id);
  const [editingLogId, setEditingLogId] = useState<string | null>(null);
  const [parentNoteDraft, setParentNoteDraft] = useState<string>('');

  const handleCreateChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;
    addChildProfile(newChildName.trim(), newChildAge, newChildAvatar);
    setNewChildName('');
    setShowAddChildModal(false);
  };

  const isItemUnlockedForFamily = (item: EducationalItem) =>
    canAccessContent(
      familySubscription,
      item.accessType,
      family.purchasedItemIds,
      item.id
    );

  const familyCatalogItems = catalog.filter(
    (i) => i.targetAudience === 'CHILD' || i.targetAudience === 'PARENTS'
  );

  const filteredFamilyItems = familyCatalogItems.filter((item) => {
    const unlocked = isItemUnlockedForFamily(item);
    if (accessViewFilter === 'liberados') return unlocked;
    if (accessViewFilter === 'bloqueados') return !unlocked;
    return true;
  });

  const unlockedCount = familyCatalogItems.filter(isItemUnlockedForFamily).length;
  const lockedCount = familyCatalogItems.length - unlockedCount;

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
            Vivilândia · Família
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link
              href="/"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Vitrine Pública
            </Link>
            <Link
              href="/pais"
              className="text-emerald-900 font-semibold underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Dashboard dos Pais
            </Link>
            <Link
              href="/crianca"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Área da Criança
            </Link>
            <Link
              href="/acesso"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cadastro / Login
            </Link>
            <Link
              href="/backoffice"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Backoffice Gestora
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <HybridCartTriggerButton />
            <button
              type="button"
              onClick={toggleCalmMode}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                calmMode
                  ? 'bg-[#E3EBE4] text-emerald-950 border-emerald-400'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
              title="Alternar Modo Sensorial Calmo (TEA / Baixo Estímulo)"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
              Modo Calmo: {calmMode ? 'Ativo' : 'Padrão'}
            </button>
            <Link
              href="/crianca"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Abrir Modo Criança ({activeChild.name})
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 space-y-12">
        {/* Gerenciador de Assinatura SaaS (Gratuito, Mensal e Anual) */}
        <SubscriptionManager />

        {/* Top Family Overview & Plan Toggle */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-7 flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-emerald-800">
                  Dashboard Parental · Gestão de Perfis e Conteúdos
                </p>
                <h1
                  className="text-3xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Família {family.parentName}
                </h1>
                <p className="text-sm text-stone-600">
                  Selecione ou cadastre o perfil da criança, acompanhe o progresso pedagógico e controle o que está liberado ou bloqueado no ambiente infantil.
                </p>
              </div>

              <Link
                href="/acesso"
                className="px-3.5 py-2 rounded-xl border border-stone-200 hover:bg-stone-100 text-xs font-semibold text-stone-700 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-800" />
                Trocar / Cadastrar Conta
              </Link>
            </div>

            {/* Child Profile Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-700">
                  Perfis das Crianças ({family.children.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddChildModal(true)}
                  className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Adicionar Criança
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {family.children.map((child) => {
                  const isSelected = child.id === activeChild.id;
                  return (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => selectActiveChild(child.id)}
                      className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-emerald-900 text-white border-emerald-950'
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-900 border-stone-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base font-bold">{child.name}</span>
                        <span
                          className={`text-xs font-mono tabular-nums ${
                            isSelected ? 'text-emerald-200' : 'text-stone-500'
                          }`}
                        >
                          {child.age} anos
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-2 font-mono tabular-nums ${
                          isSelected ? 'text-amber-300' : 'text-emerald-800'
                        }`}
                      >
                        {child.goldenSeeds} Sementes Douradas
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Subscription Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F3EFEA] border border-stone-200 p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-600">
                  Assinatura e Acesso da Família
                </span>
                <Crown className="w-5 h-5 text-amber-600" />
              </div>
              <h2
                className="text-2xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {family.subscriptionTier === 'premium'
                  ? 'Família Semeadora (Premium Ativo)'
                  : 'Plano Explorador (Gratuito)'}
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                {family.subscriptionTier === 'premium'
                  ? 'Todos os livros interativos narrados e jogos pagos estão 100% liberados para os perfis das crianças.'
                  : 'As crianças têm acesso livre aos itens Gratuitos definidos no Backoffice. Conteúdos Pagos aparecem com cadeado até serem desbloqueados.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-2 text-xs text-stone-700">
              <div className="flex items-center justify-between">
                <span>Itens liberados para {activeChild.name}:</span>
                <span className="font-mono tabular-nums font-bold text-emerald-800">
                  {unlockedCount} de {familyCatalogItems.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Conteúdos pagos bloqueados:</span>
                <span className="font-mono tabular-nums font-bold text-amber-800">
                  {lockedCount} itens
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {family.subscriptionTier === 'gratuito' ? (
                <button
                  type="button"
                  onClick={() => setSubscriptionTier('premium')}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Ativar Família Semeadora Premium (Liberar Tudo)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubscriptionTier('gratuito')}
                  className="w-full py-3 px-4 rounded-xl border border-stone-300 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Voltar para Plano Gratuito (Simular Bloqueio)
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Visão de Conteúdos Gratuitos vs. Bloqueados/Pagos */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-800">
                Controle de Acervo Familiar · Sincronizado com o Backoffice
              </p>
              <h2
                className="text-2xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Conteúdos Gratuitos / Liberados vs. Bloqueados / Pagos
              </h2>
              <p className="text-xs text-stone-600">
                Veja o que já está disponível no perfil de <strong>{activeChild.name}</strong> e desbloqueie novos livros interativos, jogos ou kits físicos.
              </p>
            </div>

            {/* Segmented Filter */}
            <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg shrink-0">
              {(
                [
                  {
                    id: 'todos',
                    label: `Todos (${familyCatalogItems.length})`,
                  },
                  {
                    id: 'liberados',
                    label: `Liberados (${unlockedCount})`,
                  },
                  {
                    id: 'bloqueados',
                    label: `Bloqueados / Pagos (${lockedCount})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAccessViewFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    accessViewFilter === tab.id
                      ? 'bg-white text-stone-900 shadow-2xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFamilyItems.map((item) => {
              const isFree =
                item.accessType === 'FREE' || item.accessTier === 'gratuito';
              const isUnlocked = isItemUnlockedForFamily(item);
              const isInteractive =
                item.format === 'INTERACTIVE_BOOK' ||
                item.format === 'INTERACTIVE_GAME';

              return (
                <div
                  key={item.id}
                  className={`p-6 rounded-2xl border flex flex-col justify-between space-y-5 transition-colors ${
                    isUnlocked
                      ? 'bg-white border-stone-200'
                      : 'bg-stone-50/90 border-amber-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-bold flex items-center gap-1.5 ${
                          isUnlocked ? 'text-emerald-800' : 'text-amber-800'
                        }`}
                      >
                        {isUnlocked ? (
                          <>
                            <Unlock className="w-3.5 h-3.5" />
                            {isFree
                              ? 'Gratuito (Liberado)'
                              : 'Desbloqueado para a Família'}
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            Bloqueado (Conteúdo Pago)
                          </>
                        )}
                      </span>
                      <span className="text-stone-500 font-mono tabular-nums">
                        {item.ageRange}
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
                          Pilar {item.pillar} · {item.scientificTopic}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs font-mono tabular-nums font-bold text-stone-900">
                      {isFree
                        ? 'Gratuito'
                        : `R$ ${(item.priceBRL ?? item.price ?? 29.9)
                            .toFixed(2)
                            .replace('.', ',')}`}
                    </span>

                    {isUnlocked ? (
                      isInteractive ? (
                        <button
                          type="button"
                          onClick={() => setPreviewModalItem(item)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <Play className="w-3.5 h-3.5" />
                          Pré-visualizar
                        </button>
                      ) : (
                        <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                          <Check className="w-4 h-4" /> Na Biblioteca
                        </span>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => addCatalogItemToCart(item)}
                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Por no Carrinho Híbrido
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active Child Pedagogical Progress & Parental Controls */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Progress across Plantar, Colher, Cozinhar */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Relatório Pedagógico Individual
                </p>
                <h2
                  className="text-2xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Evolução de {activeChild.name} ({activeChild.age} anos)
                </h2>
              </div>
              <Link
                href="/crianca"
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                Abrir Vivilândia de {activeChild.name}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-5">
              {/* Plantar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-stone-900 flex items-center gap-2">
                    <Sprout className="w-4 h-4 text-emerald-700" />
                    Pilar 1: Plantar (Solo Vivo, Sementes e Compostagem)
                  </span>
                  <span className="font-mono tabular-nums font-bold text-emerald-800">
                    {activeChild.pillarsProgress.Plantar}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-700 rounded-full transition-all"
                    style={{ width: `${activeChild.pillarsProgress.Plantar}%` }}
                  />
                </div>
              </div>

              {/* Colher */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-stone-900 flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-600" />
                    Pilar 2: Colher (Ciclos Solares, Estações e Polinização)
                  </span>
                  <span className="font-mono tabular-nums font-bold text-amber-700">
                    {activeChild.pillarsProgress.Colher}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all"
                    style={{ width: `${activeChild.pillarsProgress.Colher}%` }}
                  />
                </div>
              </div>

              {/* Cozinhar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-stone-900 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-orange-700" />
                    Pilar 3: Cozinhar (Higiene, Cores no Prato e Receitas)
                  </span>
                  <span className="font-mono tabular-nums font-bold text-orange-800">
                    {activeChild.pillarsProgress.Cozinhar}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-orange-600 rounded-full transition-all"
                    style={{ width: `${activeChild.pillarsProgress.Cozinhar}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between text-xs text-stone-600">
              <span>
                Atividades concluídas por {activeChild.name}:{' '}
                <strong className="text-stone-900 font-mono tabular-nums">
                  {activeChild.completedItemIds.length}
                </strong>
              </span>
              <span>
                Sementes Douradas acumuladas:{' '}
                <strong className="text-emerald-800 font-mono tabular-nums">
                  {activeChild.goldenSeeds}
                </strong>
              </span>
            </div>
          </div>

          {/* Parental Controls: Controle de Tempo de Tela Gentil & Modo Sensorial Calmo */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-stone-200 p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-emerald-800">
                  Saúde Digital & Acessibilidade Infantil
                </p>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                    daylightPhase === 'NIGHT_SLEEP'
                      ? 'bg-indigo-950 text-amber-200'
                      : daylightPhase === 'SUNSET'
                      ? 'bg-amber-200 text-amber-950'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {daylightPhase === 'NIGHT_SLEEP'
                    ? 'Noite na Horta (Dormindo)'
                    : daylightPhase === 'SUNSET'
                    ? `Pôr do Sol (${formattedRemainingTime})`
                    : `Sol Ativo (${formattedRemainingTime})`}
                </span>
              </div>
              <h2
                className="text-2xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Bem-Estar de {activeChild.name}
              </h2>
            </div>

            <div className="space-y-5">
              {/* 1. Controle de Tempo de Tela Gentil ("O Sol da Vivilândia Vai Dormir") */}
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 space-y-3.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-stone-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-800" />
                    Limite de Tempo Diário:
                  </span>
                  <span className="font-mono tabular-nums font-bold text-emerald-900">
                    {dailyLimitMinutes === 0
                      ? 'Sem Limite'
                      : `${dailyLimitMinutes} min/dia`}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {(
                    [
                      { value: 15, label: '15 min' },
                      { value: 30, label: '30 min' },
                      { value: 45, label: '45 min' },
                      { value: 0, label: 'Sem Limite' },
                    ] as { value: DailyScreenLimitMinutes; label: string }[]
                  ).map((opt) => {
                    const isSelected = dailyLimitMinutes === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDailyLimitMinutes(opt.value)}
                        className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-emerald-900 text-white border-emerald-950 shadow-2xs'
                            : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Quando faltam <strong>2 minutos</strong>, o céu da Vivilândia ganha tons suaves de pôr do sol. Ao terminar, entra no modo acolhedor <strong>&ldquo;Noite na Horta&rdquo;</strong> com áudio da Prof.ª Vivi.
                </p>

                {/* Botões de Simulação Imediata para os Pais */}
                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      triggerNightSleepNow();
                      router.push('/crianca');
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-950 hover:bg-indigo-900 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Moon className="w-3.5 h-3.5" />
                    Testar Modo Anoitecer Agora
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      triggerSunsetPreviewNow();
                      router.push('/crianca');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Sunset className="w-3.5 h-3.5" />
                    Simular Pôr do Sol (2m)
                  </button>
                </div>

                {daylightPhase === 'NIGHT_SLEEP' && (
                  <button
                    type="button"
                    onClick={() => unlockNightModeWithParentalGate(30)}
                    className="w-full py-2 px-3 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sun className="w-3.5 h-3.5" />
                    Restaurar Dia Ensolarado (+30 min para {activeChild.name})
                  </button>
                )}
              </div>

              {/* 2. Modo Sensorial Calmo (TEA / Baixo Estímulo Sensorial) */}
              <div
                className={`p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 ${
                  calmMode
                    ? 'bg-[#E6EFE9] border-emerald-400'
                    : 'bg-stone-50 border-stone-200'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-800" />
                    Modo Sensorial Calmo (TEA / Inclusão)
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Substitui cores vibrantes por tons pastéis da natureza, reduz animações contínuas, silencia efeitos sonoros agudos mantendo apenas a narração calma e amplia o espaçamento entre botões.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleCalmMode}
                  role="switch"
                  aria-checked={calmMode}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    calmMode
                      ? 'bg-emerald-800 text-white shadow-2xs'
                      : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                  }`}
                >
                  {calmMode ? 'Calmo Ativo' : 'Ativar Calmo'}
                </button>
              </div>

              {/* 3. Audio Narration Toggle */}
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-emerald-800" />
                    Narração por Voz Automática
                  </p>
                  <p className="text-xs text-stone-500">
                    Permite que {activeChild.name} ouça os livros sem precisar ler textos longos.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateChildSettings(activeChild.id, {
                      audioNarrationEnabled: !activeChild.audioNarrationEnabled,
                    })
                  }
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    activeChild.audioNarrationEnabled
                      ? 'bg-emerald-800 text-white'
                      : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  {activeChild.audioNarrationEnabled ? 'Ativada' : 'Desativada'}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 text-xs text-stone-500">
              Para destravar o modo &ldquo;Noite na Horta&rdquo; antes do dia seguinte ou sair da Área da Criança, é exigido o Parental Gate (desafio matemático para adultos).
            </div>
          </div>
        </section>

        {/* Seção Phygital: Meu Vasinho Vivo (Resumo de Evolução Real e Notas dos Pais) */}
        <section className="rounded-2xl bg-white border border-stone-200 p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-700" />
                Diário Phygital · Conexão Tela + Mundo Real em Casa
              </p>
              <h2
                className="text-2xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Meu Vasinho Vivo de {activeChild.name} ({childRealGardens.length}{' '}
                {childRealGardens.length === 1 ? 'cultivo ativo' : 'cultivos ativos'})
              </h2>
              <p className="text-xs text-stone-600">
                Acompanhe os registros reais de plantio feitos por{' '}
                <strong>{activeChild.name}</strong> e adicione observações da família
                sobre o que a criança aprendeu mexendo na terra de verdade.
              </p>
            </div>

            <Link
              href="/crianca"
              className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Sprout className="w-4 h-4" />
              Abrir Meu Vasinho Vivo no Modo Criança
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {childRealGardens.map((pot) => {
              const species =
                realPlantCatalog.find((s) => s.id === pot.speciesId) ||
                realPlantCatalog[0];
              const stageInfo =
                species.stages.find(
                  (st) => st.stageNumber === pot.currentStageNumber
                ) || species.stages[0];

              return (
                <div
                  key={pot.potId}
                  className="lg:col-span-12 rounded-2xl bg-[#FAF8F5] border border-stone-200 p-6 space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-xs font-bold">
                          {species.name}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs font-bold">
                          Estágio {pot.currentStageNumber} de 4 ·{' '}
                          {stageInfo.dayMilestoneLabel}
                        </span>
                        {pot.certificateIssued && (
                          <span className="px-2.5 py-0.5 rounded-md bg-emerald-800 text-white text-xs font-bold flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-amber-300" />
                            Certificado Guardião da Terra Emitido
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-stone-900">
                        {pot.customPotNickname}
                      </h3>
                      <p className="text-xs text-stone-600">
                        Iniciado em {pot.startedAt} • Missão Pós-Colheita:{' '}
                        <strong>
                          {species.postHarvestCookingMission.recipeTitle}
                        </strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-stone-700 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shrink-0">
                      <Calendar className="w-4 h-4 text-emerald-700" />
                      <span>{pot.checkInLogs.length} check-ins diários</span>
                    </div>
                  </div>

                  {/* Lista de Check-ins Reais e Notas dos Pais */}
                  <div className="space-y-3">
                    {pot.checkInLogs.map((log) => (
                      <div
                        key={log.id}
                        className="p-4 rounded-xl bg-white border border-stone-200 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-stone-900">
                              {log.dayLabel}
                            </span>
                            <span className="text-stone-500">•</span>
                            <span className="text-emerald-800 font-semibold">
                              Estágio observado: {log.observedStageNumber}/4
                            </span>
                            {log.wateredRealPot && (
                              <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 font-semibold flex items-center gap-1">
                                <Droplets className="w-3 h-3" /> Regou o vasinho
                              </span>
                            )}
                            {log.tookSunlight && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-semibold flex items-center gap-1">
                                <Sun className="w-3 h-3" /> Sol na janela
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingLogId(log.id);
                              setParentNoteDraft(log.parentObservationNote || '');
                            }}
                            className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
                          >
                            <MessageSquarePlus className="w-3.5 h-3.5" />
                            {log.parentObservationNote
                              ? 'Editar nota dos pais'
                              : 'Registrar o que a criança aprendeu'}
                          </button>
                        </div>

                        <p className="text-xs text-stone-800">
                          <strong>Relato da Criança:</strong> &ldquo;
                          {log.childDiscoveryText}&rdquo;
                        </p>

                        {editingLogId === log.id ? (
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
                            <input
                              type="text"
                              value={parentNoteDraft}
                              onChange={(e) => setParentNoteDraft(e.target.value)}
                              placeholder="Ex: Aprendeu que a semente precisa de água limpa e ficou curiosa com a raiz..."
                              className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-xs text-stone-900"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  addParentNoteToLog(
                                    pot.potId,
                                    log.id,
                                    parentNoteDraft
                                  );
                                  setEditingLogId(null);
                                  setParentNoteDraft('');
                                }}
                                className="px-3 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold"
                              >
                                Salvar Nota
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingLogId(null)}
                                className="px-3 py-2 rounded-lg border border-stone-300 text-stone-700 text-xs font-semibold"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : log.parentObservationNote ? (
                          <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2">
                            <Heart className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>
                              <strong>Nota da Família:</strong>{' '}
                              {log.parentObservationNote}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Diferencial 1: Cozinha Pedagógica Interativa ("Cozinhando em Família") */}
        <InteractiveFamilyRecipe />

        {/* Vitrine de E-commerce Híbrido (Combos Phygital, Kits Físicos e Digitais) */}
        <ProductCatalog />
      </main>

      <HybridCartDrawer />

      {/* Modal Adicionar Criança */}
      {showAddChildModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateChild}
            className="w-full max-w-md rounded-2xl bg-white border border-stone-200 p-6 space-y-5 shadow-xl"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-stone-900">
                Novo Perfil Infantil na Vivilândia
              </h3>
              <p className="text-xs text-stone-600">
                Personalize a experiência pedagógica conforme a faixa etária.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nome da Criança
                </label>
                <input
                  type="text"
                  required
                  value={newChildName}
                  onChange={(e) => setNewChildName(e.target.value)}
                  placeholder="Ex: Pedro"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Idade ({newChildAge} anos)
                </label>
                <input
                  type="range"
                  min={2}
                  max={9}
                  value={newChildAge}
                  onChange={(e) => setNewChildAge(Number(e.target.value))}
                  className="w-full accent-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Símbolo Companheiro da Natureza
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'girassol', label: 'Girassol Dourado' },
                      { id: 'abelhinha', label: 'Abelhinha Amiga' },
                      { id: 'regador', label: 'Regador Azul' },
                      { id: 'cenoura', label: 'Cenoura Crocante' },
                    ] as const
                  ).map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setNewChildAvatar(av.id)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border ${
                        newChildAvatar === av.id
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'bg-stone-50 text-stone-700 border-stone-200'
                      }`}
                    >
                      {av.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddChildModal(false)}
                className="px-4 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-700"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold"
              >
                Criar Perfil Infantil
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Interactive Preview Modal for Parents */}
      <InteractivePlayerModal
        item={previewModalItem}
        onClose={() => setPreviewModalItem(null)}
        isChildMode={false}
      />
    </div>
  );
}
