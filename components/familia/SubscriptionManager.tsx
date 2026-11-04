'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Sparkles,
  CheckCircle2,
  Unlock,
  Lock,
  Calendar,
  CreditCard,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { BillingCycle, canAccessContent } from '@/types/vivilandia';

export function SubscriptionManager() {
  const {
    family,
    familySubscription,
    subscriptionPlans,
    catalog,
    interactiveBooks,
    updateFamilySubscription,
  } = useVivilandia();

  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const familyFreePlan =
    subscriptionPlans.find(
      (p) => p.targetModule === 'FAMILY' && p.monthlyPrice === 0
    ) || subscriptionPlans[0];

  const familyPaidPlan =
    subscriptionPlans.find(
      (p) => p.targetModule === 'FAMILY' && p.monthlyPrice > 0
    ) || subscriptionPlans[1];

  const currentCycle = familySubscription.billingCycle;

  // Contabiliza itens liberados usando a função utilitária centralizada canAccessContent
  const unlockedCatalogCount = catalog.filter((item) =>
    canAccessContent(
      familySubscription,
      item.accessType,
      family.purchasedItemIds,
      item.id
    )
  ).length;

  const unlockedBooksCount = interactiveBooks.filter((book) =>
    canAccessContent(
      familySubscription,
      book.accessType,
      family.purchasedItemIds,
      book.id
    )
  ).length;

  const formatBRL = (val: number) =>
    val.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const handleSelectBillingCycle = (cycle: BillingCycle) => {
    updateFamilySubscription(cycle, 'ACTIVE');
    if (cycle === 'ANNUAL') {
      setFeedbackNotice(
        `Assinatura atualizada para o Plano Anual (${familyPaidPlan.discountLabel})! Todos os livros e jogos PAID estão 100% liberados na Área da Criança.`
      );
    } else if (cycle === 'MONTHLY') {
      setFeedbackNotice(
        'Assinatura atualizada para o Plano Mensal! Todos os livros e jogos PAID estão liberados na Área da Criança.'
      );
    } else {
      setFeedbackNotice(
        'Conta alterada para o Plano Gratuito (Explorador). Itens marcados como PAID agora exigirão o Parental Gate (7 x 3 = 21) na Área da Criança.'
      );
    }
  };

  return (
    <div className="rounded-3xl bg-white border border-stone-200 p-6 md:p-8 space-y-6 shadow-2xs">
      {/* Cabeçalho do Gerenciador de Assinatura Familiar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Assinatura e Acesso da Família
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase ${
                currentCycle === 'ANNUAL'
                  ? 'bg-amber-300 text-stone-950'
                  : currentCycle === 'MONTHLY'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-stone-200 text-stone-800'
              }`}
            >
              {currentCycle === 'ANNUAL'
                ? 'Plano Anual Ativo'
                : currentCycle === 'MONTHLY'
                ? 'Plano Mensal Ativo'
                : 'Plano Gratuito (Explorador)'}
            </span>
          </div>
          <h3
            className="text-xl md:text-2xl font-bold text-stone-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {currentCycle === 'FREE'
              ? familyFreePlan.name
              : familyPaidPlan.name}
          </h3>
          <p className="text-xs text-stone-600">
            Ciclo atual:{' '}
            <strong>
              {currentCycle === 'ANNUAL'
                ? `Anual (R$ ${formatBRL(
                    familyPaidPlan.annualMonthlyEquivalent
                  )}/mês • Total R$ ${formatBRL(familyPaidPlan.annualPrice)}/ano)`
                : currentCycle === 'MONTHLY'
                ? `Mensal (R$ ${formatBRL(familyPaidPlan.monthlyPrice)}/mês)`
                : 'Gratuito (R$ 0,00)'}
            </strong>{' '}
            · Próxima renovação: <strong>{familySubscription.renewsAt}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs">
            <span className="text-stone-500 block">
              Livros Interativos Liberados
            </span>
            <span className="font-mono font-bold text-stone-900 text-sm">
              {unlockedBooksCount} de {interactiveBooks.length} livros (
              {unlockedCatalogCount}/{catalog.length} no acervo)
            </span>
          </div>

          <Link
            href="/crianca"
            className="px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center gap-1.5 shadow-2xs transition-colors whitespace-nowrap shrink-0"
          >
            Testar na Área da Criança
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Feedback de Mudança de Plano em Tempo Real */}
      {feedbackNotice && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-950 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{feedbackNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedbackNotice(null)}
            className="text-xs font-bold text-emerald-800 hover:underline shrink-0"
          >
            Fechar
          </button>
        </motion.div>
      )}

      {/* Destaque de Migração Mensal -> Anual caso esteja no Mensal ou Gratuito */}
      {currentCycle !== 'ANNUAL' && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-100 via-amber-50 to-emerald-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 block">
                Recomendação Pedagógica • {familyPaidPlan.discountLabel}
              </span>
              <p className="text-xs sm:text-sm font-bold text-stone-900">
                {currentCycle === 'MONTHLY'
                  ? `Migre do Plano Mensal para o Plano Anual e reduza sua mensalidade de R$ ${formatBRL(
                      familyPaidPlan.monthlyPrice
                    )} para R$ ${formatBRL(
                      familyPaidPlan.annualMonthlyEquivalent
                    )}/mês!`
                  : `Libere 100% dos livros e mini-jogos pagos com o Plano Anual por apenas R$ ${formatBRL(
                      familyPaidPlan.annualMonthlyEquivalent
                    )}/mês!`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelectBillingCycle('ANNUAL')}
            className="px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold whitespace-nowrap shrink-0"
          >
            Ativar Plano Anual Agora
          </button>
        </div>
      )}

      {/* 3 Cartões de Simulação e Troca de Ciclo (Gratuito vs. Mensal vs. Anual) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Acesso Gratuito */}
        <div
          className={`rounded-2xl p-5 border-2 flex flex-col justify-between gap-4 transition-all ${
            currentCycle === 'FREE'
              ? 'bg-stone-100 border-stone-900 shadow-xs'
              : 'bg-stone-50/60 border-stone-200'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-md bg-stone-200 text-stone-800 text-[11px] font-bold uppercase">
                Ciclo FREE
              </span>
              {currentCycle === 'FREE' && (
                <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Plano Atual
                </span>
              )}
            </div>

            <div>
              <h4 className="text-base font-bold text-stone-900">
                {familyFreePlan.name}
              </h4>
              <p className="text-2xl font-black text-stone-900 font-mono tabular-nums mt-1">
                R$ 0,00
                <span className="text-xs font-normal text-stone-500">
                  {' '}
                  / sempre
                </span>
              </p>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Libera apenas publicações marcadas como <strong>FREE</strong> no
              Backoffice. Conteúdos <strong>PAID</strong> ficam com cadeado e
              Parental Gate.
            </p>
          </div>

          <button
            type="button"
            disabled={currentCycle === 'FREE'}
            onClick={() => handleSelectBillingCycle('FREE')}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              currentCycle === 'FREE'
                ? 'bg-stone-300 text-stone-600 cursor-default'
                : 'bg-white border border-stone-300 hover:bg-stone-100 text-stone-800'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            {currentCycle === 'FREE'
              ? 'Modo Gratuito Ativo'
              : 'Simular Plano Gratuito'}
          </button>
        </div>

        {/* Card 2: Plano Mensal */}
        <div
          className={`rounded-2xl p-5 border-2 flex flex-col justify-between gap-4 transition-all ${
            currentCycle === 'MONTHLY'
              ? 'bg-emerald-50/80 border-emerald-800 shadow-xs'
              : 'bg-white border-stone-200 hover:border-emerald-300'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[11px] font-bold uppercase flex items-center gap-1">
                <CreditCard className="w-3 h-3" />
                Ciclo MONTHLY
              </span>
              {currentCycle === 'MONTHLY' && (
                <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Plano Atual
                </span>
              )}
            </div>

            <div>
              <h4 className="text-base font-bold text-stone-900">
                Plano Mensal (Semeador)
              </h4>
              <p className="text-2xl font-black text-stone-900 font-mono tabular-nums mt-1">
                R$ {formatBRL(familyPaidPlan.monthlyPrice)}
                <span className="text-xs font-normal text-stone-500">
                  {' '}
                  / mês
                </span>
              </p>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Libera 100% dos livros interativos, mini-jogos e materiais
              digitais <strong>PAID</strong> sem fidelidade anual.
            </p>
          </div>

          <button
            type="button"
            disabled={currentCycle === 'MONTHLY'}
            onClick={() => handleSelectBillingCycle('MONTHLY')}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              currentCycle === 'MONTHLY'
                ? 'bg-emerald-800 text-white cursor-default'
                : 'bg-emerald-700 hover:bg-emerald-800 text-white'
            }`}
          >
            <Unlock className="w-3.5 h-3.5" />
            {currentCycle === 'MONTHLY'
              ? 'Plano Mensal Ativo'
              : 'Ativar Plano Mensal'}
          </button>
        </div>

        {/* Card 3: Plano Anual (Destaque de Economia) */}
        <div
          className={`rounded-2xl p-5 border-2 flex flex-col justify-between gap-4 transition-all relative ${
            currentCycle === 'ANNUAL'
              ? 'bg-amber-50/90 border-amber-500 shadow-sm'
              : 'bg-gradient-to-b from-amber-50/40 to-white border-amber-300 hover:border-amber-500'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-300 text-stone-950 text-[11px] font-black uppercase flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Ciclo ANNUAL
              </span>
              <span className="text-[11px] font-black text-amber-900">
                {familyPaidPlan.discountLabel}
              </span>
            </div>

            <div>
              <h4 className="text-base font-bold text-stone-900">
                Plano Anual Completo
              </h4>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-2xl font-black text-stone-900 font-mono tabular-nums">
                  R$ {formatBRL(familyPaidPlan.annualMonthlyEquivalent)}
                </span>
                <span className="text-xs text-stone-500">/ mês no anual</span>
              </div>
              <p className="text-[11px] font-mono text-amber-900 font-semibold mt-0.5">
                Total: R$ {formatBRL(familyPaidPlan.annualPrice)}/ano
              </p>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Acesso total a todos os conteúdos <strong>PAID</strong> + até{' '}
              {familyPaidPlan.maxProfilesOrStudents} perfis de crianças + bônus
              exclusivos da Dra. Vivi Pretz.
            </p>
          </div>

          <button
            type="button"
            disabled={currentCycle === 'ANNUAL'}
            onClick={() => handleSelectBillingCycle('ANNUAL')}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              currentCycle === 'ANNUAL'
                ? 'bg-amber-400 text-stone-950 cursor-default'
                : 'bg-amber-400 hover:bg-amber-300 text-stone-950 shadow-2xs'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {currentCycle === 'ANNUAL'
              ? 'Plano Anual Ativo'
              : currentCycle === 'MONTHLY'
              ? 'Migrar para Anual com Desconto'
              : 'Assinar Plano Anual'}
          </button>
        </div>
      </div>

      {/* Rodapé de Regra de Entitlement */}
      <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          Validação em tempo real via{' '}
          <code className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-800 font-mono">
            canAccessContent(userSubscription, itemAccessType)
          </code>
        </span>
        <span className="flex items-center gap-1">
          <RefreshCw className="w-3 h-3" />
          Sincronizado com a Área da Criança e Backoffice
        </span>
      </div>
    </div>
  );
}
