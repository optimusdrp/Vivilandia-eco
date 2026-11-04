'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import { useVivilandia } from '@/context/vivilandia-context';
import { BillingCycle, EducationalItem } from '@/types/vivilandia';

export type HybridCartItemType =
  | 'SUBSCRIPTION_PLAN'
  | 'PHYSICAL_PRODUCT'
  | 'DIGITAL_ASSET';

export interface HybridCartItem {
  id: string;
  title: string;
  subtitle: string;
  itemType: HybridCartItemType;
  unitPrice: number;
  quantity: number;
  /** Ciclo de cobrança caso itemType === 'SUBSCRIPTION_PLAN' */
  billingCycle?: 'MONTHLY' | 'ANNUAL';
  targetModule?: 'FAMILY' | 'SCHOOL';
  /** Peso estimado em kg para produtos físicos */
  weightKg?: number;
  /** Estoque disponível para produtos físicos */
  stockAvailable?: number;
  /** ID de referência no catálogo principal */
  catalogItemId?: string;
}

export interface PhygitalCombo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  billingCycle: 'MONTHLY' | 'ANNUAL';
  subscriptionPlanId: string;
  physicalProductId: string;
  physicalProductTitle: string;
  originalTotalBRL: number;
  comboPriceBRL: number;
  badgeText: string;
}

export interface CommerceDiscountConfig {
  monthlySubscriberPhysicalDiscountPercent: number;
  annualSubscriberPhysicalDiscountPercent: number;
  freeDigitalForSubscribers: boolean;
}

export interface ShippingQuote {
  cep: string;
  cityState: string;
  carrierName: string;
  deliveryDays: number;
  costBRL: number;
}

export interface CheckoutReceipt {
  orderId: string;
  completedAt: string;
  itemsCount: number;
  paidTodayBRL: number;
  savedBRL: number;
  recurringLabel: string | null;
  shippingAddress?: string;
}

interface HybridCartContextType {
  items: HybridCartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  // Cart Actions
  addItemToCart: (item: Omit<HybridCartItem, 'quantity'>, qty?: number) => void;
  addCatalogItemToCart: (catalogItem: EducationalItem) => void;
  addSubscriptionPlanToCart: (
    billingCycle: 'MONTHLY' | 'ANNUAL',
    targetModule?: 'FAMILY' | 'SCHOOL'
  ) => void;
  addPhygitalComboToCart: (combo: PhygitalCombo) => void;
  updateItemQuantity: (itemId: string, quantity: number) => void;
  removeItemFromCart: (itemId: string) => void;
  clearCart: () => void;
  // Shipping & CEP Simulator
  cepInput: string;
  setCepInput: (cep: string) => void;
  shippingAddress: string;
  setShippingAddress: (addr: string) => void;
  shippingQuote: ShippingQuote | null;
  calculateShippingForCep: (cep: string) => void;
  // Discount & Cross-Sell Configuration (Backoffice)
  discountConfig: CommerceDiscountConfig;
  updateDiscountConfig: (updates: Partial<CommerceDiscountConfig>) => void;
  phygitalCombos: PhygitalCombo[];
  addPhygitalCombo: (combo: Omit<PhygitalCombo, 'id'>) => void;
  deletePhygitalCombo: (comboId: string) => void;
  // Inventory Metadata (Weight & Stock overrides)
  productInventoryMeta: Record<
    string,
    { weightKg: number; stockQuantity: number }
  >;
  updateProductInventoryMeta: (
    itemId: string,
    meta: { weightKg: number; stockQuantity: number }
  ) => void;
  // Real-time Smart Totals
  hasActiveSubscriptionInProfile: boolean;
  hasSubscriptionInCart: boolean;
  effectiveSubscriberCycle: 'NONE' | 'MONTHLY' | 'ANNUAL';
  activePhysicalDiscountPercent: number;
  requiresShipping: boolean;
  rawSubtotalBRL: number;
  physicalSubscriberDiscountBRL: number;
  digitalIncludedSavingsBRL: number;
  totalSubscriberSavingsBRL: number;
  shippingCostBRL: number;
  dueTodayTotalBRL: number;
  recurringSummary: {
    amountBRL: number;
    cycle: 'MONTHLY' | 'ANNUAL';
    label: string;
  } | null;
  /** Economia imediata que o usuário teria nos itens atuais se clicar no 1-Click Upsell para o Plano Anual */
  potentialAnnualUpsellSavingsBRL: number;
  // Checkout
  lastReceipt: CheckoutReceipt | null;
  clearReceipt: () => void;
  completeHybridCheckout: () => CheckoutReceipt | null;
}

