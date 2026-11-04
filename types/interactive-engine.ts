import { AccessType, PedagogicalPillar } from './vivilandia';

export type SoundEffectType =
  | 'success'
  | 'water'
  | 'magic'
  | 'sprout'
  | 'error'
  | 'fanfare';

export type SceneIllustrationTheme =
  | 'garden_morning'
  | 'underground_soil'
  | 'dry_patch'
  | 'rain_sprout'
  | 'sunny_harvest'
  | 'vivi_kitchen';

export type HotspotIconName =
  | 'worm'
  | 'cloud_rain'
  | 'sun'
  | 'seed'
  | 'bee'
  | 'watering_can'
  | 'carrot'
  | 'tomato'
  | 'compost'
  | 'chef_hat';

export interface InteractiveHotspot {
  id: string;
  label: string;
  iconName: HotspotIconName;
  /** Coordenadas percentuais no palco ilustrado (0 a 100) */
  position: {
    x: number;
    y: number;
  };
  spokenFact: string;
  soundEffect: SoundEffectType;
  rewardSeeds: number;
  unlockStickerId?: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  subtitle: string;
  iconName: HotspotIconName;
  spokenPrompt: string;
  targetPageId: string;
  isCorrectEcologicalChoice: boolean;
  feedbackMessage: string;
  rewardSeeds: number;
  unlockStickerId?: string;
}

export interface BookPageNode {
  id: string;
  pageNumber: number;
  title: string;
  illustrationTheme: SceneIllustrationTheme;
  narrationText: string;
  scientificCuriosity: string;
  audioUrl?: string;
  hotspots?: InteractiveHotspot[];
  choices?: ChoiceOption[];
  embeddedMiniGameId?: string;
  nextPageId?: string;
  isEndingNode?: boolean;
  endingTitle?: string;
  unlockStickerId?: string;
}

export interface InteractiveBook {
  id: string;
  title: string;
  subtitle: string;
  ageRange: string;
  environmentalTheme: string;
  environmentalThemeKey?: 'AGUA' | 'SOLO' | 'POLINIZADORES' | 'ALIMENTACAO' | 'COMPOSTAGEM';
  bnccCodes?: string[];
  bnccFields?: ('EO' | 'CG' | 'TS' | 'EF' | 'ET')[];
  unlockedFamilyRecipeId?: string;
  pillar: PedagogicalPillar;
  accessType: AccessType; // 'FREE' | 'PAID'
  coverPalette: 'amber' | 'emerald' | 'terracotta' | 'sky';
  author: string;
  initialNodeId: string;
  nodes: BookPageNode[];
}

export interface MiniGameConfig {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ageRange: string;
  pillar: PedagogicalPillar;
  accessType: AccessType;
  bnccCodes?: string[];
  bnccFields?: ('EO' | 'CG' | 'TS' | 'EF' | 'ET')[];
  environmentalThemeKey?: 'AGUA' | 'SOLO' | 'POLINIZADORES' | 'ALIMENTACAO' | 'COMPOSTAGEM';
  unlockedFamilyRecipeId?: string;
  rewardSeedsTotal: number;
  phases: {
    phaseNumber: 1 | 2 | 3;
    title: string;
    instructionSpoken: string;
  }[];
}

/**
 * Tipagens da Camada de Persistência Local (IndexedDB + LocalStorage Tipado)
 * e Álbum de Figurinhas / Sementes Conquistadas
 */
export type StickerRarity = 'COMUM' | 'RARA' | 'LENDARIA_DOURADA';

export type StickerCategory =
  | 'SEMENTE_MAGICA'
  | 'GUARDIAO_DO_SOLO'
  | 'COLHEITA_VIVA'
  | 'CHEF_COLORIDO';

export type HerbariumCategory =
  | 'SEMENTES_HORTALICAS'
  | 'INSETOS_AMIGOS'
  | 'ARVORES_FLORES'
  | 'PRATOS_COLORIDOS';

export interface AlbumStickerDefinition {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  scientificSecret: string;
  /** Frase curta e entusiasta narrada em voz pela Prof.ª Dra. Vivi ao tocar na figurinha */
  spokenCuriosity?: string;
  category: StickerCategory;
  /** Categoria do Herbário Mágico: Sementes & Hortaliças, Insetos Amigos da Horta, Árvores & Flores, Pratos Coloridos */
  herbariumCategory?: HerbariumCategory;
  rarity: StickerRarity;
  iconName: HotspotIconName;
  unlockConditionLabel: string;
  /** Indica qual livro ou mini-jogo desbloqueia esta figurinha */
  unlockSourceType?: 'BOOK' | 'GAME';
  unlockSourceTitle?: string;
  bonusSeeds: number;
}

export interface EarnedStickerRecord {
  stickerId: string;
  unlockedAt: string;
  sourceLabel: string;
}

export interface BookReadingProgress {
  bookId: string;
  currentNodeId: string;
  currentPageNumber: number;
  visitedNodeIds: string[];
  visitedHotspotIds: string[];
  discoveredChoiceIds: string[];
  discoveredEndingIds: string[];
  miniGameCompleted: boolean;
  completedCount: number;
  lastUpdatedAt: string;
}

export interface MiniGameProgressRecord {
  gameId: string;
  phasesCompleted: (1 | 2 | 3)[];
  timesCompleted: number;
  totalSeedsEarned: number;
  lastPlayedAt: string;
}

export interface ChildLocalPersistenceState {
  childId: string;
  bookProgress: Record<string, BookReadingProgress>;
  earnedStickers: Record<string, EarnedStickerRecord>;
  miniGames: Record<string, MiniGameProgressRecord>;
  totalGoldenSeedsEarnedLocally: number;
  updatedAt: string;
}
