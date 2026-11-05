export type GuardianLevelId = 1 | 2 | 3 | 4 | 5;

export interface GuardianLevel {
  id: GuardianLevelId;
  name: string;
  minXp: number;
  maxXp: number;
  title: string;
  motto: string;
  icon: string;
  badgeColor: string;
  unlockedPerks: string[];
}

export type BadgeCategory = 'PLANTAR' | 'COLHER' | 'COZINHAR' | 'ECOLOGIA_GERAL';

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  category: BadgeCategory;
  iconName:
    | 'seed'
    | 'sprout'
    | 'worm'
    | 'leaf'
    | 'sun'
    | 'water'
    | 'bee'
    | 'chef'
    | 'apple'
    | 'sparkles'
    | 'flower'
    | 'recycle';
  tier: 'FREE' | 'PAID';
  rewardSeeds: number;
  rewardWaterDrops: number;
  unlockedAt?: string;
  pedagogicalSkill?: string;
}

export interface TreeOfLifeState {
  leavesCount: number; // 0 - 50
  flowersCount: number; // 0 - 20
  fruitsCount: number; // 0 - 15
  birdsCount: number; // 0 - 5
  beehiveActive: boolean;
  butterfliesCount: number; // 0 - 6
  soilRichness: number; // 0 - 100
  lastNurturedAt?: string;
}

export interface CollectiveGardenState {
  classroomId: string;
  classroomName: string;
  totalSeedsCollected: number;
  totalWaterDrops: number;
  plantedCropsCount: number;
  harvestsCount: number;
  collectiveLevel: number;
  communityGoal: {
    title: string;
    targetSeeds: number;
    currentSeeds: number;
    rewardDescription: string;
  };
}

export type GamificationActionType =
  | 'READ_PAGE'
  | 'FINISH_BOOK'
  | 'CORRECT_CHOICE'
  | 'MINI_GAME_COMPLETE'
  | 'FAMILY_RECIPE_STEP'
  | 'REAL_GARDEN_CHECKIN'
  | 'LANDING_PAGE_SEED';

export interface GamificationRewardRule {
  id: string;
  actionType: GamificationActionType;
  title: string;
  description: string;
  rewardSeeds: number;
  rewardWaterDrops: number;
}

export interface PendingWelcomeReward {
  plantedAt: string;
  claimed: boolean;
  seeds: number;
  waterDrops: number;
  badgeId: string;
  plantName: string;
  curiosityFact: string;
}

export interface CertificateData {
  childName: string;
  levelNumber: GuardianLevelId;
  levelTitle: string;
  issuedAt: string;
  schoolOrFamilyName?: string;
  badgeEarned?: string;
  certificateCode: string;
  pedagogicalPillar: string;
  curriculumReference: string;
}