const INITIAL_PHYGITAL_COMBOS: PhygitalCombo[] = [
  {
    id: 'combo-anual-primeira-horta',
    title: 'Combo Phygital: Plano Anual Vivilândia + Kit Físico Minha Primeira Horta',
    subtitle:
      '12 meses de acesso digital ilimitado + Caixa física com sementes orgânicas, terra viva, pá infantil e livro impresso',
    description:
      'A experiência completa idealizada pela Prof.ª Dra. Vivi Pretz: a criança lê e joga no app e planta de verdade em casa com o kit físico.',
    billingCycle: 'ANNUAL',
    subscriptionPlanId: 'plan-family-complete',
    physicalProductId: 'kit-fisico-minha-primeira-horta',
    physicalProductTitle: 'Kit Físico: Minha Primeira Horta em Casa',
    originalTotalBRL: 483.8,
    comboPriceBRL: 399.0,
    badgeText: 'Economize R$ 84,80 + Frete Reduzido',
  },
  {
    id: 'combo-mensal-livro-impresso',
    title: 'Combo Descoberta: Plano Mensal + Livro Impresso e Jogo de Tabuleiro',
    subtitle:
      'Assinatura Mensal Vivilândia + Jogo Físico Trilha da Colheita e Compostagem com 15% OFF imediato',
    description:
      'Comece sua assinatura mensal já recebendo em casa o jogo de tabuleiro ecológico em madeira reflorestada.',
    billingCycle: 'MONTHLY',
    subscriptionPlanId: 'plan-family-complete',
    physicalProductId: 'jogo-fisico-tabuleiro-colheita',
    physicalProductTitle: 'Jogo de Tabuleiro Físico: Trilha da Colheita',
    originalTotalBRL: 153.9,
    comboPriceBRL: 131.0,
    badgeText: '15% OFF no Kit Físico',
  },
];

const STORAGE_CART_KEY = 'vivilandia_hybrid_cart_v1';
const STORAGE_COMMERCE_CONFIG_KEY = 'vivilandia_commerce_config_v1';

const HybridCartContext = createContext<HybridCartContextType | undefined>(
  undefined
);

