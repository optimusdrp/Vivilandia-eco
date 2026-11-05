'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sprout,
  BookOpen,
  Gamepad2,
  Package,
  GraduationCap,
  Lock,
  Play,
  ShoppingBag,
  Check,
  ArrowRight,
  Sun,
  Utensils,
  Compass,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { useHybridCart } from '@/context/HybridCartContext';
import { EducationalItem, canAccessContent } from '@/types/vivilandia';
import { InteractivePlayerModal } from '@/components/interactive-player-modal';
import { EcosystemComparisonSection } from '@/components/public/ecosystem-comparison';
import { PricingSection } from '@/components/public/PricingSection';
import { ProductCatalog } from '@/components/commerce/ProductCatalog';
import { GamifiedHeroPreview } from '@/components/public/GamifiedHeroPreview';

type ShowcaseFilter =
  | 'ALL'
  | 'FREE'
  | 'PAID'
  | 'DIGITAL'
  | 'PHYSICAL'
  | 'INTERACTIVE_GAME'
  | 'INTERACTIVE_BOOK';

export default function PublicLandingPage() {
  const {
    catalog,
    family,
    setSubscriptionTier,
    purchaseItem,
  } = useVivilandia();
  const { addCatalogItemToCart } = useHybridCart();

  const [activeFilter, setActiveFilter] = useState<ShowcaseFilter>('ALL');
  const [activeModalItem, setActiveModalItem] =
    useState<EducationalItem | null>(null);
  const [upgradePromptItem, setUpgradePromptItem] =
    useState<EducationalItem | null>(null);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSchoolName, setLeadSchoolName] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const filteredCatalog = catalog.filter((item) => {
    switch (activeFilter) {
      case 'ALL':
        return true;
      case 'FREE':
        return item.accessType === 'FREE' || item.accessTier === 'gratuito';
      case 'PAID':
        return item.accessType === 'PAID' || item.accessTier === 'premium';
      case 'DIGITAL':
        return (
          item.format === 'DIGITAL' ||
          item.format === 'INTERACTIVE_BOOK' ||
          item.format === 'INTERACTIVE_GAME'
        );
      case 'PHYSICAL':
        return item.format === 'PHYSICAL';
      case 'INTERACTIVE_GAME':
        return item.format === 'INTERACTIVE_GAME';
      case 'INTERACTIVE_BOOK':
        return item.format === 'INTERACTIVE_BOOK';
    }
  });

  const handleOpenItem = (item: EducationalItem) => {
    const isUnlocked =
      item.accessType === 'FREE' ||
      item.accessTier === 'gratuito' ||
      family.subscriptionTier === 'premium' ||
      family.purchasedItemIds.includes(item.id);

    if (item.format === 'PHYSICAL' || !isUnlocked) {
      addCatalogItemToCart(item);
      return;
    }

    if (
      item.format === 'INTERACTIVE_BOOK' ||
      item.format === 'INTERACTIVE_GAME'
    ) {
      setActiveModalItem(item);
    } else {
      addCatalogItemToCart(item);
    }
  };

  const getFormatLabel = (item: EducationalItem) => {
    switch (item.format) {
      case 'INTERACTIVE_BOOK':
        return 'Livro Interativo Digital';
      case 'INTERACTIVE_GAME':
        return 'Jogo Educativo Vivilândia';
      case 'PHYSICAL':
        return 'Material Físico (Kit / Tabuleiro)';
      case 'DIGITAL':
        return item.targetAudience === 'SCHOOL'
          ? 'Material Digital Escolar (BNCC)'
          : 'Material Digital (E-book / Imprimível)';
    }
  };

  const getAudienceLabel = (item: EducationalItem) => {
    switch (item.targetAudience) {
      case 'CHILD':
        return 'Para Crianças';
      case 'PARENTS':
        return 'Para Famílias';
      case 'SCHOOL':
        return 'Para Escolas';
    }
  };

  return (
    <div className="space-y-20 pb-24">
      {/* Hero Section */}
      <section className="pt-10 md:pt-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Column: Proposition & Free Trial CTA */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-semibold text-emerald-900 tracking-wide">
                  Plantar, Colher e Cozinhar · Por Prof.ª Dra. Vivi Pretz
                </p>
                <h1
                  className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-stone-900 leading-[1.1] tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                >
                  Bem-vindo à Vivilândia: onde a criança planta, colhe e aprende a amar a natureza brincando.
                </h1>
                <p className="text-base md:text-lg text-stone-600 leading-relaxed max-w-2xl">
                  Criada pela <strong>Prof.ª Dra. Vivi Pretz</strong> (doutora em agronomia e professora de educação ambiental infantil), a Vivilândia une livros interativos narrados, jogos sobre o solo vivo, materiais digitais e kits físicos de plantio para famílias e escolas.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#catalogo"
                    onClick={() => setActiveFilter('FREE')}
                    className="px-6 py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    Experimentar Conteúdos Gratuitos
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/pais"
                    className="px-5 py-3.5 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    Área da Família (Pais/Crianças)
                  </Link>
                  <Link
                    href="/escola"
                    className="px-5 py-3.5 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    Portal da Escola
                  </Link>
                </div>
                <p className="text-xs text-stone-500">
                  Acesso ativo na demonstração: Família{' '}
                  <strong>{family.parentName}</strong> · Plano atual:{' '}
                  <strong className="text-emerald-900">
                    {family.subscriptionTier === 'premium'
                      ? 'Família Semeadora (Premium)'
                      : 'Explorador (Gratuito)'}
                  </strong>
                </p>
              </div>
            </div>

            {/* Right Column: Botanical Pedagogical Stage Card */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-stone-900 text-white p-7 md:p-8 flex flex-col justify-between border border-emerald-950">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-emerald-200">
                  <span>Ecossistema Vivilândia</span>
                  <span>Dra. Vivi Pretz · Agronomia</span>
                </div>
                <h2
                  className="text-2xl font-bold leading-snug text-amber-100"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Do canteiro de minhocas até o prato colorido da família
                </h2>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  Experimente gratuitamente nossos livros interativos e jogos da composteira ou desbloqueie o acervo completo junto aos kits físicos de plantio e jogos de tabuleiro pedagógicos.
                </p>
              </div>

              <div className="my-6 grid grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
                  <Sprout className="w-6 h-6 text-amber-300" />
                  <p className="text-sm font-bold">1. Plantar</p>
                  <p className="text-xs text-emerald-100/80">
                    Solo vivo, sementes e compostagem.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
                  <Sun className="w-6 h-6 text-amber-300" />
                  <p className="text-sm font-bold">2. Colher</p>
                  <p className="text-xs text-emerald-100/80">
                    Estações, polinização e ciclos.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
                  <Utensils className="w-6 h-6 text-amber-300" />
                  <p className="text-sm font-bold">3. Cozinhar</p>
                  <p className="text-xs text-emerald-100/80">
                    Receitas saudáveis sem fogo.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-emerald-100">
                <span>Controle dinâmico Gratuito vs. Pago</span>
                <Link
                  href="/backoffice"
                  className="font-semibold text-amber-300 hover:underline whitespace-nowrap shrink-0"
                >
                  Abrir Backoffice da Gestora →
                </Link>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Module Quick-Switch Strip below Hero Split */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/pais"
              className="p-5 rounded-xl bg-white border border-stone-200/90 hover:border-emerald-700 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Módulo Família · Visão Pais</span>
                <Users className="w-4 h-4 text-emerald-800" />
              </div>
              <div className="my-2">
                <p className="text-xl font-bold text-stone-900">
                  Área dos Pais
                </p>
                <p className="text-xs text-stone-600 mt-1">
                  Perfis dos filhos, plano gratuito/pago, loja e progresso.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800">
                Acessar Dashboard Parental →
              </span>
            </Link>

            <Link
              href="/crianca"
              className="p-5 rounded-xl bg-white border border-stone-200/90 hover:border-emerald-700 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Módulo Família · Visão Criança</span>
                <Gamepad2 className="w-4 h-4 text-amber-600" />
              </div>
              <div className="my-2">
                <p className="text-xl font-bold text-stone-900">
                  Ambiente Vivilândia
                </p>
                <p className="text-xs text-stone-600 mt-1">
                  Horta virtual, livros com voz, jogos e Sementes Douradas.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800">
                Entrar no Mundo Infantil →
              </span>
            </Link>

            <Link
              href="/escola"
              className="p-5 rounded-xl bg-white border border-stone-200/90 hover:border-emerald-700 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Módulo Escola · B2B</span>
                <GraduationCap className="w-4 h-4 text-emerald-800" />
              </div>
              <div className="my-2">
                <p className="text-xl font-bold text-stone-900">
                  Portal da Escola
                </p>
                <p className="text-xs text-stone-600 mt-1">
                  Gestão de turmas, planos de aula da Dra. Vivi e rubricas BNCC.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800">
                Abrir Portal Escolar →
              </span>
            </Link>

            <Link
              href="/backoffice"
              className="p-5 rounded-xl bg-white border border-stone-200/90 hover:border-emerald-700 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Módulo Gestora · Admin</span>
                <ShieldCheck className="w-4 h-4 text-emerald-800" />
              </div>
              <div className="my-2">
                <p className="text-xl font-bold text-stone-900">
                  Backoffice Dra. Vivi
                </p>
                <p className="text-xs text-stone-600 mt-1">
                  Publicar itens e alternar flag Gratuito vs. Pago em tempo real.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800">
                Gerenciar Acervo →
              </span>
            </Link>
          </div>

          {/* Widget Interativo de Gamificação Ecológica: Plante sua Primeira Sementinha */}
          <div className="mt-12">
            <GamifiedHeroPreview />
          </div>
        </div>
      </section>

      {/* Vitrine Interativa de Materiais Educativos */}
      <section id="catalogo" className="px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200 pb-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-emerald-800">
                Vitrine Vivilândia · Materiais Digitais e Físicos
              </p>
              <h2
                className="text-3xl font-bold text-stone-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Catálogo de Livros Interativos, Jogos, E-books e Kits Físicos
              </h2>
              <p className="text-sm text-stone-600 max-w-2xl">
                Filtre entre conteúdos <strong>Gratuitos</strong> (para experimentação imediata) e <strong>Pagos</strong> (assinatura ou compra avulsa), divididos entre recursos digitais e materiais físicos entregues em casa ou na escola.
              </p>
            </div>

            <div className="text-xs text-stone-500 font-mono tabular-nums shrink-0">
              Exibindo {filteredCatalog.length} de {catalog.length} itens publicados
            </div>
          </div>

          {/* 7 Interactive Filters Requested in Stage 1 */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'ALL', label: 'Todos' },
                { id: 'FREE', label: 'Gratuitos' },
                { id: 'PAID', label: 'Pagos' },
                { id: 'DIGITAL', label: 'Digitais' },
                { id: 'PHYSICAL', label: 'Físicos' },
                { id: 'INTERACTIVE_GAME', label: 'Jogos' },
                { id: 'INTERACTIVE_BOOK', label: 'Livros Interativos' },
              ] as const
            ).map((filterBtn) => (
              <button
                key={filterBtn.id}
                type="button"
                onClick={() => setActiveFilter(filterBtn.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === filterBtn.id
                    ? 'bg-emerald-800 text-white'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {filterBtn.label}
              </button>
            ))}
          </div>

          {/* Catalog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCatalog.map((item) => {
              const isFree =
                item.accessType === 'FREE' || item.accessTier === 'gratuito';
              const isUnlocked =
                isFree ||
                family.subscriptionTier === 'premium' ||
                family.purchasedItemIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-stone-200/90 p-6 flex flex-col justify-between space-y-6 hover:border-stone-300 transition-colors"
                >
                  <div className="space-y-4">
                    {/* Styled Visual Banner Container */}
                    <div
                      className={`h-36 rounded-xl p-5 flex flex-col justify-between border ${
                        item.visualPalette === 'amber'
                          ? 'bg-gradient-to-br from-amber-50 to-orange-100/70 border-amber-200/70 text-amber-950'
                          : item.visualPalette === 'emerald'
                          ? 'bg-gradient-to-br from-emerald-50 to-teal-100/60 border-emerald-200/70 text-emerald-950'
                          : item.visualPalette === 'terracotta'
                          ? 'bg-gradient-to-br from-orange-50 to-rose-100/60 border-orange-200/70 text-stone-900'
                          : item.visualPalette === 'sky'
                          ? 'bg-gradient-to-br from-sky-50 to-indigo-100/60 border-sky-200/70 text-sky-950'
                          : 'bg-gradient-to-br from-stone-100 to-amber-100/50 border-stone-300/70 text-stone-900'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-medium opacity-85">
                        <span>{getFormatLabel(item)}</span>
                        <span>Pilar {item.pillar}</span>
                      </div>
                      <div className="flex items-end justify-between">
                        <span className="text-xs font-semibold">
                          {item.scientificTopic}
                        </span>
                        {item.format === 'INTERACTIVE_BOOK' && (
                          <BookOpen className="w-7 h-7 opacity-80" />
                        )}
                        {item.format === 'INTERACTIVE_GAME' && (
                          <Gamepad2 className="w-7 h-7 opacity-80" />
                        )}
                        {item.format === 'PHYSICAL' && (
                          <Package className="w-7 h-7 opacity-80" />
                        )}
                        {item.format === 'DIGITAL' && (
                          <Compass className="w-7 h-7 opacity-80" />
                        )}
                      </div>
                    </div>

                    {/* Clean Unboxed Metadata with Typographic Separators */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
                      <span
                        className={
                          isFree
                            ? 'font-semibold text-emerald-800'
                            : 'font-semibold text-amber-800'
                        }
                      >
                        {isFree ? 'Gratuito (Livre)' : 'Pago / Premium'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getAudienceLabel(item)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.ageRange}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-stone-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-stone-600">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-stone-600 leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div className="text-xs text-stone-500">
                      {isFree ? (
                        <span className="font-semibold text-emerald-800">
                          Acesso Gratuito
                        </span>
                      ) : item.price && item.price > 0 ? (
                        <span className="text-sm font-bold font-mono tabular-nums text-stone-900">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </span>
                      ) : (
                        <span>Assinatura Premium</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                        isUnlocked
                          ? 'bg-emerald-800 hover:bg-emerald-900 text-white'
                          : 'bg-amber-100 hover:bg-amber-200 text-amber-950'
                      }`}
                    >
                      {isUnlocked ? (
                        item.format === 'INTERACTIVE_BOOK' ||
                        item.format === 'INTERACTIVE_GAME' ? (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            Experimentar Agora
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Acessar Material
                          </>
                        )
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          Liberar Conteúdo Pago
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Authority & Famílias vs. Escolas Comparative Section */}
      <EcosystemComparisonSection />

      {/* SaaS Subscription Plans Section (Famílias & Escolas • Mensal vs. Anual) */}
      <PricingSection />

      {/* Vitrine do Carrinho Híbrido (Combos Phygital, Kits Físicos e Digitais Avulsos) */}
      <div className="px-6 max-w-7xl mx-auto">
        <ProductCatalog />
      </div>

      {/* School Lead Capture Section */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto rounded-2xl bg-[#F3EFEA] border border-stone-200 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-semibold text-emerald-800">
              Expansão Pedagógica · Escolas e Municípios
            </p>
            <h2
              className="text-2xl md:text-3xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Quer implantar a metodologia da Prof.ª Dra. Vivi Pretz na sua escola?
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Receba o diagnóstico pedagógico gratuito e a apresentação do licenciamento escolar de livros interativos, jogos e kits de plantio para turmas da Educação Infantil.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (leadEmail.includes('@') && leadSchoolName.trim().length > 1) {
                setLeadSubmitted(true);
              }
            }}
            className="lg:col-span-5 space-y-3"
          >
            {leadSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-800 text-white text-xs font-medium flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  Solicitação registrada para <strong>{leadSchoolName}</strong>! Enviamos o portfólio escolar para {leadEmail}.
                </span>
              </div>
            ) : (
              <>
                <input
                  type="text"
                  required
                  value={leadSchoolName}
                  onChange={(e) => setLeadSchoolName(e.target.value)}
                  placeholder="Nome da escola ou rede de ensino"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-emerald-800"
                />
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="E-mail da coordenação ou direção"
                    className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-emerald-800"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Solicitar Contato
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>

      {/* Interactive Player Modal */}
      <InteractivePlayerModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
        isChildMode={false}
      />

      {/* Upgrade / Material Acquisition Modal */}
      {upgradePromptItem && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-stone-200 p-6 space-y-5 shadow-xl">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-800">
                {upgradePromptItem.accessType === 'PAID' &&
                family.subscriptionTier !== 'premium'
                  ? 'Conteúdo Pago / Exclusivo Família Semeadora'
                  : 'Material Adicionado à Conta Familiar'}
              </p>
              <h3 className="text-xl font-bold text-stone-900">
                {upgradePromptItem.title}
              </h3>
              <p className="text-xs text-stone-600">
                {upgradePromptItem.description}
              </p>
            </div>

            {upgradePromptItem.accessType === 'PAID' &&
            family.subscriptionTier !== 'premium' ? (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
                <p className="text-xs text-amber-950 leading-relaxed">
                  Este item está definido como <strong>Pago (`accessType: PAID`)</strong> pela gestora no Backoffice. Ative o plano <strong>Família Semeadora Premium</strong> ou altere a flag no Backoffice para liberá-lo imediatamente!
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubscriptionTier('premium');
                      purchaseItem(upgradePromptItem.id);
                      const target = upgradePromptItem;
                      setUpgradePromptItem(null);
                      if (
                        target.format === 'INTERACTIVE_BOOK' ||
                        target.format === 'INTERACTIVE_GAME'
                      ) {
                        setActiveModalItem(target);
                      }
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Liberar com Assinatura Premium
                  </button>
                  <button
                    type="button"
                    onClick={() => setUpgradePromptItem(null)}
                    className="py-2.5 px-3 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100 whitespace-nowrap shrink-0"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                  Material liberado com sucesso na biblioteca da família{' '}
                  <strong>{family.parentName}</strong>!
                </div>
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href="/pais"
                    className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900 whitespace-nowrap shrink-0"
                  >
                    Ver na Área dos Pais
                  </Link>
                  <button
                    type="button"
                    onClick={() => setUpgradePromptItem(null)}
                    className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 whitespace-nowrap shrink-0"
                  >
                    Continuar na Vitrine
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
