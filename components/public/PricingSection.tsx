'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Sparkles,
  Users,
  GraduationCap,
  Sprout,
  ArrowRight,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { BillingCycle, SubscriptionPlan } from '@/types/vivilandia';

export function PricingSection() {
  const router = useRouter();
  const {
    subscriptionPlans,
    familySubscription,
    schoolSubscription,
    updateFamilySubscription,
    updateSchoolSubscription,
  } = useVivilandia();

  const [targetAudience, setTargetAudience] = useState<'FAMILY' | 'SCHOOL'>(
    'FAMILY'
  );
  const [selectedCycle, setSelectedCycle] = useState<'MONTHLY' | 'ANNUAL'>(
    'ANNUAL'
  );

  const activePlans = subscriptionPlans.filter(
    (plan) => plan.targetModule === targetAudience && plan.isActive
  );

  const paidPlan = activePlans.find((p) => p.monthlyPrice > 0);
  const currentSubscription =
    targetAudience === 'FAMILY' ? familySubscription : schoolSubscription;

  const formatBRL = (val: number) =>
    val.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    const isFreePlan = plan.monthlyPrice === 0;
    const cycleToApply: BillingCycle = isFreePlan ? 'FREE' : selectedCycle;

    if (plan.targetModule === 'FAMILY') {
      updateFamilySubscription(cycleToApply, 'ACTIVE');
      router.push('/pais');
    } else {
      updateSchoolSubscription(cycleToApply, 'ACTIVE');
      router.push('/escola');
    }
  };

  return (
    <section
      id="planos-assinatura"
      className="py-16 md:py-24 bg-[#F5F2EB] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cabeçalho da Seção + Controles de Público e Ciclo */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/10 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Sprout className="w-4 h-4 text-emerald-800" />
            Assinaturas Vivilândia · Freemium, Mensal ou Anual
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold text-stone-900 leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Comece gratuitamente ou libere 100% do ecossistema da Prof.ª Dra.
            Vivi Pretz
          </h2>

          <p className="text-sm md:text-base text-stone-600 leading-relaxed">
            Experimente os livros interativos e mini-jogos gratuitos com seu
            filho ou turma escolar, e faça o upgrade para os planos{' '}
            <strong>Mensal</strong> ou <strong>Anual</strong> para destravar
            todo o acervo pedagógico.
          </p>

          {/* 1. Seletor de Público: Para Famílias vs. Para Escolas */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <div className="inline-flex p-1.5 rounded-2xl bg-stone-200/90 border border-stone-300">
              <button
                type="button"
                onClick={() => setTargetAudience('FAMILY')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                  targetAudience === 'FAMILY'
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <Users className="w-4 h-4" />
                Para Famílias (Pais e Crianças)
              </button>
              <button
                type="button"
                onClick={() => setTargetAudience('SCHOOL')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                  targetAudience === 'SCHOOL'
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Para Escolas (Licenciamento B2B)
              </button>
            </div>
          </div>

          {/* 2. Switch Animado de Ciclo de Cobrança: Mensal vs. Anual */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <span
              className={`text-xs font-bold transition-colors ${
                selectedCycle === 'MONTHLY'
                  ? 'text-stone-950'
                  : 'text-stone-500'
              }`}
            >
              Cobrança Mensal
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={selectedCycle === 'ANNUAL'}
              onClick={() =>
                setSelectedCycle((prev) =>
                  prev === 'MONTHLY' ? 'ANNUAL' : 'MONTHLY'
                )
              }
              className="relative w-16 h-9 rounded-full bg-emerald-900 p-1 flex items-center cursor-pointer transition-colors"
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                className={`w-7 h-7 rounded-full bg-amber-400 shadow-sm ${
                  selectedCycle === 'ANNUAL' ? 'ml-auto' : 'ml-0'
                }`}
              />
            </button>

            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-bold transition-colors ${
                  selectedCycle === 'ANNUAL'
                    ? 'text-stone-950'
                    : 'text-stone-500'
                }`}
              >
                Cobrança Anual
              </span>
              {paidPlan && (
                <span className="px-2.5 py-1 rounded-full bg-amber-300 text-stone-950 text-[11px] font-black uppercase tracking-wider">
                  {paidPlan.discountLabel}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 3. Cards Comparativos de Planos (Gratuito vs. Completo Mensal/Anual) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${targetAudience}-${selectedCycle}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch"
          >
            {activePlans.map((plan) => {
              const isFreePlan = plan.monthlyPrice === 0;
              const isHighlighted = Boolean(plan.highlighted);
              const displayedMonthlyPrice = isFreePlan
                ? 0
                : selectedCycle === 'ANNUAL'
                ? plan.annualMonthlyEquivalent
                : plan.monthlyPrice;

              const isCurrentActive =
                currentSubscription.status === 'ACTIVE' &&
                ((isFreePlan && currentSubscription.billingCycle === 'FREE') ||
                  (!isFreePlan &&
                    currentSubscription.billingCycle === selectedCycle));

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-8 flex flex-col justify-between gap-8 transition-all relative ${
                    isHighlighted
                      ? 'bg-emerald-950 text-white border-4 border-amber-400 shadow-xl'
                      : 'bg-white text-stone-900 border-2 border-stone-200 shadow-sm'
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute -top-4 right-6 px-4 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                      <Sparkles className="w-3.5 h-3.5" />
                      {selectedCycle === 'ANNUAL'
                        ? plan.discountLabel
                        : 'Acesso Ilimitado Vivilândia'}
                    </div>
                  )}

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider block ${
                          isHighlighted ? 'text-amber-300' : 'text-emerald-800'
                        }`}
                      >
                        {plan.targetModule === 'FAMILY'
                          ? `Módulo Família • Até ${plan.maxProfilesOrStudents} ${
                              plan.maxProfilesOrStudents === 1
                                ? 'perfil infantil'
                                : 'perfis infantis'
                            }`
                          : `Módulo Escola B2B • Até ${plan.maxProfilesOrStudents} alunos licenciados`}
                      </span>
                      <h3
                        className="text-2xl font-bold"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {plan.name}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          isHighlighted ? 'text-emerald-100' : 'text-stone-600'
                        }`}
                      >
                        {plan.description}
                      </p>
                    </div>

                    {/* Bloco de Preço Dinâmico (Mensal vs. Anual) */}
                    <div
                      className={`p-5 rounded-2xl border ${
                        isHighlighted
                          ? 'bg-emerald-900/70 border-emerald-700'
                          : 'bg-stone-50 border-stone-200'
                      }`}
                    >
                      {isFreePlan ? (
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl md:text-4xl font-black font-mono tabular-nums">
                              R$ 0,00
                            </span>
                            <span
                              className={`text-xs font-semibold ${
                                isHighlighted
                                  ? 'text-emerald-200'
                                  : 'text-stone-500'
                              }`}
                            >
                              / para sempre
                            </span>
                          </div>
                          <p
                            className={`text-xs mt-1 font-medium ${
                              isHighlighted
                                ? 'text-emerald-200'
                                : 'text-stone-600'
                            }`}
                          >
                            Acesso imediato aos livros e jogos gratuitos da
                            plataforma.
                          </p>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl md:text-4xl font-black font-mono tabular-nums">
                              R$ {formatBRL(displayedMonthlyPrice)}
                            </span>
                            <span
                              className={`text-xs font-semibold ${
                                isHighlighted
                                  ? 'text-emerald-200'
                                  : 'text-stone-500'
                              }`}
                            >
                              / mês{' '}
                              {selectedCycle === 'ANNUAL'
                                ? 'no plano anual'
                                : 'no plano mensal'}
                            </span>
                          </div>
                          {selectedCycle === 'ANNUAL' ? (
                            <p className="text-xs text-amber-300 font-bold mt-1.5 font-mono tabular-nums">
                              Total anual: R$ {formatBRL(plan.annualPrice)} (De
                              R$ {formatBRL(plan.monthlyPrice * 12)} por R${' '}
                              {formatBRL(plan.annualPrice)})
                            </p>
                          ) : (
                            <p className="text-xs text-emerald-200 mt-1.5">
                              Ou R$ {formatBRL(plan.annualMonthlyEquivalent)}
                              /mês assinando no ciclo anual (
                              {plan.discountLabel})
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Lista de Benefícios */}
                    <div className="space-y-3">
                      <p
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isHighlighted ? 'text-emerald-200' : 'text-stone-500'
                        }`}
                      >
                        O que está incluído:
                      </p>
                      <ul className="space-y-2.5">
                        {plan.features.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs md:text-sm leading-snug"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isHighlighted
                                  ? 'text-amber-400'
                                  : 'text-emerald-700'
                              }`}
                            />
                            <span
                              className={
                                isHighlighted
                                  ? 'text-emerald-50'
                                  : 'text-stone-700'
                              }
                            >
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA de Ativação / Assinatura */}
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan)}
                      className={`w-full py-4 px-6 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                        isHighlighted
                          ? 'bg-amber-400 hover:bg-amber-300 text-stone-950 shadow-md'
                          : 'bg-emerald-900 hover:bg-emerald-950 text-white'
                      }`}
                    >
                      {isCurrentActive ? (
                        <>
                          <Unlock className="w-4 h-4" />
                          Plano Ativo Agora • Acessar Painel
                        </>
                      ) : isFreePlan ? (
                        <>
                          Começar no Plano Gratuito
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Assinar Plano{' '}
                          {selectedCycle === 'ANNUAL' ? 'Anual' : 'Mensal'}{' '}
                          Agora
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <p
                      className={`text-[11px] text-center flex items-center justify-center gap-1.5 ${
                        isHighlighted ? 'text-emerald-200' : 'text-stone-500'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      Ambiente 100% seguro, sem anúncios e com trava Parental
                      Gate.
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