export function HybridCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    catalog,
    subscriptionPlans,
    familySubscription,
    updateFamilySubscription,
    updateSchoolSubscription,
    purchaseItem,
    updateCatalogItem,
    mapFormatToCategory,
  } = useVivilandia() as ReturnType<typeof useVivilandia> & {
    mapFormatToCategory?: unknown;
  };

  const [items, setItems] = useState<HybridCartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cepInput, setCepInput] = useState('90010-150');
  const [shippingAddress, setShippingAddress] = useState(
    'Rua das Hortênsias, 240 — Porto Alegre, RS'
  );
  const [shippingQuote, setShippingQuote] = useState<ShippingQuote | null>({
    cep: '90010-150',
    cityState: 'Porto Alegre, RS',
    carrierName: 'EcoLogística Vivilândia (Embalagem Biodegradável)',
    deliveryDays: 4,
    costBRL: 22.9,
  });

  const [discountConfig, setDiscountConfig] = useState<CommerceDiscountConfig>({
    monthlySubscriberPhysicalDiscountPercent: 15,
    annualSubscriberPhysicalDiscountPercent: 20,
    freeDigitalForSubscribers: true,
  });

  const [phygitalCombos, setPhygitalCombos] = useState<PhygitalCombo[]>(
    INITIAL_PHYGITAL_COMBOS
  );

  const [productInventoryMeta, setProductInventoryMeta] = useState<
    Record<string, { weightKg: number; stockQuantity: number }>
  >({
    'kit-fisico-minha-primeira-horta': { weightKg: 1.4, stockQuantity: 42 },
    'jogo-fisico-tabuleiro-colheita': { weightKg: 0.9, stockQuantity: 28 },
  });

  const [lastReceipt, setLastReceipt] = useState<CheckoutReceipt | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hidratação do LocalStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const savedCart = window.localStorage.getItem(STORAGE_CART_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
      const savedConfig = window.localStorage.getItem(
        STORAGE_COMMERCE_CONFIG_KEY
      );
      if (savedConfig) {
        const parsed = JSON.parse(savedConfig);
        if (parsed.discountConfig) setDiscountConfig(parsed.discountConfig);
        if (parsed.phygitalCombos) setPhygitalCombos(parsed.phygitalCombos);
        if (parsed.productInventoryMeta)
          setProductInventoryMeta(parsed.productInventoryMeta);
      }
    } catch {
      // Ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(items));
      window.localStorage.setItem(
        STORAGE_COMMERCE_CONFIG_KEY,
        JSON.stringify({
          discountConfig,
          phygitalCombos,
          productInventoryMeta,
        })
      );
    } catch {
      // Ignore
    }
  }, [items, discountConfig, phygitalCombos, productInventoryMeta, hydrated]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const addItemToCart = useCallback(
    (newItem: Omit<HybridCartItem, 'quantity'>, qty = 1) => {
      setLastReceipt(null);
      setItems((prev) => {
        // Se for um plano de assinatura, substitui qualquer plano anterior no carrinho
        if (newItem.itemType === 'SUBSCRIPTION_PLAN') {
          const withoutOtherPlans = prev.filter(
            (i) => i.itemType !== 'SUBSCRIPTION_PLAN'
          );
          return [...withoutOtherPlans, { ...newItem, quantity: 1 }];
        }

        const existingIndex = prev.findIndex((i) => i.id === newItem.id);
        if (existingIndex > -1) {
          return prev.map((i, idx) =>
            idx === existingIndex
              ? {
                  ...i,
                  quantity:
                    i.itemType === 'DIGITAL_ASSET' ? 1 : i.quantity + qty,
                }
              : i
          );
        }

        return [
          ...prev,
          {
            ...newItem,
            quantity: newItem.itemType === 'DIGITAL_ASSET' ? 1 : qty,
          },
        ];
      });
      setIsCartOpen(true);
    },
    []
  );

  const addCatalogItemToCart = useCallback(
    (catalogItem: EducationalItem) => {
      const isPhysical = catalogItem.format === 'PHYSICAL';
      const meta = productInventoryMeta[catalogItem.id];
      const unitPrice = catalogItem.priceBRL ?? catalogItem.price ?? 39.9;

      addItemToCart({
        id: catalogItem.id,
        catalogItemId: catalogItem.id,
        title: catalogItem.title,
        subtitle: catalogItem.subtitle,
        itemType: isPhysical ? 'PHYSICAL_PRODUCT' : 'DIGITAL_ASSET',
        unitPrice,
        weightKg: isPhysical ? meta?.weightKg ?? 0.85 : 0,
        stockAvailable: isPhysical
          ? meta?.stockQuantity ?? catalogItem.stockQuantity ?? 25
          : undefined,
      });
    },
    [addItemToCart, productInventoryMeta]
  );

  const addSubscriptionPlanToCart = useCallback(
    (
      billingCycle: 'MONTHLY' | 'ANNUAL',
      targetModule: 'FAMILY' | 'SCHOOL' = 'FAMILY'
    ) => {
      const plan =
        subscriptionPlans.find(
          (p) => p.targetModule === targetModule && p.monthlyPrice > 0
        ) || subscriptionPlans[1];

      const price =
        billingCycle === 'ANNUAL'
          ? plan?.annualPrice ?? 334.8
          : plan?.monthlyPrice ?? 34.9;

      addItemToCart({
        id: `cart-sub-${targetModule.toLowerCase()}-${billingCycle.toLowerCase()}`,
        title:
          billingCycle === 'ANNUAL'
            ? `${plan?.name || 'Plano Vivilândia Completo'} — Ciclo Anual`
            : `${plan?.name || 'Plano Vivilândia Completo'} — Ciclo Mensal`,
        subtitle:
          billingCycle === 'ANNUAL'
            ? 'Acesso ilimitado por 12 meses + 20% OFF automático nos materiais físicos + Digitais Inclusos'
            : 'Acesso ilimitado mensal + 15% OFF automático nos materiais físicos + Digitais Inclusos',
        itemType: 'SUBSCRIPTION_PLAN',
        unitPrice: price,
        billingCycle,
        targetModule,
      });
    },
    [subscriptionPlans, addItemToCart]
  );

  const addPhygitalComboToCart = useCallback(
    (combo: PhygitalCombo) => {
      // Adiciona a assinatura correspondente + o produto físico no carrinho
      addSubscriptionPlanToCart(combo.billingCycle, 'FAMILY');
      const physicalMatch = catalog.find(
        (c) => c.id === combo.physicalProductId
      );
      if (physicalMatch) {
        addCatalogItemToCart(physicalMatch);
      } else {
        addItemToCart({
          id: combo.physicalProductId,
          catalogItemId: combo.physicalProductId,
          title: combo.physicalProductTitle,
          subtitle: 'Kit Físico Phygital com Sementes e Guia da Dra. Vivi',
          itemType: 'PHYSICAL_PRODUCT',
          unitPrice: 149.0,
          weightKg: 1.2,
          stockAvailable: 30,
        });
      }
      setIsCartOpen(true);
    },
    [addSubscriptionPlanToCart, catalog, addCatalogItemToCart, addItemToCart]
  );

  const updateItemQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === itemId
          ? {
              ...i,
              quantity:
                i.itemType === 'SUBSCRIPTION_PLAN' ||
                i.itemType === 'DIGITAL_ASSET'
                  ? 1
                  : quantity,
            }
          : i
      )
    );
  }, []);

  const removeItemFromCart = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const calculateShippingForCep = useCallback(
    (cep: string) => {
      const clean = cep.replace(/\D/g, '');
      setCepInput(cep);
      const totalWeight = items
        .filter((i) => i.itemType === 'PHYSICAL_PRODUCT')
        .reduce((acc, i) => acc + (i.weightKg || 0.8) * i.quantity, 0);

      const isSouthOrSoutheast =
        clean.startsWith('9') ||
        clean.startsWith('8') ||
        clean.startsWith('0') ||
        clean.startsWith('1') ||
        clean.startsWith('2') ||
        clean.startsWith('3');

      const baseCost = isSouthOrSoutheast ? 18.9 : 27.9;
      const weightSurcharge = Math.round(totalWeight * 4.5 * 100) / 100;

      setShippingQuote({
        cep: cep || '90010-150',
        cityState: clean.startsWith('9')
          ? 'Rio Grande do Sul (RS)'
          : isSouthOrSoutheast
          ? 'Sul / Sudeste'
          : 'Brasil (Entrega Nacional)',
        carrierName: 'EcoLogística Vivilândia (Carbono Neutro)',
        deliveryDays: isSouthOrSoutheast ? 4 : 7,
        costBRL: Number((baseCost + weightSurcharge).toFixed(2)),
      });
    },
    [items]
  );

  const updateDiscountConfig = useCallback(
    (updates: Partial<CommerceDiscountConfig>) => {
      setDiscountConfig((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const addPhygitalCombo = useCallback((combo: Omit<PhygitalCombo, 'id'>) => {
    setPhygitalCombos((prev) => [
      { ...combo, id: `combo-${Date.now()}` },
      ...prev,
    ]);
  }, []);

  const deletePhygitalCombo = useCallback((comboId: string) => {
    setPhygitalCombos((prev) => prev.filter((c) => c.id !== comboId));
  }, []);

  const updateProductInventoryMeta = useCallback(
    (itemId: string, meta: { weightKg: number; stockQuantity: number }) => {
      setProductInventoryMeta((prev) => ({
        ...prev,
        [itemId]: meta,
      }));
    },
    []
  );

  // Verifica se o usuário já possui assinatura ativa no perfil OU se adicionou um plano no carrinho
  const hasActiveSubscriptionInProfile =
    familySubscription.status === 'ACTIVE' &&
    (familySubscription.billingCycle === 'MONTHLY' ||
      familySubscription.billingCycle === 'ANNUAL');

  const cartSubscriptionItem = useMemo(
    () => items.find((i) => i.itemType === 'SUBSCRIPTION_PLAN') || null,
    [items]
  );

  const hasSubscriptionInCart = Boolean(cartSubscriptionItem);

  const effectiveSubscriberCycle: 'NONE' | 'MONTHLY' | 'ANNUAL' = useMemo(() => {
    if (cartSubscriptionItem?.billingCycle === 'ANNUAL') return 'ANNUAL';
    if (
      hasActiveSubscriptionInProfile &&
      familySubscription.billingCycle === 'ANNUAL'
    ) {
      return 'ANNUAL';
    }
    if (cartSubscriptionItem?.billingCycle === 'MONTHLY') return 'MONTHLY';
    if (
      hasActiveSubscriptionInProfile &&
      familySubscription.billingCycle === 'MONTHLY'
    ) {
      return 'MONTHLY';
    }
    return 'NONE';
  }, [
    cartSubscriptionItem,
    hasActiveSubscriptionInProfile,
    familySubscription.billingCycle,
  ]);

  const activePhysicalDiscountPercent = useMemo(() => {
    if (effectiveSubscriberCycle === 'ANNUAL') {
      return discountConfig.annualSubscriberPhysicalDiscountPercent;
    }
    if (effectiveSubscriberCycle === 'MONTHLY') {
      return discountConfig.monthlySubscriberPhysicalDiscountPercent;
    }
    return 0;
  }, [effectiveSubscriberCycle, discountConfig]);

  const requiresShipping = useMemo(
    () => items.some((i) => i.itemType === 'PHYSICAL_PRODUCT'),
    [items]
  );

  const rawSubtotalBRL = useMemo(
    () =>
      Number(
        items
          .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
          .toFixed(2)
      ),
    [items]
  );

  const physicalSubtotalBRL = useMemo(
    () =>
      items
        .filter((i) => i.itemType === 'PHYSICAL_PRODUCT')
        .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const digitalSubtotalBRL = useMemo(
    () =>
      items
        .filter((i) => i.itemType === 'DIGITAL_ASSET')
        .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const physicalSubscriberDiscountBRL = useMemo(() => {
    if (activePhysicalDiscountPercent <= 0) return 0;
    return Number(
      ((physicalSubtotalBRL * activePhysicalDiscountPercent) / 100).toFixed(2)
    );
  }, [physicalSubtotalBRL, activePhysicalDiscountPercent]);

  const digitalIncludedSavingsBRL = useMemo(() => {
    if (
      effectiveSubscriberCycle !== 'NONE' &&
      discountConfig.freeDigitalForSubscribers
    ) {
      return Number(digitalSubtotalBRL.toFixed(2));
    }
    return 0;
  }, [
    effectiveSubscriberCycle,
    discountConfig.freeDigitalForSubscribers,
    digitalSubtotalBRL,
  ]);

  const totalSubscriberSavingsBRL = useMemo(
    () =>
      Number(
        (physicalSubscriberDiscountBRL + digitalIncludedSavingsBRL).toFixed(2)
      ),
    [physicalSubscriberDiscountBRL, digitalIncludedSavingsBRL]
  );

  // Calcula quanto o usuário economizaria IMEDIATAMENTE nos itens avulsos do carrinho se adicionar o Plano Anual
  const potentialAnnualUpsellSavingsBRL = useMemo(() => {
    const potentialPhysDiscount =
      (physicalSubtotalBRL *
        discountConfig.annualSubscriberPhysicalDiscountPercent) /
      100;
    const potentialDigitalDiscount = discountConfig.freeDigitalForSubscribers
      ? digitalSubtotalBRL
      : 0;
    return Number((potentialPhysDiscount + potentialDigitalDiscount).toFixed(2));
  }, [physicalSubtotalBRL, digitalSubtotalBRL, discountConfig]);

  const shippingCostBRL = useMemo(() => {
    if (!requiresShipping) return 0;
    return shippingQuote?.costBRL ?? 22.9;
  }, [requiresShipping, shippingQuote]);

  const dueTodayTotalBRL = useMemo(() => {
    const discountedSubtotal = Math.max(
      0,
      rawSubtotalBRL - totalSubscriberSavingsBRL
    );
    return Number((discountedSubtotal + shippingCostBRL).toFixed(2));
  }, [rawSubtotalBRL, totalSubscriberSavingsBRL, shippingCostBRL]);

  const recurringSummary = useMemo(() => {
    if (!cartSubscriptionItem || !cartSubscriptionItem.billingCycle) {
      return null;
    }
    return {
      amountBRL: cartSubscriptionItem.unitPrice,
      cycle: cartSubscriptionItem.billingCycle,
      label:
        cartSubscriptionItem.billingCycle === 'ANNUAL'
          ? `R$ ${cartSubscriptionItem.unitPrice
              .toFixed(2)
              .replace('.', ',')}/ano (Renovação Anual com 20% OFF)`
          : `R$ ${cartSubscriptionItem.unitPrice
              .toFixed(2)
              .replace('.', ',')}/mês (Renovação Mensal)`,
    };
  }, [cartSubscriptionItem]);

  const completeHybridCheckout = useCallback((): CheckoutReceipt | null => {
    if (items.length === 0) return null;

    // 1. Se houver assinatura no carrinho, ativa imediatamente no módulo correspondente
    if (cartSubscriptionItem && cartSubscriptionItem.billingCycle) {
      if (cartSubscriptionItem.targetModule === 'SCHOOL') {
        updateSchoolSubscription(cartSubscriptionItem.billingCycle, 'ACTIVE');
      } else {
        updateFamilySubscription(cartSubscriptionItem.billingCycle, 'ACTIVE');
      }
    }

    // 2. Desbloqueia itens avulsos comprados e reduz estoque de produtos físicos
    items.forEach((cartItem) => {
      if (cartItem.catalogItemId) {
        purchaseItem(cartItem.catalogItemId);
      }
      if (cartItem.itemType === 'PHYSICAL_PRODUCT' && cartItem.catalogItemId) {
        const currentMeta = productInventoryMeta[cartItem.catalogItemId];
        if (currentMeta) {
          setProductInventoryMeta((prev) => ({
            ...prev,
            [cartItem.catalogItemId!]: {
              ...currentMeta,
              stockQuantity: Math.max(
                0,
                currentMeta.stockQuantity - cartItem.quantity
              ),
            },
          }));
        }
      }
    });

    const receipt: CheckoutReceipt = {
      orderId: `VIV-${Math.floor(100000 + Math.random() * 900000)}`,
      completedAt: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      itemsCount: items.reduce((acc, i) => acc + i.quantity, 0),
      paidTodayBRL: dueTodayTotalBRL,
      savedBRL: totalSubscriberSavingsBRL,
      recurringLabel: recurringSummary ? recurringSummary.label : null,
      shippingAddress: requiresShipping ? shippingAddress : undefined,
    };

    setLastReceipt(receipt);
    setItems([]);
    return receipt;
  }, [
    items,
    cartSubscriptionItem,
    updateSchoolSubscription,
    updateFamilySubscription,
    purchaseItem,
    productInventoryMeta,
    dueTodayTotalBRL,
    totalSubscriberSavingsBRL,
    recurringSummary,
    requiresShipping,
    shippingAddress,
  ]);

  const clearReceipt = useCallback(() => setLastReceipt(null), []);

  const value = useMemo<HybridCartContextType>(
    () => ({
      items,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      addItemToCart,
      addCatalogItemToCart,
      addSubscriptionPlanToCart,
      addPhygitalComboToCart,
      updateItemQuantity,
      removeItemFromCart,
      clearCart,
      cepInput,
      setCepInput,
      shippingAddress,
      setShippingAddress,
      shippingQuote,
      calculateShippingForCep,
      discountConfig,
      updateDiscountConfig,
      phygitalCombos,
      addPhygitalCombo,
      deletePhygitalCombo,
      productInventoryMeta,
      updateProductInventoryMeta,
      hasActiveSubscriptionInProfile,
      hasSubscriptionInCart,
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
    }),
    [
      items,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      addItemToCart,
      addCatalogItemToCart,
      addSubscriptionPlanToCart,
      addPhygitalComboToCart,
      updateItemQuantity,
      removeItemFromCart,
      clearCart,
      cepInput,
      shippingAddress,
      shippingQuote,
      calculateShippingForCep,
      discountConfig,
      updateDiscountConfig,
      phygitalCombos,
      addPhygitalCombo,
      deletePhygitalCombo,
      productInventoryMeta,
      updateProductInventoryMeta,
      hasActiveSubscriptionInProfile,
      hasSubscriptionInCart,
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
    ]
  );

  return (
    <HybridCartContext.Provider value={value}>
      {children}
    </HybridCartContext.Provider>
  );
}

export function useHybridCart() {
  const context = useContext(HybridCartContext);
  if (!context) {
    throw new Error(
      'useHybridCart deve ser utilizado dentro de um HybridCartProvider'
    );
  }
  return context;
}
