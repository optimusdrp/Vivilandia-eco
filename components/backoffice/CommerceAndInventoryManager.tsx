'use client';

import React, { useState } from 'react';
import {
  Package,
  Compass,
  Plus,
  Trash2,
  Percent,
  Sparkles,
  CheckCircle2,
  Truck,
  Crown,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { useHybridCart } from '@/context/HybridCartContext';
import { PedagogicalPillar } from '@/types/vivilandia';

export function CommerceAndInventoryManager() {
  const { catalog, addCatalogItem, subscriptionPlans } = useVivilandia();
  const {
    discountConfig,
    updateDiscountConfig,
    phygitalCombos,
    addPhygitalCombo,
    deletePhygitalCombo,
    productInventoryMeta,
    updateProductInventoryMeta,
  } = useHybridCart();

  // Estado do formulário de Novo Produto Físico / Digital
  const [prodTitle, setProdTitle] = useState('');
  const [prodSubtitle, setProdSubtitle] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodType, setProdType] = useState<'PHYSICAL' | 'DIGITAL'>('PHYSICAL');
  const [prodPillar, setProdPillar] = useState<PedagogicalPillar>('Plantar');
  const [prodPrice, setProdPrice] = useState(129.9);
  const [prodStock, setProdStock] = useState(35);
  const [prodWeightKg, setProdWeightKg] = useState(1.1);

  // Estado do formulário de Novo Combo Phygital
  const [comboTitle, setComboTitle] = useState('');
  const [comboSubtitle, setComboSubtitle] = useState('');
  const [comboCycle, setComboCycle] = useState<'ANNUAL' | 'MONTHLY'>('ANNUAL');
  const [comboPhysicalId, setComboPhysicalId] = useState(
    'kit-fisico-minha-primeira-horta'
  );
  const [comboPrice, setComboPrice] = useState(389.0);
  const [comboBadge, setComboBadge] = useState(
    'Combo Phygital Exclusivo (-20% OFF)'
  );

  const [toast, setToast] = useState<string | null>(null);

  const physicalItems = catalog.filter((i) => i.format === 'PHYSICAL');

  const handleCreateCommerceProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle.trim()) return;

    addCatalogItem({
      title: prodTitle.trim(),
      subtitle:
        prodSubtitle.trim() ||
        (prodType === 'PHYSICAL'
          ? 'Kit Físico Educativo com entrega nacional'
          : 'Material Digital Avulso em PDF / Interativo'),
      description:
        prodDescription.trim() ||
        'Material pedagógico oficial da Prof.ª Dra. Vivi Pretz para plantar, colher e cozinhar em família.',
      category:
        prodType === 'PHYSICAL' ? 'material_fisico' : 'material_digital',
      format: prodType,
      targetAudience: 'PARENTS',
      pillar: prodPillar,
      ageRange: '3 a 8 anos',
      accessTier: 'premium',
      priceBRL: prodPrice,
      stockQuantity: prodType === 'PHYSICAL' ? prodStock : undefined,
      publicationStatus: 'PUBLISHED',
      featured: true,
      author: 'Prof.ª Dra. Vivi Pretz',
      scientificTopic: 'Educação Ambiental e Horta Pedagógica',
      durationOrPages:
        prodType === 'PHYSICAL'
          ? `Peso: ${prodWeightKg}kg • Estoque: ${prodStock} un`
          : 'Download Digital Imediato (PDF)',
      visualPalette: prodType === 'PHYSICAL' ? 'amber' : 'emerald',
    });

    setProdTitle('');
    setProdSubtitle('');
    setProdDescription('');
    setToast(
      `Produto "${prodTitle.trim()}" cadastrado no E-commerce e sincronizado com o Carrinho Híbrido!`
    );
  };

  const handleCreatePhygitalCombo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comboTitle.trim()) return;

    const selectedPhys =
      physicalItems.find((p) => p.id === comboPhysicalId) || physicalItems[0];
    const planPrice = comboCycle === 'ANNUAL' ? 334.8 : 34.9;
    const physPrice = selectedPhys?.priceBRL ?? selectedPhys?.price ?? 149.0;

    addPhygitalCombo({
      title: comboTitle.trim(),
      subtitle:
        comboSubtitle.trim() ||
        `Assinatura ${
          comboCycle === 'ANNUAL' ? 'Anual' : 'Mensal'
        } + ${selectedPhys?.title || 'Kit Físico Vivilândia'}`,
      description:
        'Combo Phygital configurado no Backoffice unindo acesso digital ilimitado na plataforma e entrega física em casa.',
      billingCycle: comboCycle,
      subscriptionPlanId: 'plan-family-complete',
      physicalProductId: selectedPhys?.id || 'kit-fisico-minha-primeira-horta',
      physicalProductTitle:
        selectedPhys?.title || 'Kit Físico: Minha Primeira Horta em Casa',
      originalTotalBRL: Number((planPrice + physPrice).toFixed(2)),
      comboPriceBRL: comboPrice,
      badgeText: comboBadge.trim() || 'Economia Phygital',
    });

    setComboTitle('');
    setComboSubtitle('');
    setToast(
      `Novo Combo Phygital "${comboTitle.trim()}" publicado na Vitrine da Landing Page e Área dos Pais!`
    );
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-stone-200 pb-5 space-y-1">
        <p className="text-xs font-semibold text-emerald-800">
          E-commerce Híbrido, Estoque Físico & Regras de Cross-Sell SaaS
        </p>
        <h1
          className="text-2xl md:text-3xl font-bold text-stone-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Gestão de Loja Física, Estoque, Descontos VIP & Combos Phygital
        </h1>
        <p className="text-xs text-stone-600">
          Configure os percentuais de desconto automático para assinantes Mensal
          e Anual, controle o estoque/peso de kits físicos e crie Combos Phygital.
        </p>
      </div>

      {toast && (
        <div className="p-4 rounded-xl bg-emerald-900 text-white text-xs font-semibold flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-300" />
            {toast}
          </span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="underline opacity-80 hover:opacity-100"
          >
            Fechar
          </button>
        </div>
      )}

      {/* 1. Regra de Desconto VIP de Assinante (Cross-Sell em Tempo Real) */}
      <section className="rounded-2xl bg-white border border-stone-200 p-6 space-y-5">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-stone-900">
              Regras de Desconto VIP de Assinante na Loja Física (Cross-Sell)
            </h2>
            <p className="text-xs text-stone-500">
              Aplicado automaticamente quando o usuário é assinante ou adiciona o
              Plano Mensal/Anual no carrinho junto com livros impressos ou kits.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 space-y-2">
            <label className="block text-xs font-bold text-stone-800">
              Desconto para Assinante MENSAL (%)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={60}
                value={discountConfig.monthlySubscriberPhysicalDiscountPercent}
                onChange={(e) =>
                  updateDiscountConfig({
                    monthlySubscriberPhysicalDiscountPercent: Number(
                      e.target.value
                    ),
                  })
                }
                className="w-24 px-3 py-2 rounded-xl border border-stone-300 font-mono text-base font-bold bg-white"
              />
              <span className="text-xs text-stone-600 font-semibold">
                % OFF em Produtos Físicos
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-emerald-300 space-y-2">
            <label className="block text-xs font-bold text-emerald-950">
              Desconto para Assinante ANUAL (%)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={75}
                value={discountConfig.annualSubscriberPhysicalDiscountPercent}
                onChange={(e) =>
                  updateDiscountConfig({
                    annualSubscriberPhysicalDiscountPercent: Number(
                      e.target.value
                    ),
                  })
                }
                className="w-24 px-3 py-2 rounded-xl border border-emerald-400 font-mono text-base font-bold bg-white text-emerald-950"
              />
              <span className="text-xs text-emerald-900 font-semibold">
                % OFF em Produtos Físicos
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 flex flex-col justify-between">
            <span className="text-xs font-bold text-stone-800">
              Materiais Digitais Avulsos para Assinantes
            </span>
            <p className="text-[11px] text-stone-600 my-1">
              Zera automaticamente o valor de e-books e livros digitais avulsos
              quando há assinatura no carrinho.
            </p>
            <button
              type="button"
              onClick={() =>
                updateDiscountConfig({
                  freeDigitalForSubscribers:
                    !discountConfig.freeDigitalForSubscribers,
                })
              }
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors ${
                discountConfig.freeDigitalForSubscribers
                  ? 'bg-emerald-800 text-white'
                  : 'bg-stone-200 text-stone-700'
              }`}
            >
              {discountConfig.freeDigitalForSubscribers
                ? 'Digitais 100% Inclusos (R$ 0,00)'
                : 'Cobrar Digitais Separadamente'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Cadastro de Produtos Físicos / Digitais + Controle de Estoque e Peso */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleCreateCommerceProduct}
          className="lg:col-span-5 rounded-2xl bg-white border border-stone-200 p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">
                Cadastrar Produto Físico ou Digital
              </h3>
              <p className="text-[11px] text-stone-500">
                Controla estoque, peso para frete e preço avulso
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setProdType('PHYSICAL')}
              className={`py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                prodType === 'PHYSICAL'
                  ? 'bg-amber-400 text-stone-950 border-amber-500'
                  : 'bg-stone-50 text-stone-600 border-stone-200'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              Produto Físico (Frete)
            </button>
            <button
              type="button"
              onClick={() => setProdType('DIGITAL')}
              className={`py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                prodType === 'DIGITAL'
                  ? 'bg-emerald-800 text-white border-emerald-900'
                  : 'bg-stone-50 text-stone-600 border-stone-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Digital Avulso (PDF)
            </button>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700">
              Nome do Produto *
            </label>
            <input
              type="text"
              required
              value={prodTitle}
              onChange={(e) => setProdTitle(e.target.value)}
              placeholder="Ex: Kit Físico Composteira Doméstica Infantil"
              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-stone-700">
              Subtítulo Comercial
            </label>
            <input
              type="text"
              value={prodSubtitle}
              onChange={(e) => setProdSubtitle(e.target.value)}
              placeholder="Ex: Balde ecológico + lupas + guia impresso da Dra. Vivi"
              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700">
                Preço (R$)
              </label>
              <input
                type="number"
                step="0.1"
                value={prodPrice}
                onChange={(e) => setProdPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-mono font-bold"
              />
            </div>

            {prodType === 'PHYSICAL' && (
              <>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-stone-700">
                    Estoque (un)
                  </label>
                  <input
                    type="number"
                    value={prodStock}
                    onChange={(e) => setProdStock(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-mono font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-stone-700">
                    Peso (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={prodWeightKg}
                    onChange={(e) => setProdWeightKg(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-mono font-bold"
                  />
                </div>
              </>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Adicionar Produto à Vitrine Híbrida
          </button>
        </form>

        {/* Tabela de Controle Rápido de Estoque e Peso dos Produtos Físicos */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-stone-900">
                Inventário de Produtos Físicos ({physicalItems.length} itens)
              </h3>
              <p className="text-xs text-stone-500">
                Ajuste estoque e peso para cálculo automático de frete no
                Carrinho Híbrido
              </p>
            </div>
            <Truck className="w-5 h-5 text-emerald-800" />
          </div>

          <div className="space-y-3">
            {physicalItems.map((item) => {
              const meta = productInventoryMeta[item.id] || {
                weightKg: 1.0,
                stockQuantity: item.stockQuantity ?? 30,
              };
              const basePrice = item.priceBRL ?? item.price ?? 119.0;
              const annualPrice = Number(
                (
                  basePrice *
                  (1 -
                    discountConfig.annualSubscriberPhysicalDiscountPercent /
                      100)
                ).toFixed(2)
              );

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-500 font-mono">
                      Avulso: R$ {basePrice.toFixed(2).replace('.', ',')} • VIP
                      Anual (-
                      {discountConfig.annualSubscriberPhysicalDiscountPercent}
                      %):{' '}
                      <strong className="text-emerald-800">
                        R$ {annualPrice.toFixed(2).replace('.', ',')}
                      </strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-xs">
                      <span className="text-[10px] text-stone-500 block">
                        Estoque (un)
                      </span>
                      <input
                        type="number"
                        value={meta.stockQuantity}
                        onChange={(e) =>
                          updateProductInventoryMeta(item.id, {
                            ...meta,
                            stockQuantity: Number(e.target.value),
                          })
                        }
                        className="w-20 px-2.5 py-1 rounded-lg border border-stone-300 bg-white font-mono text-xs font-bold"
                      />
                    </div>
                    <div className="text-xs">
                      <span className="text-[10px] text-stone-500 block">
                        Peso (kg)
                      </span>
                      <input
                        type="number"
                        step="0.1"
                        value={meta.weightKg}
                        onChange={(e) =>
                          updateProductInventoryMeta(item.id, {
                            ...meta,
                            weightKg: Number(e.target.value),
                          })
                        }
                        className="w-20 px-2.5 py-1 rounded-lg border border-stone-300 bg-white font-mono text-xs font-bold"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Criador de "Combos Phygital" (Assinatura + Kit Físico) */}
      <section className="rounded-2xl bg-white border border-stone-200 p-6 space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-stone-900">
              Criador de Combos Phygital (Assinatura SaaS + Kit Físico)
            </h2>
            <p className="text-xs text-stone-500">
              Crie ofertas combinadas (ex: Plano Anual Vivilândia + Kit Físico
              Minha Primeira Horta) para aumentar o ticket médio.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreatePhygitalCombo}
            className="lg:col-span-5 space-y-3 bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200"
          >
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700">
                Título do Combo Phygital *
              </label>
              <input
                type="text"
                required
                value={comboTitle}
                onChange={(e) => setComboTitle(e.target.value)}
                placeholder="Ex: Combo Anual + Kit Sementes & Tabuleiro"
                className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-stone-700">
                  Plano Incluído
                </label>
                <select
                  value={comboCycle}
                  onChange={(e) =>
                    setComboCycle(e.target.value as 'ANNUAL' | 'MONTHLY')
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold"
                >
                  <option value="ANNUAL">Plano Anual Vivilândia</option>
                  <option value="MONTHLY">Plano Mensal Vivilândia</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-stone-700">
                  Preço Promocional (R$)
                </label>
                <input
                  type="number"
                  step="1"
                  value={comboPrice}
                  onChange={(e) => setComboPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-mono font-bold"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700">
                Kit Físico Vinculado ao Combo
              </label>
              <select
                value={comboPhysicalId}
                onChange={(e) => setComboPhysicalId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold"
              >
                {physicalItems.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-stone-700">
                Selo de Destaque
              </label>
              <input
                type="text"
                value={comboBadge}
                onChange={(e) => setComboBadge(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <Crown className="w-4 h-4 text-amber-300" />
              Publicar Combo Phygital
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {phygitalCombos.map((combo) => (
              <div
                key={combo.id}
                className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px] font-black">
                      {combo.badgeText}
                    </span>
                    <span className="text-xs font-mono text-stone-500">
                      Ciclo {combo.billingCycle}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-900">
                    {combo.title}
                  </h4>
                  <p className="text-xs text-stone-600">
                    Inclui: {combo.physicalProductTitle} • Por{' '}
                    <strong className="font-mono text-emerald-900">
                      R$ {combo.comboPriceBRL.toFixed(2).replace('.', ',')}
                    </strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deletePhygitalCombo(combo.id)}
                  className="p-2 rounded-lg text-stone-400 hover:text-rose-700 hover:bg-rose-50"
                  title="Excluir Combo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
