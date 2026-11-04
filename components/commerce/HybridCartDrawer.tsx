'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Crown,
  Package,
  Compass,
  Truck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { useHybridCart } from '@/context/HybridCartContext';

export function HybridCartTriggerButton({
  className = '',
}: {
  className?: string;
}) {
  const { items, openCart, dueTodayTotalBRL, effectiveSubscriberCycle } =
    useHybridCart();

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <button
      type="button"
      onClick={openCart}
      className={`px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold flex items-center gap-2 transition-colors shadow-2xs whitespace-nowrap shrink-0 ${className}`}
    >
      <ShoppingBag className="w-4 h-4" />
      <span>Carrinho Híbrido</span>
      <span className="px-2 py-0.5 rounded-full bg-stone-950 text-amber-300 font-mono text-[11px]">
        {totalCount}
      </span>
      {totalCount > 0 && (
        <span className="hidden sm:inline font-mono text-[11px] text-stone-900">
          • R$ {dueTodayTotalBRL.toFixed(2).replace('.', ',')}
        </span>
      )}
      {effectiveSubscriberCycle !== 'NONE' && totalCount > 0 && (
        <span className="hidden lg:inline px-1.5 py-0.5 rounded bg-emerald-800 text-white text-[10px]">
          VIP
        </span>
      )}
    </button>
  );
}

