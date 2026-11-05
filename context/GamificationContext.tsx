'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import {
  GuardianLevel,
  GuardianLevelId,
  BadgeDefinition,
  TreeOfLifeState,
  CollectiveGardenState,
  GamificationRewardRule,
  PendingWelcomeReward,
  GamificationActionType,
} from '@/types/gamification';
import { useVivilandia } from '@/context/vivilandia-context';

export const GUARDIAN_LEVELS: GuardianLevel[] = [
  {
    id: 1,
    name: 'Sementinha Curiosa',
    minXp: 0,
    maxXp: 99,
    title: 'Explorador da Terra',
    motto: 'Todo grande carvalho um dia foi uma sementinha sonhadora.',
    icon: 'seed',
    badgeColor: 'from-amber-400 to-amber-600',
    unlockedPerks: [
      'Acesso ao Diário da Semente',
      'Gotinha de Boas-vindas',
      'Desbloqueio do Álbum de Figurinhas',
    ],
  },
  {
    id: 2,
    name: 'Brotinho Amigo',
    minXp: 100,
    maxXp: 249,
    title: 'Amigo do Solo Vivo',
    motto: 'Com água na medida certa e carinho, as raízes ganham força.',
    icon: 'sprout',
    badgeColor: 'from-emerald-400 to-emerald-600',
    unlockedPerks: [
      'Primeiras flores na Árvore da Vida',
      'Missões de rega matinal',
      'Receitas fáceis do Pequeno Chef',
    ],
  },
  {
    id: 3,
    name: 'Jardineiro do Sol',
    minXp: 250,
    maxXp: 499,
    title: 'Protetor dos Polinizadores',
    motto: 'Onde o sol brilha e a flor desabrocha, as abelhinhas dançam.',
    icon: 'sun',
    badgeColor: 'from-yellow-400 to-amber-500',
    unlockedPerks: [
      'Pássaros cantores e borboletas na Árvore da Vida',
      'Mini-jogos de compostagem avançados',
      'Certificado de Jardineiro Oficial',
    ],
  },
  {
    id: 4,
    name: 'Chef da Horta',
    minXp: 500,
    maxXp: 899,
    title: 'Mestre dos Alimentos Vivos',
    motto: 'Colher o que plantou e cozinhar em família é a melhor magia.',
    icon: 'chef',
    badgeColor: 'from-orange-400 to-rose-500',
    unlockedPerks: [
      'Frutas colhíveis na Árvore da Vida',
      'Livros interativos com receitas exclusivas',
      'Composteira mágica acelerada',
    ],
  },
  {
    id: 5,
    name: 'Guardião Mestre da Vivilândia',
    minXp: 900,
    maxXp: 9999,
    title: 'Guardião Maior da Terra',
    motto: 'Protetor dos biomas, herói da comida saudável e amigo do planeta.',
    icon: 'crown',
    badgeColor: 'from-emerald-600 to-teal-700',
    unlockedPerks: [
      'Colmeia viva dourada e todas as frutas na Árvore',
      'Certificado de Honra ao Mérito Ecológico assinado pela Prof.ª Dra. Vivi Pretz',
      'Embaixador Oficial da Horta Escolar',
    ],
  },
];

