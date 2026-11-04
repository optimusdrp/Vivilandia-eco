export type AccessType = 'FREE' | 'PAID';
export type AccessTier = 'gratuito' | 'premium';

export type ContentFormat =
  | 'DIGITAL'
  | 'PHYSICAL'
  | 'INTERACTIVE_GAME'
  | 'INTERACTIVE_BOOK';

export type TargetAudience = 'CHILD' | 'PARENTS' | 'SCHOOL';

export type PublicationStatus = 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';

export type PedagogicalPillar = 'Plantar' | 'Colher' | 'Cozinhar';

export type ContentCategory =
  | 'livro_interativo'
  | 'jogo_educativo'
  | 'material_fisico'
  | 'material_digital'
  | 'trilha_escola';

export interface BookPage {
  pageNumber: number;
  title: string;
  storyText: string;
  scientificFact: string;
  interactionQuestion: string;
  interactionOptions: string[];
  correctOptionIndex: number;
  visualTheme: 'soil' | 'sprout' | 'sun' | 'harvest' | 'kitchen';
}

export interface GameChallenge {
  id: string;
  prompt: string;
  hint: string;
  items: {
    id: string;
    label: string;
    category: 'compostavel' | 'nao_compostavel' | 'raiz' | 'folha' | 'fruto';
    explanation: string;
  }[];
  targetCategory: 'compostavel' | 'raiz' | 'folha' | 'fruto';
}

export type BnccFieldCode = 'EO' | 'CG' | 'TS' | 'EF' | 'ET';

export type BnccAgeStage = 'CRECHE' | 'PRE_ESCOLA';

export type BnccEnvironmentalTheme =
  | 'AGUA'
  | 'SOLO'
  | 'POLINIZADORES'
  | 'ALIMENTACAO'
  | 'COMPOSTAGEM';

export interface BnccObjectiveDescriptor {
  code: string;
  fieldCode: BnccFieldCode;
  fieldLabel: string;
  ageStage: BnccAgeStage;
  ageGroupLabel: string;
  description: string;
}

export interface EducationalItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  accessType: AccessType;
  format: ContentFormat;
  targetAudience: TargetAudience;
  price: number;
  ageRange: string;
  publicationStatus: PublicationStatus;
  pillar: PedagogicalPillar;
  scientificTopic: string;
  author: string;
  publishedAt: string;
  durationOrSpecs: string;
  stockQuantity?: number;
  bnccCodes?: string[];
  bnccFields?: BnccFieldCode[];
  environmentalThemeKey?: BnccEnvironmentalTheme;
  unlockedFamilyRecipeId?: string;
  learningObjectives: string[];
  visualPalette: 'emerald' | 'amber' | 'terracotta' | 'sky' | 'soil';
  featured: boolean;
  bookPages?: BookPage[];
  gameChallenges?: GameChallenge[];
  category: ContentCategory;
  accessTier: AccessTier;
  priceBRL?: number;
  durationOrPages: string;
}

export type CatalogItem = EducationalItem;

/**
 * Plano de Aula estruturado da Prof.ª Dra. Vivi Pretz para o Módulo Escola (B2B)
 */
export interface LessonPlan {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  pillar: PedagogicalPillar;
  ageGroup: 'Berçário (2 a 3 anos)' | 'Maternal (3 a 4 anos)' | 'Pré-Escola (4 a 6 anos)';
  durationMinutes: number;
  accessType: AccessType;
  bnccCodes: string[];
  bnccField: string;
  scientificFoundation: string;
  materialsNeeded: string[];
  steps: {
    phaseTitle: string;
    duration: string;
    description: string;
  }[];
  familyBridgeActivity: string;
  relatedCatalogItemId?: string;
}

export interface ChildProfile {
  id: string;
  parentId: string;
  name: string;
  age: number;
  avatarTheme: 'girassol' | 'abelhinha' | 'regador' | 'cenoura';
  goldenSeeds: number;
  completedItemIds: string[];
  unlockedItemIds: string[];
  dailyLimitMinutes: number;
  minutesUsedToday: number;
  audioNarrationEnabled: boolean;
  badges: string[];
  pillarsProgress: {
    Plantar: number;
    Colher: number;
    Cozinhar: number;
  };
}

export interface ParentUser {
  id: string;
  role: 'PARENT';
  name: string;
  email: string;
  phone?: string;
  subscriptionStatus: 'FREE_TIER' | 'PREMIUM_ACTIVE' | 'CANCELED';
  subscriptionPlanName: string;
  purchasedItemIds: string[];
  activeChildId: string;
  children: ChildProfile[];
  createdAt: string;
}

export interface RubricCriterion {
  id: string;
  competency: string;
  bnccCode: string;
  level: 1 | 2 | 3 | 4;
  notes: string;
}

export interface SchoolClassroom {
  id: string;
  name: string;
  ageGroup: string;
  teacherName: string;
  studentsCount: number;
  activeTrailId: string;
  completedActivities: number;
  totalActivities: number;
  gardenStatus: string;
  appliedLessonPlanIds?: string[];
  rubrics: RubricCriterion[];
}

