'use client';

import React, { useState } from 'react';
import {
  Package,
  Compass,
  BookOpen,
  Gamepad2,
  ShoppingBag,
  Sparkles,
  Crown,
  Truck,
  Check,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { useHybridCart } from '@/context/HybridCartContext';

export function ProductCatalog({
  variant: _variant,
}: {
  variant?: 'LANDING' | 'PARENT' | 'SCHOOL';
} = {}) {
  const { catalog } = useVivilandia();
  const {
    addCatalogItemToCart,
    addPhygitalComboToCart,
    addSubscriptionPlanToCart,
    phygitalCombos,
    discountConfig,
    effectiveSubscriberCycle,
    activePhysicalDiscountPercent,
    productInventoryMeta,
  } = useHybridCart();

  const [tab, setTab] = useState<'COMBOS' | 'FISICOS' | 'DIGITAIS'>('COMBOS');

  const physicalProducts = catalog.filter((i) => i.format === 'PHYSICAL');
  const digitalPaidProducts = catalog.filter(
    (i) =>
      i.format !== 'PHYSICAL' &&
      (i.accessType === 'PAID' || i.accessTier === 'premium')
  );

  const formatBRL = (val: number) =>
    `R$ ${val.toFixed(2).replace('.', ',')}`;

  return (
    <section id="loja-hibrida" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-emerald-800">
              Vitrine Híbrida SaaS + E-commerce · Plantar, Colher e Cozinhar
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-950 text-[11px] font-bold">
              Assinantes têm até{' '}
              {discountConfig.annualSubscriberPhysicalDiscountPercent}% OFF nos
              Kits Físicos
            </span>
          </div>
          <h2
            className="text-2xl md:text-3xl font-bold text-stone-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Combos Phygital, Kits Físicos de Plantio & Materiais Digitais
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Adicione no mesmo carrinho uma <strong>Assinatura Recorrente</strong>{' '}
            (Mensal ou Anual), <strong>Kits Físicos</strong> entregues em casa e{' '}
            <strong>E-books Digitais</strong> da Prof.ª Dra. Vivi Pretz.
          </p>
        </div>

        {/* Filtro de Abas da Vitrine */}
        <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-xl shrink-0">
          {(
            [
              { id: 'COMBOS', label: `Combos Phygital (${phygitalCombos.length})` },
              {
                id: 'FISICOS',
                label: `Kits & Livros Físicos (${physicalProducts.length})`,
              },
              {
                id: 'DIGITAIS',
                label: `Digitais Avulsos (${digitalPaidProducts.length})`,
              },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'bg-white text-stone-900 shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ABA 1: COMBOS PHYGITAL (Assinatura + Kit Físico) */}
      {tab === 'COMBOS' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {phygitalCombos.map((combo) => (
            <div
              key={combo.id}
              className="rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-white p-7 border border-emerald-800 flex flex-col justify-between space-y-6 shadow-md"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {combo.badgeText}
                  </span>
                  <span className="text-xs font-mono text-emerald-200">
                    Ciclo {combo.billingCycle === 'ANNUAL' ? 'Anual' : 'Mensal'}{' '}
                    + Envio Físico
                  </span>
                </div>

                <h3
                  className="text-xl sm:text-2xl font-bold leading-snug"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {combo.title}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                  {combo.subtitle}
                </p>
                <p className="text-xs text-emerald-200/80 leading-relaxed">
                  {combo.description}
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-emerald-300 line-through font-mono block">
                    De {formatBRL(combo.originalTotalBRL)}
                  </span>
                  <span className="text-2xl font-black font-mono text-amber-300">
                    {formatBRL(combo.comboPriceBRL)}
                  </span>
                  <span className="text-[11px] text-emerald-200 block">
                    Aplica desconto automático no carrinho
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => addPhygitalComboToCart(combo)}
                  className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Adicionar Combo ao Carrinho
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ABA 2: MATERIAIS FÍSICOS (Exigem Frete + Têm Desconto VIP para Assinantes) */}
      {tab === 'FISICOS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {physicalProducts.map((product) => {
            const rawPrice = product.priceBRL ?? product.price ?? 119.0;
            const vipDiscountPercent =
              activePhysicalDiscountPercent > 0
                ? activePhysicalDiscountPercent
                : discountConfig.annualSubscriberPhysicalDiscountPercent;
            const vipPrice = Number(
              (rawPrice * (1 - vipDiscountPercent / 100)).toFixed(2)
            );
            const meta = productInventoryMeta[product.id];
            const stock = meta?.stockQuantity ?? product.stockQuantity ?? 25;
            const weight = meta?.weightKg ?? 0.9;

            return (
              <div
                key={product.id}
                className="rounded-2xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-5 shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-950 font-bold flex items-center gap-1">
                      <Package className="w-3.5 h-3.5" />
                      Produto Físico
                    </span>
                    <span className="font-mono text-stone-500">
                      Estoque: {stock} un • {weight}kg
                    </span>
                  </div>

                  <h3
                    className="text-lg font-bold text-stone-900 leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {product.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between text-xs">
                    <span className="font-semibold text-emerald-950 flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5 text-amber-600" />
                      Preço VIP Assinante (-{vipDiscountPercent}%):
                    </span>
                    <span className="font-mono font-black text-emerald-900">
                      {formatBRL(vipPrice)}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-stone-500 block">
                      Preço Avulso:
                    </span>
                    <span className="font-mono text-base font-bold text-stone-900">
                      {effectiveSubscriberCycle !== 'NONE' ? (
                        <>
                          <span className="line-through text-stone-400 text-xs mr-1.5">
                            {formatBRL(rawPrice)}
                          </span>
                          <span className="text-emerald-800">
                            {formatBRL(vipPrice)}
                          </span>
                        </>
                      ) : (
                        formatBRL(rawPrice)
                      )}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => addCatalogItemToCart(product)}
                    className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Por no Carrinho
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ABA 3: MATERIAIS DIGITAIS AVULSOS (Gratuitos para Assinantes Mensal/Anual) */}
      {tab === 'DIGITAIS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {digitalPaidProducts.map((item) => {
            const rawPrice = item.priceBRL ?? item.price ?? 29.9;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-5 shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-md bg-sky-100 text-sky-900 font-bold flex items-center gap-1">
                      {item.format === 'INTERACTIVE_BOOK' ? (
                        <BookOpen className="w-3.5 h-3.5" />
                      ) : item.format === 'INTERACTIVE_GAME' ? (
                        <Gamepad2 className="w-3.5 h-3.5" />
                      ) : (
                        <Compass className="w-3.5 h-3.5" />
                      )}
                      Digital Avulso
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[11px] font-bold">
                      Grátis no Plano Mensal/Anual
                    </span>
                  </div>

                  <h3
                    className="text-lg font-bold text-stone-900 leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-stone-500 block">
                      Compra Avulsa:
                    </span>
                    <span className="font-mono text-base font-bold text-stone-900">
                      {effectiveSubscriberCycle !== 'NONE' ? (
                        <span className="text-emerald-800 text-xs font-black">
                          R$ 0,00 (Incluso no seu Plano)
                        </span>
                      ) : (
                        formatBRL(rawPrice)
                      )}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => addCatalogItemToCart(item)}
                    className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Comprar Avulso
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