export const INITIAL_BADGES: BadgeDefinition[] = [
  {
    id: 'badge-semente-curiosa',
    name: 'Semente Curiosa',
    description: 'Plantou e regou a primeira semente no ecossistema da Vivilândia.',
    category: 'PLANTAR',
    iconName: 'seed',
    tier: 'FREE',
    rewardSeeds: 50,
    rewardWaterDrops: 20,
    pedagogicalSkill: 'Compreensão do ciclo de vida das plantas (BNCC EI03ET03)',
  },
  {
    id: 'badge-amigo-minhocas',
    name: 'Amigo das Minhocas',
    description: 'Aprendeu como as minhocas arejam o solo e o deixam fértil.',
    category: 'PLANTAR',
    iconName: 'worm',
    tier: 'FREE',
    rewardSeeds: 30,
    rewardWaterDrops: 15,
    pedagogicalSkill: 'Respeito aos pequenos animais do solo e matéria orgânica',
  },
  {
    id: 'badge-zero-desperdicio',
    name: 'Zero Desperdício',
    description: 'Utilizou cascas e talos em receitas saudáveis ou compostagem.',
    category: 'COZINHAR',
    iconName: 'recycle',
    tier: 'PAID',
    rewardSeeds: 60,
    rewardWaterDrops: 30,
    pedagogicalSkill: 'Consumo consciente e aproveitamento integral dos alimentos',
  },
  {
    id: 'badge-mestre-compostagem',
    name: 'Mestre da Compostagem',
    description: 'Transformou restos de comida em adubo rico para novas plantas.',
    category: 'PLANTAR',
    iconName: 'leaf',
    tier: 'PAID',
    rewardSeeds: 70,
    rewardWaterDrops: 35,
    pedagogicalSkill: 'Ciclo biológico da matéria e sustentabilidade doméstica',
  },
  {
    id: 'badge-pequeno-chef',
    name: 'Pequeno Chef Sustentável',
    description: 'Ajudou a preparar uma receita em família com alimentos frescos.',
    category: 'COZINHAR',
    iconName: 'chef',
    tier: 'FREE',
    rewardSeeds: 45,
    rewardWaterDrops: 25,
    pedagogicalSkill: 'Autonomia infantil, higiene alimentar e redução de seletividade',
  },
  {
    id: 'badge-protetor-agua',
    name: 'Guardião das Gotinhas',
    description: 'Economizou água na rega usando o regador sem desperdício.',
    category: 'ECOLOGIA_GERAL',
    iconName: 'water',
    tier: 'FREE',
    rewardSeeds: 40,
    rewardWaterDrops: 40,
    pedagogicalSkill: 'Uso racional dos recursos hídricos',
  },
  {
    id: 'badge-guardiao-abelhas',
    name: 'Amigo das Abelhas',
    description: 'Descobriu a importância da polinização para que as flores virem frutos.',
    category: 'COLHER',
    iconName: 'bee',
    tier: 'PAID',
    rewardSeeds: 50,
    rewardWaterDrops: 25,
    pedagogicalSkill: 'Biodiversidade e papel vital dos insetos polinizadores',
  },
  {
    id: 'badge-horta-viva',
    name: 'Cultivador do Vasinho Vivo',
    description: 'Cuidou do seu cultivo real em casa com água e luz do sol.',
    category: 'PLANTAR',
    iconName: 'sprout',
    tier: 'FREE',
    rewardSeeds: 55,
    rewardWaterDrops: 30,
    pedagogicalSkill: 'Responsabilidade e conexão phygital com a natureza',
  },
];

export const INITIAL_REWARD_RULES: GamificationRewardRule[] = [
  {
    id: 'rule-read-page',
    actionType: 'READ_PAGE',
    title: 'Leitura de Página Interativa',
    description: 'Ouvir e interagir com uma página de livro da Prof.ª Vivi',
    rewardSeeds: 6,
    rewardWaterDrops: 3,
  },
  {
    id: 'rule-finish-book',
    actionType: 'FINISH_BOOK',
    title: 'Conclusão de Livro Interativo',
    description: 'Chegar a um dos finais da história ecológica',
    rewardSeeds: 35,
    rewardWaterDrops: 18,
  },
  {
    id: 'rule-correct-choice',
    actionType: 'CORRECT_CHOICE',
    title: 'Escolha Sustentável na História',
    description: 'Tomar uma decisão ecológica positiva (ex: adubar com composto)',
    rewardSeeds: 12,
    rewardWaterDrops: 6,
  },
  {
    id: 'rule-mini-game',
    actionType: 'MINI_GAME_COMPLETE',
    title: 'Fase de Mini-Jogo Educativo',
    description: 'Completar um desafio do jogo Plantar, Colher ou Cozinhar',
    rewardSeeds: 25,
    rewardWaterDrops: 12,
  },
  {
    id: 'rule-family-recipe',
    actionType: 'FAMILY_RECIPE_STEP',
    title: 'Etapa de Culinária em Família',
    description: 'Realizar uma missão do Pequeno Chef na cozinha',
    rewardSeeds: 20,
    rewardWaterDrops: 10,
  },
  {
    id: 'rule-real-garden',
    actionType: 'REAL_GARDEN_CHECKIN',
    title: 'Check-in no Meu Vasinho Vivo',
    description: 'Registrar clima e rega diária da planta de verdade em casa',
    rewardSeeds: 15,
    rewardWaterDrops: 15,
  },
  {
    id: 'rule-landing-seed',
    actionType: 'LANDING_PAGE_SEED',
    title: 'Primeira Sementinha na Landing Page',
    description: 'Interação de boas-vindas para novos exploradores',
    rewardSeeds: 50,
    rewardWaterDrops: 20,
  },
];