export interface SchoolTenant {
  id: string;
  role: 'SCHOOL_ADMIN' | 'EDUCATOR';
  institutionName: string;
  cnpj: string;
  cityState: string;
  coordinatorName: string;
  coordinatorEmail: string;
  licensePlan: 'TRIAL' | 'PARTNER_STANDARD' | 'PARTNER_FULL_ECOSYSTEM';
  licensedStudentQuota: number;
  activeStudentsCount: number;
  licensedItemIds: string[];
  classrooms: SchoolClassroom[];
  joinedAt: string;
}

export interface AdminUser {
  id: string;
  role: 'SUPER_ADMIN' | 'CONTENT_CURATOR';
  name: string;
  credentials: string;
  email: string;
  permissions: {
    canManageCatalog: boolean;
    canToggleAccessType: boolean;
    canManageSchools: boolean;
    canViewFinancials: boolean;
  };
}

export interface VirtualCrop {
  id: string;
  name: string;
  scientificName: string;
  stage: 0 | 1 | 2 | 3;
  moisture: number;
  sunlightHours: number;
  compostGrams: number;
  optimalMoisture: [number, number];
  optimalSunlight: [number, number];
  nutritionHighlight: string;
  recipeName: string;
  harvestedCount: number;
}

export type BillingCycle = 'FREE' | 'MONTHLY' | 'ANNUAL';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  targetModule: 'FAMILY' | 'SCHOOL';
  monthlyPrice: number;
  /** Preço total cobrado no ciclo anual */
  annualPrice: number;
  /** Valor mensal equivalente no ciclo anual (ex: annualPrice / 12) */
  annualMonthlyEquivalent: number;
  discountLabel: string;
  features: string[];
  maxProfilesOrStudents: number;
  highlighted?: boolean;
  isActive: boolean;
}

export interface UserSubscription {
  planId: string;
  billingCycle: BillingCycle;
  status: 'ACTIVE' | 'CANCELED' | 'EXPIRED';
  renewsAt: string;
}

/**
 * Regra Centralizada de Desbloqueio (Entitlement) da Plataforma Vivilândia:
 * - Se o item for FREE, qualquer usuário tem acesso liberado.
 * - Se o item for PAID, verifica se há assinatura ativa (status === 'ACTIVE')
 *   em plano pago (MONTHLY ou ANNUAL) ou se o item foi adquirido avulso.
 */
export function canAccessContent(
  userSubscription: UserSubscription | null | undefined,
  itemAccessType: AccessType,
  purchasedItemIds: string[] = [],
  itemId?: string
): boolean {
  if (itemAccessType === 'FREE') {
    return true;
  }
  if (itemId && purchasedItemIds.includes(itemId)) {
    return true;
  }
  if (!userSubscription) {
    return false;
  }
  return (
    userSubscription.status === 'ACTIVE' &&
    (userSubscription.billingCycle === 'MONTHLY' ||
      userSubscription.billingCycle === 'ANNUAL')
  );
}

export interface FamilyAccount {
  parentName: string;
  email: string;
  subscriptionTier: AccessTier;
  subscription?: UserSubscription;
  purchasedItemIds: string[];
  activeChildId: string;
  children: ChildProfile[];
}

export type MusicAccessTier = 'FREE' | 'MONTHLY' | 'ANNUAL';

export type MusicTrackCategory = 'CANCAO_EDUCATIVA' | 'PAISAGEM_SONORA';

export type LyricIconType =
  | 'seed'
  | 'water'
  | 'sun'
  | 'sprout'
  | 'hands'
  | 'chef'
  | 'bee'
  | 'worm'
  | 'rain'
  | 'bird'
  | 'wind'
  | 'heart';

export interface MusicLyricLine {
  id: string;
  icon: LyricIconType;
  text: string;
  actionHint: string;
}

export interface VivilandiaMusicTrack {
  id: string;
  title: string;
  subtitle: string;
  artist: string;
  category: MusicTrackCategory;
  pillar: PedagogicalPillar;
  durationLabel: string;
  bpm: number;
  accessTier: MusicAccessTier;
  melodyNotes: number[];
  soundscapePreset?: 'rain_garden' | 'morning_birds' | 'wind_leaves';
  educationalObjective: string;
  bnccCode?: string;
  lyrics: MusicLyricLine[];
}

export function canAccessMusicTrack(
  userSubscription: UserSubscription | null | undefined,
  trackAccessTier: MusicAccessTier
): boolean {
  if (trackAccessTier === 'FREE') return true;
  if (!userSubscription || userSubscription.status !== 'ACTIVE') return false;
  if (trackAccessTier === 'MONTHLY') {
    return (
      userSubscription.billingCycle === 'MONTHLY' ||
      userSubscription.billingCycle === 'ANNUAL'
    );
  }
  if (trackAccessTier === 'ANNUAL') {
    return userSubscription.billingCycle === 'ANNUAL';
  }
  return false;
}


