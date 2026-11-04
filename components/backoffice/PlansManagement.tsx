'use client';

import React, { useState } from 'react';
import {
  CreditCard,
  Users,
  GraduationCap,
  Plus,
  Trash2,
  Save,
  Sparkles,
  CheckCircle2,
  Calculator,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';
import { useVivilandia } from '@/context/vivilandia-context';
import { SubscriptionPlan } from '@/types/vivilandia';

interface PlansManagementProps {
  onNotify?: (message: string) => void;
}

export function PlansManagement({ onNotify }: PlansManagementProps) {
  const {
    subscriptionPlans,
    updateSubscriptionPlan,
    familySubscription,
    schoolSubscription,
    updateFamilySubscription,
    updateSchoolSubscription,
  } = useVivilandia();

  const [moduleFilter, setModuleFilter] = useState<'ALL' | 'FAMILY' | 'SCHOOL'>(
    'ALL'
  );
  const [newFeatureInputs, setNewFeatureInputs] = useState<
    Record<string, string>
  >({});

  const visiblePlans = subscriptionPlans.filter(
    (plan) => moduleFilter === 'ALL' || plan.targetModule === moduleFilter
  );

  const handlePriceChange = (
    plan: SubscriptionPlan,
    field: 'monthlyPrice' | 'annualPrice' | 'annualMonthlyEquivalent',
    rawValue: string
  ) => {
    const numeric = Math.max(0, Number(rawValue) || 0);
    if (field === 'annualPrice') {
      const monthlyEq = Number((numeric / 12).toFixed(2));
      updateSubscriptionPlan(plan.id, {
        annualPrice: numeric,
        annualMonthlyEquivalent: monthlyEq,
      });
    } else if (field === 'annualMonthlyEquivalent') {
      const totalAnnual = Number((numeric * 12).toFixed(2));
      updateSubscriptionPlan(plan.id, {
        annualMonthlyEquivalent: numeric,
        annualPrice: totalAnnual,
      });
    } else {
      updateSubscriptionPlan(plan.id, {
        monthlyPrice: numeric,
      });
    }
  };

  const handleApply20PercentAnnualDiscount = (plan: SubscriptionPlan) => {
    if (plan.monthlyPrice <= 0) return;
    const discountedMonthly = Number((plan.monthlyPrice * 0.8).toFixed(2));
    const discountedAnnualTotal = Number((discountedMonthly * 12).toFixed(2));
    updateSubscriptionPlan(plan.id, {
      annualMonthlyEquivalent: discountedMonthly,
      annualPrice: discountedAnnualTotal,
      discountLabel: 'Economize 20% • 2 meses grátis no Anual',
    });
    if (onNotify) {
      onNotify(
        `Desconto anual de 20% recalculado automaticamente para "${plan.name}" (R$ ${discountedMonthly.toFixed(
          2
        )}/mês no ciclo anual).`
      );
    }
  };

  const handleUpdateFeatureText = (
    plan: SubscriptionPlan,
    featureIndex: number,
    newText: string
  ) => {
    const updated = plan.features.map((f, idx) =>
      idx === featureIndex ? newText : f
    );
    updateSubscriptionPlan(plan.id, { features: updated });
  };

  const handleRemoveFeature = (
    plan: SubscriptionPlan,
    featureIndex: number
  ) => {
    const updated = plan.features.filter((_, idx) => idx !== featureIndex);
    updateSubscriptionPlan(plan.id, { features: updated });
  };

  const handleAddFeature = (plan: SubscriptionPlan) => {
    const text = (newFeatureInputs[plan.id] || '').trim();
    if (!text) return;
    updateSubscriptionPlan(plan.id, {
      features: [...plan.features, text],
    });
    setNewFeatureInputs((prev) => ({ ...prev, [plan.id]: '' }));
  };

  return (
    <div className="space-y-6">
      {/* Barra Superior de Filtros e Simulador Rápido de Assinaturas Ativas */}
      <div className="p-5 rounded-2xl bg-white border border-stone-200 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'ALL', label: 'Todos os Planos (Família & Escola)' },
              { id: 'FAMILY', label: 'Planos Módulo Família (B2C)' },
              { id: 'SCHOOL', label: 'Planos Módulo Escola (B2B)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setModuleFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                moduleFilter === tab.id
                  ? 'bg-emerald-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Atalhos de Simulação de Ciclo Ativo e Visualização na Landing Page */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs">
            <span className="font-semibold text-stone-600">
              Ciclo Família Ativo:
            </span>
            <select
              value={familySubscription.billingCycle}
              onChange={(e) =>
                updateFamilySubscription(
                  e.target.value as 'FREE' | 'MONTHLY' | 'ANNUAL',
                  'ACTIVE'
                )
              }
              className="font-bold text-emerald-900 bg-transparent focus:outline-none"
            >
              <option value="FREE">FREE (Gratuito)</option>
              <option value="MONTHLY">MONTHLY (Mensal)</option>
              <option value="ANNUAL">ANNUAL (Anual)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs">
            <span className="font-semibold text-stone-600">
              Ciclo Escola Ativo:
            </span>
            <select
              value={schoolSubscription.billingCycle}
              onChange={(e) =>
                updateSchoolSubscription(
                  e.target.value as 'FREE' | 'MONTHLY' | 'ANNUAL',
                  'ACTIVE'
                )
              }
              className="font-bold text-emerald-900 bg-transparent focus:outline-none"
            >
              <option value="FREE">FREE (Degustação)</option>
              <option value="MONTHLY">MONTHLY (Mensal)</option>
              <option value="ANNUAL">ANNUAL (Anual)</option>
            </select>
          </div>

          <Link
            href="/#planos-assinatura"
            className="px-3.5 py-2 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-800 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            Ver na Landing Page
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Grid de Edição dos Planos Mensal, Anual e Gratuito */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {visiblePlans.map((plan) => {
          const isFree = plan.monthlyPrice === 0 && plan.id.includes('free');
          const calculatedSavingsPct =
            plan.monthlyPrice > 0
              ? Math.max(
                  0,
                  Math.round(
                    ((plan.monthlyPrice * 12 - plan.annualPrice) /
                      (plan.monthlyPrice * 12)) *
                      100
                  )
                )
              : 0;

          return (
            <div
              key={plan.id}
              className="rounded-2xl bg-white border border-stone-200 p-6 space-y-5 shadow-2xs"
            >
              {/* Cabeçalho do Card de Plano */}
              <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      plan.targetModule === 'FAMILY'
                        ? 'bg-emerald-900 text-white'
                        : 'bg-amber-400 text-stone-950'
                    }`}
                  >
                    {plan.targetModule === 'FAMILY' ? (
                      <Users className="w-5 h-5" />
                    ) : (
                      <GraduationCap className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-800 text-[10px] font-bold uppercase">
                        {plan.targetModule === 'FAMILY'
                          ? 'Módulo Família (Pais & Crianças)'
                          : 'Módulo Escola (B2B)'}
                      </span>
                      {plan.highlighted && (
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-950 text-[10px] font-bold uppercase flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Plano Principal
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 mt-1">
                      {plan.name}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onNotify) {
                      onNotify(
                        `Configurações e preços do plano "${plan.name}" salvos e atualizados na Landing Page e Área dos Pais!`
                      );
                    }
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Save className="w-3.5 h-3.5" />
                  Salvar Plano
                </button>
              </div>

              {/* Nome, Descrição e Limite de Perfis/Alunos */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Nome Comercial do Plano
                  </label>
                  <input
                    type="text"
                    value={plan.name}
                    onChange={(e) =>
                      updateSubscriptionPlan(plan.id, { name: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-bold text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    {plan.targetModule === 'FAMILY'
                      ? 'Máx. Perfis Infantis'
                      : 'Cota Máx. de Alunos'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={plan.maxProfilesOrStudents}
                    onChange={(e) =>
                      updateSubscriptionPlan(plan.id, {
                        maxProfilesOrStudents: Math.max(
                          1,
                          Number(e.target.value) || 1
                        ),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-mono font-bold text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                  Descrição Curta na Vitrine de Preços
                </label>
                <textarea
                  rows={2}
                  value={plan.description}
                  onChange={(e) =>
                    updateSubscriptionPlan(plan.id, {
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-800 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>

              {/* Precificação Mensal vs. Anual e Desconto */}
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-800" />
                    <span className="text-xs font-bold text-stone-900">
                      Precificação Recorrente (Mensal vs. Anual)
                    </span>
                  </div>

                  {!isFree && plan.monthlyPrice > 0 && (
                    <button
                      type="button"
                      onClick={() => handleApply20PercentAnnualDiscount(plan)}
                      className="px-2.5 py-1 rounded-lg bg-amber-200 hover:bg-amber-300 text-stone-950 text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <Calculator className="w-3 h-3" />
                      Recalcular -20% no Anual (Economia atual:{' '}
                      {calculatedSavingsPct}%)
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Preço Mensal (R$)
                    </label>
                    <input
                      type="number"
                      step="0.10"
                      min={0}
                      value={plan.monthlyPrice}
                      onChange={(e) =>
                        handlePriceChange(plan, 'monthlyPrice', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs font-mono font-bold text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Mensal Eq. no Anual (R$)
                    </label>
                    <input
                      type="number"
                      step="0.10"
                      min={0}
                      value={plan.annualMonthlyEquivalent}
                      onChange={(e) =>
                        handlePriceChange(
                          plan,
                          'annualMonthlyEquivalent',
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs font-mono font-bold text-emerald-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Total Anual à Vista (R$)
                    </label>
                    <input
                      type="number"
                      step="1.00"
                      min={0}
                      value={plan.annualPrice}
                      onChange={(e) =>
                        handlePriceChange(plan, 'annualPrice', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs font-mono font-bold text-stone-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Badge de Desconto / Economia no Ciclo Anual (discountLabel)
                  </label>
                  <input
                    type="text"
                    value={plan.discountLabel}
                    onChange={(e) =>
                      updateSubscriptionPlan(plan.id, {
                        discountLabel: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white border border-amber-300 text-xs font-bold text-amber-950"
                  />
                </div>
              </div>

              {/* Editor Dinâmico da Lista de Benefícios (features) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-stone-800">
                    Benefícios Exibidos na Landing Page ({plan.features.length})
                  </label>
                </div>

                <div className="space-y-2">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <input
                        type="text"
                        value={feat}
                        onChange={(e) =>
                          handleUpdateFeatureText(plan, idx, e.target.value)
                        }
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-800 focus:bg-white focus:outline-none focus:border-emerald-700"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(plan, idx)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                        title="Remover benefício"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Adicionar Novo Benefício */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Digite um novo benefício para este plano..."
                    value={newFeatureInputs[plan.id] || ''}
                    onChange={(e) =>
                      setNewFeatureInputs((prev) => ({
                        ...prev,
                        [plan.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddFeature(plan);
                      }
                    }}
                    className="flex-1 px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs text-stone-900 focus:outline-none focus:border-emerald-700"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddFeature(plan)}
                    className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Incluir
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