const STORAGE_GAMIFICATION_KEY = 'vivilandia_child_gamification_v2';
const STORAGE_BADGES_KEY = 'vivilandia_custom_badges_v2';
const STORAGE_RULES_KEY = 'vivilandia_reward_rules_v2';
const STORAGE_PENDING_WELCOME_KEY = 'vivilandia_pending_welcome_reward_v2';
const STORAGE_COLLECTIVE_GARDEN_KEY = 'vivilandia_collective_garden_v2';

interface ChildGamificationData {
  goldenSeeds: number;
  waterDrops: number;
  unlockedBadgeIds: string[];
  totalActionsCompleted: number;
  nurturedTreeCount: number;
}

interface GamificationContextType {
  goldenSeeds: number;
  waterDrops: number;
  totalXp: number;
  currentLevel: GuardianLevel;
  nextLevel: GuardianLevel | null;
  levelProgressPercent: number;
  unlockedBadgeIds: string[];
  badges: BadgeDefinition[];
  treeState: TreeOfLifeState;
  rewardRules: GamificationRewardRule[];
  collectiveGarden: CollectiveGardenState;
  pendingWelcomeReward: PendingWelcomeReward | null;
  levelUpCelebration: GuardianLevel | null;
  newBadgeCelebration: BadgeDefinition | null;

  // Actions
  awardActionReward: (
    action: GamificationActionType,
    customMultiplier?: number
  ) => { seeds: number; drops: number };
  awardPoints: (seeds: number, drops: number, reason?: string) => void;
  nurtureTree: () => boolean;
  unlockBadge: (badgeId: string) => boolean;
  savePendingWelcomeReward: (reward: PendingWelcomeReward) => void;
  claimPendingWelcomeReward: () => boolean;
  dismissCelebration: () => void;
  updateRewardRules: (rules: GamificationRewardRule[]) => void;
  createOrUpdateBadge: (badge: BadgeDefinition) => void;
  deleteBadge: (badgeId: string) => void;
  updateCollectiveGarden: (updates: Partial<CollectiveGardenState>) => void;
}

const GamificationContext = createContext<GamificationContextType | undefined>(
  undefined
);