export function HybridCartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateItemQuantity,
    removeItemFromCart,
    addSubscriptionPlanToCart,
    cepInput,
    setCepInput,
    shippingAddress,
    setShippingAddress,
    shippingQuote,
    calculateShippingForCep,
    discountConfig,
    effectiveSubscriberCycle,
    activePhysicalDiscountPercent,
    requiresShipping,
    rawSubtotalBRL,
    physicalSubscriberDiscountBRL,
    digitalIncludedSavingsBRL,
    totalSubscriberSavingsBRL,
    shippingCostBRL,
    dueTodayTotalBRL,
    recurringSummary,
    potentialAnnualUpsellSavingsBRL,
    lastReceipt,
    clearReceipt,
    completeHybridCheckout,
  } = useHybridCart();

  const formatBRL = (val: number) =>
    `R$ ${val.toFixed(2).replace('.', ',')}`;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-xs">
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="w-full max-w-lg bg-[#FAF8F5] h-full shadow-2xl border-l border-stone-200 flex flex-col justify-between overflow-hidden"
          >
            {/* Header do Drawer */}
            <div className="p-5 bg-white border-b border-stone-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      className="text-lg font-bold text-stone-900"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Carrinho Híbrido Vivilândia
                    </h2>
                    {effectiveSubscriberCycle !== 'NONE' && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[10px] font-black uppercase">
                        VIP {activePhysicalDiscountPercent}% OFF Ativo
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500">
                    Assinaturas SaaS + Kits Físicos de Plantio + Digitais
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Corpo Rolável do Carrinho */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Recibo de Pedido Concluído */}
              {lastReceipt && (
                <div className="p-5 rounded-2xl bg-emerald-900 text-white space-y-3 border border-emerald-700">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-400 text-stone-950 text-xs font-black">
                      Pedido Confirmado #{lastReceipt.orderId}
                    </span>
                    <span className="text-xs text-emerald-200 font-mono">
                      {lastReceipt.completedAt}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">
                    Parabéns! Seu pedido híbrido foi processado!
                  </h3>
                  <p className="text-xs text-emerald-100 leading-relaxed">
                    Os conteúdos digitais e assinaturas já estão liberados na Área
                    da Criança e no Dashboard dos Pais.
                  </p>
                  <div className="p-3 rounded-xl bg-emerald-950/60 text-xs space-y-1 font-mono">
                    <div className="flex justify-between">
                      <span>Valor pago hoje:</span>
                      <strong className="text-amber-300">
                        {formatBRL(lastReceipt.paidTodayBRL)}
                      </strong>
                    </div>
                    {lastReceipt.savedBRL > 0 && (
                      <div className="flex justify-between text-emerald-300">
                        <span>Economia VIP aplicada:</span>
                        <strong>- {formatBRL(lastReceipt.savedBRL)}</strong>
                      </div>
                    )}
                    {lastReceipt.recurringLabel && (
                      <div className="flex justify-between">
                        <span>Assinatura ativa:</span>
                        <span>{lastReceipt.recurringLabel}</span>
                      </div>
                    )}
                    {lastReceipt.shippingAddress && (
                      <div className="pt-1 border-t border-emerald-800 text-[11px] text-emerald-200">
                        Entrega: {lastReceipt.shippingAddress}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={clearReceipt}
                    className="w-full py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold transition-colors"
                  >
                    Fechar Recibo
                  </button>
                </div>
              )}

              {items.length === 0 ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-stone-200/70 text-stone-500 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div className="space-y-1 max-w-xs mx-auto">
                    <h3 className="text-base font-bold text-stone-900">
                      Seu carrinho híbrido está vazio
                    </h3>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Combine uma assinatura (Mensal ou Anual) com Kits Físicos de
                      Plantio ou Livros Impressos para ganhar até{' '}
                      {discountConfig.annualSubscriberPhysicalDiscountPercent}%
                      de desconto automático!
                    </p>
                  </div>
                  <div className="pt-2 flex flex-col gap-2 max-w-xs mx-auto">
                    <button
                      type="button"
                      onClick={() =>
                        addSubscriptionPlanToCart('ANNUAL', 'FAMILY')
                      }
                      className="py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Crown className="w-4 h-4 text-amber-300" />
                      Adicionar Plano Anual (-20% OFF na Loja)
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* ONE-CLICK UPSELL BANNER INTELIGENTE (Quando usuário só tem itens avulsos e não é assinante) */}
                  {effectiveSubscriberCycle === 'NONE' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl bg-gradient-to-br from-amber-100 via-amber-50 to-emerald-50 border-2 border-amber-400 p-4 space-y-3 shadow-xs"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 block">
                            One-Click Upsell Inteligente · Cross-Sell VIP
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-stone-900 leading-snug">
                            Adicione o <strong>Plano Anual</strong> agora e
                            economize{' '}
                            <span className="text-emerald-800 underline font-black">
                              {formatBRL(
                                Math.max(potentialAnnualUpsellSavingsBRL, 29.8)
                              )}
                            </span>{' '}
                            neste pedido + tenha acesso ilimitado à Vivilândia!
                          </p>
                          <p className="text-[11px] text-stone-600">
                            Derruba o preço dos livros/kits físicos em{' '}
                            <strong>
                              {
                                discountConfig.annualSubscriberPhysicalDiscountPercent
                              }
                              % OFF
                            </strong>{' '}
                            e zera o custo dos materiais digitais avulsos!
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            addSubscriptionPlanToCart('ANNUAL', 'FAMILY')
                          }
                          className="py-2.5 px-3 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                        >
                          <Crown className="w-3.5 h-3.5 text-amber-300" />
                          + Plano Anual (-
                          {
                            discountConfig.annualSubscriberPhysicalDiscountPercent
                          }
                          % Físicos)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            addSubscriptionPlanToCart('MONTHLY', 'FAMILY')
                          }
                          className="py-2.5 px-3 rounded-xl bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          + Plano Mensal (-
                          {
                            discountConfig.monthlySubscriberPhysicalDiscountPercent
                          }
                          % Físicos)
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Banner de confirmação quando o Desconto VIP de Assinante está ativo */}
                  {effectiveSubscriberCycle !== 'NONE' && (
                    <div className="p-3.5 rounded-2xl bg-emerald-900 text-white flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
                        <div className="text-xs">
                          <p className="font-bold">
                            Benefício VIP Assinante (
                            {effectiveSubscriberCycle === 'ANNUAL'
                              ? 'Anual'
                              : 'Mensal'}
                            ) Ativo!
                          </p>
                          <p className="text-emerald-200 text-[11px]">
                            {activePhysicalDiscountPercent}% OFF nos produtos
                            físicos + Materiais digitais gratuitos neste pedido.
                          </p>
                        </div>
                      </div>
                      {totalSubscriberSavingsBRL > 0 && (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-stone-950 font-mono text-xs font-black shrink-0">
                          -{formatBRL(totalSubscriberSavingsBRL)}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Lista de Itens no Carrinho */}
                  <div className="space-y-3">
                    {items.map((item) => {
                      const isPhysical = item.itemType === 'PHYSICAL_PRODUCT';
                      const isDigital = item.itemType === 'DIGITAL_ASSET';
                      const isPlan = item.itemType === 'SUBSCRIPTION_PLAN';

                      const rawLineTotal = item.unitPrice * item.quantity;
                      const discountedLineTotal = isPhysical
                        ? rawLineTotal *
                          (1 - activePhysicalDiscountPercent / 100)
                        : isDigital &&
                          effectiveSubscriberCycle !== 'NONE' &&
                          discountConfig.freeDigitalForSubscribers
                        ? 0
                        : rawLineTotal;

                      const hasLineDiscount =
                        discountedLineTotal < rawLineTotal - 0.01;

                      return (
                        <div
                          key={item.id}
                          className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                  isPlan
                                    ? 'bg-emerald-900 text-amber-300'
                                    : isPhysical
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-sky-100 text-sky-900'
                                }`}
                              >
                                {isPlan && <Crown className="w-5 h-5" />}
                                {isPhysical && <Package className="w-5 h-5" />}
                                {isDigital && <Compass className="w-5 h-5" />}
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-700 text-[10px] font-bold uppercase">
                                    {isPlan
                                      ? `Assinatura (${
                                          item.billingCycle === 'ANNUAL'
                                            ? 'Anual'
                                            : 'Mensal'
                                        })`
                                      : isPhysical
                                      ? 'Produto Físico (Entrega)'
                                      : 'Material Digital'}
                                  </span>
                                  {isPhysical &&
                                    activePhysicalDiscountPercent > 0 && (
                                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-black">
                                        -{activePhysicalDiscountPercent}% VIP
                                      </span>
                                    )}
                                  {isDigital &&
                                    effectiveSubscriberCycle !== 'NONE' && (
                                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-black">
                                        Incluso no Plano
                                      </span>
                                    )}
                                </div>
                                <h4 className="text-sm font-bold text-stone-900 mt-1 leading-snug">
                                  {item.title}
                                </h4>
                                <p className="text-[11px] text-stone-500">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItemFromCart(item.id)}
                              className="p-1.5 rounded-lg text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                              title="Remover item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                            {isPhysical ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateItemQuantity(
                                      item.id,
                                      item.quantity - 1
                                    )
                                  }
                                  className="w-7 h-7 rounded-lg border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-100"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="font-mono text-xs font-bold w-6 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateItemQuantity(
                                      item.id,
                                      item.quantity + 1
                                    )
                                  }
                                  className="w-7 h-7 rounded-lg border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-100"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <span className="text-[11px] text-stone-500 font-medium">
                                {isPlan
                                  ? 'Assinatura Recorrente'
                                  : 'Licença Digital Imediata'}
                              </span>
                            )}

                            <div className="text-right font-mono">
                              {hasLineDiscount && (
                                <span className="text-xs text-stone-400 line-through mr-2">
                                  {formatBRL(rawLineTotal)}
                                </span>
                              )}
                              <span className="text-sm font-black text-emerald-900">
                                {discountedLineTotal === 0
                                  ? 'R$ 0,00 (Grátis no Plano)'
                                  : formatBRL(discountedLineTotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Simulador de CEP / Frete e Endereço (Exibido apenas quando há PHYSICAL_PRODUCT no carrinho) */}
                  {requiresShipping && (
                    <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                          <Truck className="w-4 h-4 text-emerald-800" />
                          Cálculo de Frete & Entrega (Itens Físicos)
                        </span>
                        {shippingQuote && (
                          <span className="text-xs font-mono font-bold text-emerald-900">
                            {formatBRL(shippingQuote.costBRL)} (
                            {shippingQuote.deliveryDays} dias úteis)
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={cepInput}
                          onChange={(e) => setCepInput(e.target.value)}
                          placeholder="Digite seu CEP (ex: 90010-150)"
                          className="flex-1 px-3 py-2 rounded-xl border border-stone-300 text-xs font-mono focus:outline-none focus:border-emerald-800"
                        />
                        <button
                          type="button"
                          onClick={() => calculateShippingForCep(cepInput)}
                          className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold whitespace-nowrap"
                        >
                          Calcular CEP
                        </button>
                      </div>

                      {shippingQuote && (
                        <div className="text-[11px] text-stone-600 bg-stone-50 p-2.5 rounded-xl border border-stone-200/80 space-y-1">
                          <p className="font-semibold text-stone-800">
                            {shippingQuote.carrierName} —{' '}
                            {shippingQuote.cityState}
                          </p>
                          <div className="flex items-center gap-1.5 pt-1">
                            <MapPin className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
                            <input
                              type="text"
                              value={shippingAddress}
                              onChange={(e) =>
                                setShippingAddress(e.target.value)
                              }
                              placeholder="Endereço completo para envio do Kit Físico"
                              className="w-full bg-white px-2.5 py-1 rounded border border-stone-200 text-xs text-stone-800"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Rodapé com Resumo Financeiro Separado (Valor Hoje vs. Valor da Recorrência) */}
            {items.length > 0 && (
              <div className="p-5 bg-white border-t border-stone-200 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal dos itens:</span>
                    <span className="font-mono">{formatBRL(rawSubtotalBRL)}</span>
                  </div>

                  {physicalSubscriberDiscountBRL > 0 && (
                    <div className="flex justify-between text-emerald-800 font-semibold">
                      <span>
                        Desconto VIP Assinante ({activePhysicalDiscountPercent}%
                        nos Físicos):
                      </span>
                      <span className="font-mono">
                        - {formatBRL(physicalSubscriberDiscountBRL)}
                      </span>
                    </div>
                  )}

                  {digitalIncludedSavingsBRL > 0 && (
                    <div className="flex justify-between text-emerald-800 font-semibold">
                      <span>Materiais Digitais Inclusos na Assinatura:</span>
                      <span className="font-mono">
                        - {formatBRL(digitalIncludedSavingsBRL)}
                      </span>
                    </div>
                  )}

                  {requiresShipping && (
                    <div className="flex justify-between text-stone-600">
                      <span>Frete EcoLogística ({cepInput}):</span>
                      <span className="font-mono">
                        + {formatBRL(shippingCostBRL)}
                      </span>
                    </div>
                  )}

                  <div className="pt-2 border-t border-stone-200 flex items-baseline justify-between">
                    <span className="text-sm font-bold text-stone-900">
                      Total a Pagar Hoje:
                    </span>
                    <span className="text-xl font-black font-mono text-emerald-950">
                      {formatBRL(dueTodayTotalBRL)}
                    </span>
                  </div>

                  {recurringSummary && (
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-[11px] text-amber-950">
                      <span className="font-semibold">
                        Recorrência da Assinatura:
                      </span>
                      <span className="font-mono font-bold">
                        {recurringSummary.label}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={completeHybridCheckout}
                  className="w-full py-3.5 px-5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <span>Finalizar Pedido Híbrido Agora</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