export function GamificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { family, activeChild } = useVivilandia();

  const [childDataMap, setChildDataMap] = useState<
    Record<string, ChildGamificationData>
  >({});
  const [badges, setBadges] = useState<BadgeDefinition[]>(INITIAL_BADGES);
  const [rewardRules, setRewardRules] =
    useState<GamificationRewardRule[]>(INITIAL_REWARD_RULES);
  const [pendingWelcomeReward, setPendingWelcomeReward] =
    useState<PendingWelcomeReward | null>(null);
  const [collectiveGarden, setCollectiveGarden] =
    useState<CollectiveGardenState>({
      classroomId: 'turma-jardim-1',
      classroomName: 'Turma Jardim 1 — Girassóis da Vivi',
      totalSeedsCollected: 480,
      totalWaterDrops: 290,
      plantedCropsCount: 12,
      harvestsCount: 4,
      collectiveLevel: 3,
      communityGoal: {
        title: 'Composteira Coletiva da Escola',
        targetSeeds: 600,
        currentSeeds: 480,
        rewardDescription: 'Kit de Mudas Reais para Todos os Alunos Levarem para Casa!',
      },
    });

  const [levelUpCelebration, setLevelUpCelebration] =
    useState<GuardianLevel | null>(null);
  const [newBadgeCelebration, setNewBadgeCelebration] =
    useState<BadgeDefinition | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Active child ID helper
  const activeChildId = activeChild?.id || 'child-ana';

  // Current child's data
  const currentChildData = useMemo<ChildGamificationData>(() => {
    const existing = childDataMap[activeChildId];
    if (existing) return existing;
    return {
      goldenSeeds: activeChild?.goldenSeeds ?? 65,
      waterDrops: 35,
      unlockedBadgeIds: ['badge-semente-curiosa'],
      totalActionsCompleted: 4,
      nurturedTreeCount: 3,
    };
  }, [childDataMap, activeChildId, activeChild?.goldenSeeds]);

  const goldenSeeds = currentChildData.goldenSeeds;
  const waterDrops = currentChildData.waterDrops;

  // Total XP formula: 1 Seed = 2 XP, 1 Water Drop = 1 XP
  const totalXp = useMemo(() => {
    return goldenSeeds * 2 + waterDrops;
  }, [goldenSeeds, waterDrops]);

  // Determine current Guardian Level
  const currentLevel = useMemo<GuardianLevel>(() => {
    const found = [...GUARDIAN_LEVELS]
      .reverse()
      .find((lvl) => totalXp >= lvl.minXp);
    return found || GUARDIAN_LEVELS[0];
  }, [totalXp]);

  const nextLevel = useMemo<GuardianLevel | null>(() => {
    return (
      GUARDIAN_LEVELS.find((lvl) => lvl.id === currentLevel.id + 1) || null
    );
  }, [currentLevel.id]);

  const levelProgressPercent = useMemo(() => {
    if (!nextLevel) return 100;
    const range = nextLevel.minXp - currentLevel.minXp;
    const progress = totalXp - currentLevel.minXp;
    return Math.min(100, Math.max(0, Math.round((progress / range) * 100)));
  }, [totalXp, currentLevel.minXp, nextLevel]);

  // Dynamic Tree of Life state calculated from child's progress
  const treeState = useMemo<TreeOfLifeState>(() => {
    const actions = currentChildData.totalActionsCompleted;
    const nurtured = currentChildData.nurturedTreeCount;
    const lvl = currentLevel.id;

    const leavesCount = Math.min(50, Math.max(10, actions * 4 + nurtured * 3));
    const flowersCount =
      lvl >= 2 ? Math.min(20, Math.max(2, (lvl - 1) * 4 + nurtured)) : 0;
    const fruitsCount =
      lvl >= 3 ? Math.min(15, Math.max(1, (lvl - 2) * 4 + Math.floor(nurtured / 2))) : 0;
    const birdsCount = lvl >= 3 ? Math.min(5, lvl - 1) : 0;
    const butterfliesCount = lvl >= 2 ? Math.min(6, lvl * 1 + 1) : 1;
    const beehiveActive = lvl >= 4;
    const soilRichness = Math.min(100, 30 + actions * 5 + waterDrops);

    return {
      leavesCount,
      flowersCount,
      fruitsCount,
      birdsCount,
      beehiveActive,
      butterfliesCount,
      soilRichness,
    };
  }, [currentChildData, currentLevel.id, waterDrops]);

  // Hydration from LocalStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const rawGamification = localStorage.getItem(STORAGE_GAMIFICATION_KEY);
      if (rawGamification) {
        setChildDataMap(JSON.parse(rawGamification));
      }
      const rawBadges = localStorage.getItem(STORAGE_BADGES_KEY);
      if (rawBadges) {
        setBadges(JSON.parse(rawBadges));
      }
      const rawRules = localStorage.getItem(STORAGE_RULES_KEY);
      if (rawRules) {
        setRewardRules(JSON.parse(rawRules));
      }
      const rawPending = localStorage.getItem(STORAGE_PENDING_WELCOME_KEY);
      if (rawPending) {
        setPendingWelcomeReward(JSON.parse(rawPending));
      }
      const rawCollective = localStorage.getItem(STORAGE_COLLECTIVE_GARDEN_KEY);
      if (rawCollective) {
        setCollectiveGarden(JSON.parse(rawCollective));
      }
    } catch {
      // Ignore fallback
    }
    setHydrated(true);
  }, []);

  // Save changes to LocalStorage
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return;
    try {
      localStorage.setItem(
        STORAGE_GAMIFICATION_KEY,
        JSON.stringify(childDataMap)
      );
      localStorage.setItem(STORAGE_BADGES_KEY, JSON.stringify(badges));
      localStorage.setItem(STORAGE_RULES_KEY, JSON.stringify(rewardRules));
      if (pendingWelcomeReward) {
        localStorage.setItem(
          STORAGE_PENDING_WELCOME_KEY,
          JSON.stringify(pendingWelcomeReward)
        );
      } else {
        localStorage.removeItem(STORAGE_PENDING_WELCOME_KEY);
      }
      localStorage.setItem(
        STORAGE_COLLECTIVE_GARDEN_KEY,
        JSON.stringify(collectiveGarden)
      );
    } catch {
      // Ignore
    }
  }, [
    childDataMap,
    badges,
    rewardRules,
    pendingWelcomeReward,
    collectiveGarden,
    hydrated,
  ]);

  // Helper sound synthesis for celebratory chime
  const playChime = useCallback((pitch = 587.33) => {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.5, now + 0.3);
      g.gain.setValueAtTime(0.15, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    } catch {
      // Ignore
    }
  }, []);

  // Update a child's gamification state
  const mutateChildData = useCallback(
    (updater: (prev: ChildGamificationData) => ChildGamificationData) => {
      setChildDataMap((prev) => {
        const current = prev[activeChildId] || {
          goldenSeeds: activeChild?.goldenSeeds ?? 65,
          waterDrops: 35,
          unlockedBadgeIds: ['badge-semente-curiosa'],
          totalActionsCompleted: 4,
          nurturedTreeCount: 3,
        };
        const next = updater(current);

        // Check if level-up occurred
        const prevXp = current.goldenSeeds * 2 + current.waterDrops;
        const nextXp = next.goldenSeeds * 2 + next.waterDrops;
        const oldLvl =
          [...GUARDIAN_LEVELS].reverse().find((l) => prevXp >= l.minXp) ||
          GUARDIAN_LEVELS[0];
        const newLvl =
          [...GUARDIAN_LEVELS].reverse().find((l) => nextXp >= l.minXp) ||
          GUARDIAN_LEVELS[0];

        if (newLvl.id > oldLvl.id) {
          setLevelUpCelebration(newLvl);
          playChime(783.99);
        }

        return {
          ...prev,
          [activeChildId]: next,
        };
      });
    },
    [activeChildId, activeChild?.goldenSeeds, playChime]
  );

  const awardPoints = useCallback(
    (seeds: number, drops: number, _reason?: string) => {
      mutateChildData((prev) => ({
        ...prev,
        goldenSeeds: prev.goldenSeeds + seeds,
        waterDrops: prev.waterDrops + drops,
        totalActionsCompleted: prev.totalActionsCompleted + 1,
      }));

      // Also update school collective garden if active
      setCollectiveGarden((prev) => ({
        ...prev,
        totalSeedsCollected: prev.totalSeedsCollected + seeds,
        totalWaterDrops: prev.totalWaterDrops + drops,
        communityGoal: {
          ...prev.communityGoal,
          currentSeeds: Math.min(
            prev.communityGoal.targetSeeds,
            prev.communityGoal.currentSeeds + seeds
          ),
        },
      }));

      playChime(659.25);
    },
    [mutateChildData, playChime]
  );

  const awardActionReward = useCallback(
    (action: GamificationActionType, customMultiplier = 1) => {
      const rule = rewardRules.find((r) => r.actionType === action);
      const baseSeeds = rule ? rule.rewardSeeds : 10;
      const baseDrops = rule ? rule.rewardWaterDrops : 5;
      const s = Math.round(baseSeeds * customMultiplier);
      const d = Math.round(baseDrops * customMultiplier);
      awardPoints(s, d);
      return { seeds: s, drops: d };
    },
    [rewardRules, awardPoints]
  );

  const nurtureTree = useCallback((): boolean => {
    if (waterDrops < 5) return false;
    mutateChildData((prev) => ({
      ...prev,
      waterDrops: Math.max(0, prev.waterDrops - 5),
      goldenSeeds: prev.goldenSeeds + 8,
      nurturedTreeCount: prev.nurturedTreeCount + 1,
    }));
    playChime(880.0);
    return true;
  }, [waterDrops, mutateChildData, playChime]);

  const unlockBadge = useCallback(
    (badgeId: string): boolean => {
      if (currentChildData.unlockedBadgeIds.includes(badgeId)) return false;
      const badge = badges.find((b) => b.id === badgeId);
      if (!badge) return false;

      mutateChildData((prev) => ({
        ...prev,
        unlockedBadgeIds: [...prev.unlockedBadgeIds, badgeId],
        goldenSeeds: prev.goldenSeeds + badge.rewardSeeds,
        waterDrops: prev.waterDrops + badge.rewardWaterDrops,
      }));

      setNewBadgeCelebration(badge);
      playChime(1046.5);
      return true;
    },
    [currentChildData.unlockedBadgeIds, badges, mutateChildData, playChime]
  );

  const savePendingWelcomeReward = useCallback(
    (reward: PendingWelcomeReward) => {
      setPendingWelcomeReward(reward);
    },
    []
  );

  const claimPendingWelcomeReward = useCallback((): boolean => {
    if (!pendingWelcomeReward || pendingWelcomeReward.claimed) return false;
    awardPoints(
      pendingWelcomeReward.seeds,
      pendingWelcomeReward.waterDrops,
      'Boas-vindas da Sementinha Curiosa'
    );
    if (pendingWelcomeReward.badgeId) {
      unlockBadge(pendingWelcomeReward.badgeId);
    }
    setPendingWelcomeReward((prev) =>
      prev ? { ...prev, claimed: true } : null
    );
    return true;
  }, [pendingWelcomeReward, awardPoints, unlockBadge]);

  const dismissCelebration = useCallback(() => {
    setLevelUpCelebration(null);
    setNewBadgeCelebration(null);
  }, []);

  const updateRewardRules = useCallback((rules: GamificationRewardRule[]) => {
    setRewardRules(rules);
  }, []);

  const createOrUpdateBadge = useCallback((badge: BadgeDefinition) => {
    setBadges((prev) => {
      const idx = prev.findIndex((b) => b.id === badge.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = badge;
        return copy;
      }
      return [...prev, badge];
    });
  }, []);

  const deleteBadge = useCallback((badgeId: string) => {
    setBadges((prev) => prev.filter((b) => b.id !== badgeId));
  }, []);

  const updateCollectiveGarden = useCallback(
    (updates: Partial<CollectiveGardenState>) => {
      setCollectiveGarden((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  return (
    <GamificationContext.Provider
      value={{
        goldenSeeds,
        waterDrops,
        totalXp,
        currentLevel,
        nextLevel,
        levelProgressPercent,
        unlockedBadgeIds: currentChildData.unlockedBadgeIds,
        badges,
        treeState,
        rewardRules,
        collectiveGarden,
        pendingWelcomeReward,
        levelUpCelebration,
        newBadgeCelebration,
        awardActionReward,
        awardPoints,
        nurtureTree,
        unlockBadge,
        savePendingWelcomeReward,
        claimPendingWelcomeReward,
        dismissCelebration,
        updateRewardRules,
        createOrUpdateBadge,
        deleteBadge,
        updateCollectiveGarden,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error(
      'useGamification must be used within a GamificationProvider'
    );
  }
  return context;
}
