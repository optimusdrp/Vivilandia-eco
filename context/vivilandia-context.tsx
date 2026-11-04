'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AccessTier,
  AdminUser,
  BillingCycle,
  ChildProfile,
  ContentCategory,
  ContentFormat,
  EducationalItem,
  FamilyAccount,
  LessonPlan,
  MusicAccessTier,
  ParentUser,
  PublicationStatus,
  SchoolClassroom,
  SchoolTenant,
  SubscriptionPlan,
  TargetAudience,
  UserSubscription,
  VirtualCrop,
  VivilandiaMusicTrack,
} from '@/types/vivilandia';
import {
  INITIAL_CLASSROOMS,
  INITIAL_CROPS,
  INITIAL_EDUCATIONAL_ITEMS,
  INITIAL_FAMILY_ACCOUNT,
  INITIAL_FAMILY_SUBSCRIPTION,
  INITIAL_LESSON_PLANS,
  INITIAL_MUSIC_TRACKS,
  INITIAL_SCHOOL_SUBSCRIPTION,
  INITIAL_SUBSCRIPTION_PLANS,
  MOCK_ADMIN_USER,
  MOCK_PARENT_USER,
  MOCK_SCHOOL_TENANT,
} from '@/lib/mock-data';
import { InteractiveBook } from '@/types/interactive-engine';
import {
  INITIAL_INTERACTIVE_BOOKS,
  loadInteractiveBooksFromStorage,
  saveInteractiveBooksToStorage,
} from '@/lib/interactive-books-store';

export interface UpsertItemInput {
  title: string;
  subtitle: string;
  description: string;
  category: ContentCategory;
  format?: ContentFormat;
  targetAudience?: TargetAudience;
  pillar: EducationalItem['pillar'];
  ageRange: string;
  accessTier: AccessTier;
  priceBRL?: number;
  stockQuantity?: number;
  publicationStatus?: PublicationStatus;
  bnccCodes?: string[];
  featured: boolean;
  author: string;
  scientificTopic: string;
  durationOrPages: string;
  visualPalette: EducationalItem['visualPalette'];
  bookPages?: EducationalItem['bookPages'];
  gameChallenges?: EducationalItem['gameChallenges'];
}

export interface RegisterParentInput {
  parentName: string;
  email: string;
  subscriptionTier: AccessTier;
  firstChildName?: string;
  firstChildAge?: number;
  firstChildAvatar?: ChildProfile['avatarTheme'];
}

export interface RegisterSchoolInput {
  institutionName: string;
  cnpj: string;
  cityState: string;
  coordinatorName: string;
  coordinatorEmail: string;
  licensePlan: SchoolTenant['licensePlan'];
  firstClassroomName?: string;
  firstClassroomTeacher?: string;
  firstClassroomAgeGroup?: string;
}

interface VivilandiaContextType {
  catalog: EducationalItem[];
  interactiveBooks: InteractiveBook[];
  musicTracks: VivilandiaMusicTrack[];
  subscriptionPlans: SubscriptionPlan[];
  familySubscription: UserSubscription;
  schoolSubscription: UserSubscription;
  lessonPlans: LessonPlan[];
  family: FamilyAccount;
  parentUser: ParentUser;
  schoolTenant: SchoolTenant;
  adminUser: AdminUser;
  crops: VirtualCrop[];
  classrooms: SchoolClassroom[];
  activeChild: ChildProfile;
  // Backoffice actions
  toggleItemAccessTier: (itemId: string) => void;
  addCatalogItem: (item: UpsertItemInput) => void;
  updateCatalogItem: (itemId: string, updates: UpsertItemInput) => void;
  deleteCatalogItem: (itemId: string) => void;
  upsertInteractiveBook: (book: InteractiveBook) => void;
  deleteInteractiveBook: (bookId: string) => void;
  toggleInteractiveBookAccess: (bookId: string) => void;
  addMusicTrack: (track: Omit<VivilandiaMusicTrack, 'id'>) => void;
  updateMusicTrackAccessTier: (
    trackId: string,
    accessTier: MusicAccessTier
  ) => void;
  deleteMusicTrack: (trackId: string) => void;
  updateSubscriptionPlan: (
    planId: string,
    updates: Partial<SubscriptionPlan>
  ) => void;
  // Family & Parent actions
  registerOrLoginParent: (data: RegisterParentInput) => void;
  setSubscriptionTier: (tier: AccessTier) => void;
  updateFamilySubscription: (
    billingCycle: BillingCycle,
    status?: UserSubscription['status']
  ) => void;
  updateSchoolSubscription: (
    billingCycle: BillingCycle,
    status?: UserSubscription['status']
  ) => void;
  selectActiveChild: (childId: string) => void;
  addChildProfile: (
    name: string,
    age: number,
    avatarTheme: ChildProfile['avatarTheme']
  ) => void;
  updateChildSettings: (
    childId: string,
    updates: Partial<
      Pick<
        ChildProfile,
        | 'name'
        | 'age'
        | 'avatarTheme'
        | 'dailyLimitMinutes'
        | 'audioNarrationEnabled'
      >
    >
  ) => void;
  purchaseItem: (itemId: string) => void;
  // Child Vivilândia actions
  rewardGoldenSeeds: (
    amount: number,
    pillar?: 'Plantar' | 'Colher' | 'Cozinhar',
    itemId?: string
  ) => void;
  updateCropParameters: (
    cropId: string,
    updates: Partial<
      Pick<VirtualCrop, 'moisture' | 'sunlightHours' | 'compostGrams'>
    >
  ) => void;
  advanceCropStage: (cropId: string) => void;
  harvestAndCookCrop: (cropId: string) => void;
  // School B2B actions
  registerOrLoginSchool: (data: RegisterSchoolInput) => void;
  setSchoolLicensePlan: (plan: SchoolTenant['licensePlan']) => void;
  addClassroom: (
    name: string,
    ageGroup: string,
    teacherName: string,
    studentsCount: number,
    gardenStatus?: string
  ) => void;
  updateRubricLevel: (
    classroomId: string,
    rubricId: string,
    level: 1 | 2 | 3 | 4
  ) => void;
  applyLessonPlanToClassroom: (
    classroomId: string,
    lessonPlanId: string
  ) => void;
}

const VivilandiaContext = createContext<VivilandiaContextType | undefined>(
  undefined
);

export function mapCategoryToFormat(category: ContentCategory): ContentFormat {
  switch (category) {
    case 'livro_interativo':
      return 'INTERACTIVE_BOOK';
    case 'jogo_educativo':
      return 'INTERACTIVE_GAME';
    case 'material_fisico':
      return 'PHYSICAL';
    case 'material_digital':
    case 'trilha_escola':
      return 'DIGITAL';
  }
}

export function mapFormatToCategory(
  format: ContentFormat,
  targetAudience: TargetAudience
): ContentCategory {
  switch (format) {
    case 'INTERACTIVE_BOOK':
      return 'livro_interativo';
    case 'INTERACTIVE_GAME':
      return 'jogo_educativo';
    case 'PHYSICAL':
      return 'material_fisico';
    case 'DIGITAL':
      return targetAudience === 'SCHOOL' ? 'trilha_escola' : 'material_digital';
  }
}

export function mapCategoryToAudience(
  category: ContentCategory
): TargetAudience {
  switch (category) {
    case 'livro_interativo':
    case 'jogo_educativo':
      return 'CHILD';
    case 'material_fisico':
    case 'material_digital':
      return 'PARENTS';
    case 'trilha_escola':
      return 'SCHOOL';
  }
}

export function VivilandiaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [catalog, setCatalog] = useState<EducationalItem[]>(
    INITIAL_EDUCATIONAL_ITEMS
  );
  const [interactiveBooks, setInteractiveBooks] = useState<InteractiveBook[]>(
    INITIAL_INTERACTIVE_BOOKS
  );
  const [musicTracks, setMusicTracks] = useState<VivilandiaMusicTrack[]>(
    INITIAL_MUSIC_TRACKS
  );
  const [subscriptionPlans, setSubscriptionPlans] = useState<
    SubscriptionPlan[]
  >(INITIAL_SUBSCRIPTION_PLANS);
  const [schoolSubscription, setSchoolSubscription] =
    useState<UserSubscription>(INITIAL_SCHOOL_SUBSCRIPTION);
  const [lessonPlans] = useState<LessonPlan[]>(INITIAL_LESSON_PLANS);
  const [family, setFamily] = useState<FamilyAccount>(INITIAL_FAMILY_ACCOUNT);
  const [crops, setCrops] = useState<VirtualCrop[]>(INITIAL_CROPS);
  const [classrooms, setClassrooms] =
    useState<SchoolClassroom[]>(INITIAL_CLASSROOMS);
  const [schoolMeta, setSchoolMeta] = useState<
    Omit<SchoolTenant, 'classrooms' | 'activeStudentsCount'>
  >({
    id: MOCK_SCHOOL_TENANT.id,
    role: MOCK_SCHOOL_TENANT.role,
    institutionName: MOCK_SCHOOL_TENANT.institutionName,
    cnpj: MOCK_SCHOOL_TENANT.cnpj,
    cityState: MOCK_SCHOOL_TENANT.cityState,
    coordinatorName: MOCK_SCHOOL_TENANT.coordinatorName,
    coordinatorEmail: MOCK_SCHOOL_TENANT.coordinatorEmail,
    licensePlan: MOCK_SCHOOL_TENANT.licensePlan,
    licensedStudentQuota: MOCK_SCHOOL_TENANT.licensedStudentQuota,
    licensedItemIds: MOCK_SCHOOL_TENANT.licensedItemIds,
    joinedAt: MOCK_SCHOOL_TENANT.joinedAt,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCatalog = localStorage.getItem('vivilandia_catalog_v2');
      const savedFamily = localStorage.getItem('vivilandia_family_v2');
      const savedCrops = localStorage.getItem('vivilandia_crops_v2');
      const savedClassrooms = localStorage.getItem('vivilandia_classrooms_v2');
      const savedSchoolMeta = localStorage.getItem('vivilandia_school_meta_v2');
      const savedPlans = localStorage.getItem('vivilandia_plans_v1');
      const savedSchoolSub = localStorage.getItem('vivilandia_school_sub_v1');
      const savedMusicTracks = localStorage.getItem('vivilandia_music_tracks_v1');
      const loadedBooks = loadInteractiveBooksFromStorage();

      if (savedCatalog) setCatalog(JSON.parse(savedCatalog));
      if (savedFamily) setFamily(JSON.parse(savedFamily));
      if (savedCrops) setCrops(JSON.parse(savedCrops));
      if (savedClassrooms) setClassrooms(JSON.parse(savedClassrooms));
      if (savedSchoolMeta) setSchoolMeta(JSON.parse(savedSchoolMeta));
      if (savedPlans) setSubscriptionPlans(JSON.parse(savedPlans));
      if (savedSchoolSub) setSchoolSubscription(JSON.parse(savedSchoolSub));
      if (savedMusicTracks) setMusicTracks(JSON.parse(savedMusicTracks));
      if (loadedBooks) setInteractiveBooks(loadedBooks);
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('vivilandia_catalog_v2', JSON.stringify(catalog));
      localStorage.setItem('vivilandia_family_v2', JSON.stringify(family));
      localStorage.setItem('vivilandia_crops_v2', JSON.stringify(crops));
      localStorage.setItem(
        'vivilandia_classrooms_v2',
        JSON.stringify(classrooms)
      );
      localStorage.setItem(
        'vivilandia_school_meta_v2',
        JSON.stringify(schoolMeta)
      );
      localStorage.setItem(
        'vivilandia_plans_v1',
        JSON.stringify(subscriptionPlans)
      );
      localStorage.setItem(
        'vivilandia_school_sub_v1',
        JSON.stringify(schoolSubscription)
      );
      localStorage.setItem(
        'vivilandia_music_tracks_v1',
        JSON.stringify(musicTracks)
      );
      saveInteractiveBooksToStorage(interactiveBooks);
    } catch {
      // Ignore storage errors
    }
  }, [
    catalog,
    family,
    crops,
    classrooms,
    schoolMeta,
    subscriptionPlans,
    schoolSubscription,
    interactiveBooks,
    musicTracks,
    hydrated,
  ]);

  const familySubscription: UserSubscription = family.subscription || {
    planId:
      family.subscriptionTier === 'premium'
        ? 'plan-family-complete'
        : 'plan-family-free',
    billingCycle: family.subscriptionTier === 'premium' ? 'ANNUAL' : 'FREE',
    status: 'ACTIVE',
    renewsAt:
      family.subscriptionTier === 'premium'
        ? '15/11/2027'
        : 'Acesso Gratuito Vitalício',
  };

  const activeChild =
    family.children.find((c) => c.id === family.activeChildId) ||
    family.children[0];

  const parentUser: ParentUser = {
    ...MOCK_PARENT_USER,
    name: family.parentName,
    email: family.email,
    subscriptionStatus:
      family.subscriptionTier === 'premium' ? 'PREMIUM_ACTIVE' : 'FREE_TIER',
    subscriptionPlanName:
      family.subscriptionTier === 'premium'
        ? 'Família Semeadora (Premium)'
        : 'Plano Explorador (Gratuito)',
    purchasedItemIds: family.purchasedItemIds,
    activeChildId: family.activeChildId,
    children: family.children,
  };

  const schoolTenant: SchoolTenant = {
    ...schoolMeta,
    classrooms,
    activeStudentsCount: classrooms.reduce(
      (sum, cls) => sum + cls.studentsCount,
      0
    ),
  };

  const toggleItemAccessTier = (itemId: string) => {
    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextTier: AccessTier =
          item.accessTier === 'gratuito' ? 'premium' : 'gratuito';
        return {
          ...item,
          accessTier: nextTier,
          accessType: nextTier === 'gratuito' ? 'FREE' : 'PAID',
        };
      })
    );
    setInteractiveBooks((prev) =>
      prev.map((book) => {
        if (book.id !== itemId) return book;
        return {
          ...book,
          accessType: book.accessType === 'FREE' ? 'PAID' : 'FREE',
        };
      })
    );
  };

  const toggleInteractiveBookAccess = (bookId: string) => {
    toggleItemAccessTier(bookId);
  };

  const upsertInteractiveBook = (book: InteractiveBook) => {
    setInteractiveBooks((prev) => {
      const exists = prev.some((b) => b.id === book.id);
      if (exists) {
        return prev.map((b) => (b.id === book.id ? book : b));
      }
      return [book, ...prev];
    });

    // Sincroniza também com o catálogo principal para vitrine pública e área dos pais
    setCatalog((prev) => {
      const exists = prev.some((c) => c.id === book.id);
      const accessTier: AccessTier =
        book.accessType === 'FREE' ? 'gratuito' : 'premium';
      const durationText = `${book.nodes.length} páginas interativas · Áudio incluso`;

      if (exists) {
        return prev.map((c) =>
          c.id === book.id
            ? {
                ...c,
                title: book.title,
                subtitle: book.subtitle,
                ageRange: book.ageRange,
                pillar: book.pillar,
                scientificTopic: book.environmentalTheme,
                accessType: book.accessType,
                accessTier,
                visualPalette: book.coverPalette,
                durationOrPages: durationText,
                durationOrSpecs: durationText,
              }
            : c
        );
      }

      const newCatalogEntry: EducationalItem = {
        id: book.id,
        slug: book.id,
        title: book.title,
        subtitle: book.subtitle,
        description: book.subtitle,
        accessType: book.accessType,
        accessTier,
        format: 'INTERACTIVE_BOOK',
        category: 'livro_interativo',
        targetAudience: 'CHILD',
        price: book.accessType === 'FREE' ? 0 : 29.9,
        priceBRL: book.accessType === 'FREE' ? 0 : 29.9,
        ageRange: book.ageRange,
        publicationStatus: 'PUBLISHED',
        pillar: book.pillar,
        scientificTopic: book.environmentalTheme,
        author: book.author || 'Prof.ª Dra. Vivi Pretz',
        publishedAt: 'Novembro 2026',
        durationOrSpecs: durationText,
        durationOrPages: durationText,
        bnccCodes: ['EI03ET03', 'EI03CG04'],
        learningObjectives: [
          `Vivenciar o pilar ${book.pillar} através da história interativa ${book.title}`,
        ],
        visualPalette: book.coverPalette,
        featured: true,
      };
      return [newCatalogEntry, ...prev];
    });
  };

  const deleteInteractiveBook = (bookId: string) => {
    setInteractiveBooks((prev) => prev.filter((b) => b.id !== bookId));
  };

  const addCatalogItem = (newItem: UpsertItemInput) => {
    const id = `item-${Date.now()}`;
    const resolvedFormat =
      newItem.format || mapCategoryToFormat(newItem.category);
    const resolvedAudience =
      newItem.targetAudience || mapCategoryToAudience(newItem.category);
    const resolvedCategory = mapFormatToCategory(
      resolvedFormat,
      resolvedAudience
    );

    const created: EducationalItem = {
      ...newItem,
      id,
      slug: id,
      category: resolvedCategory,
      format: resolvedFormat,
      targetAudience: resolvedAudience,
      accessType: newItem.accessTier === 'gratuito' ? 'FREE' : 'PAID',
      price: newItem.priceBRL || 0,
      priceBRL: newItem.priceBRL || 0,
      stockQuantity: newItem.stockQuantity,
      publicationStatus: newItem.publicationStatus || 'PUBLISHED',
      publishedAt: 'Novembro 2026',
      durationOrSpecs: newItem.durationOrPages,
      bnccCodes: newItem.bnccCodes || ['EI03ET03'],
      learningObjectives: [
        `Vivenciar o pilar ${newItem.pillar} através do tema ${newItem.scientificTopic}`,
      ],
    };
    setCatalog((prev) => [created, ...prev]);
  };

  const updateCatalogItem = (itemId: string, updates: UpsertItemInput) => {
    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const resolvedFormat =
          updates.format || mapCategoryToFormat(updates.category);
        const resolvedAudience =
          updates.targetAudience || mapCategoryToAudience(updates.category);
        const resolvedCategory = mapFormatToCategory(
          resolvedFormat,
          resolvedAudience
        );

        return {
          ...item,
          ...updates,
          category: resolvedCategory,
          format: resolvedFormat,
          targetAudience: resolvedAudience,
          accessType: updates.accessTier === 'gratuito' ? 'FREE' : 'PAID',
          price: updates.priceBRL ?? item.price,
          priceBRL: updates.priceBRL ?? item.priceBRL,
          durationOrSpecs: updates.durationOrPages,
          publicationStatus:
            updates.publicationStatus || item.publicationStatus,
        };
      })
    );
  };

  const deleteCatalogItem = (itemId: string) => {
    setCatalog((prev) => prev.filter((item) => item.id !== itemId));
  };

  const registerOrLoginParent = (data: RegisterParentInput) => {
    setFamily((prev) => {
      const updatedChildren = [...prev.children];
      let nextActiveChildId = prev.activeChildId;

      if (data.firstChildName && data.firstChildName.trim()) {
        const newChild: ChildProfile = {
          id: `child-${Date.now()}`,
          parentId: MOCK_PARENT_USER.id,
          name: data.firstChildName.trim(),
          age: data.firstChildAge || 5,
          avatarTheme: data.firstChildAvatar || 'girassol',
          goldenSeeds: 60,
          completedItemIds: [],
          unlockedItemIds: [
            'livro-sementinha-girassol',
            'jogo-compostagem-viva',
          ],
          dailyLimitMinutes: 45,
          minutesUsedToday: 0,
          audioNarrationEnabled: true,
          badges: ['Semeador Iniciante'],
          pillarsProgress: {
            Plantar: 25,
            Colher: 20,
            Cozinhar: 20,
          },
        };
        updatedChildren.unshift(newChild);
        nextActiveChildId = newChild.id;
      }

      return {
        ...prev,
        parentName: data.parentName.trim(),
        email: data.email.trim(),
        subscriptionTier: data.subscriptionTier,
        activeChildId: nextActiveChildId,
        children: updatedChildren,
      };
    });
  };

  const updateSubscriptionPlan = (
    planId: string,
    updates: Partial<SubscriptionPlan>
  ) => {
    setSubscriptionPlans((prev) =>
      prev.map((plan) => (plan.id === planId ? { ...plan, ...updates } : plan))
    );
  };

  const updateFamilySubscription = (
    billingCycle: BillingCycle,
    status: UserSubscription['status'] = 'ACTIVE'
  ) => {
    const isPaidActive =
      status === 'ACTIVE' &&
      (billingCycle === 'MONTHLY' || billingCycle === 'ANNUAL');
    const nextSubscription: UserSubscription = {
      planId: isPaidActive ? 'plan-family-complete' : 'plan-family-free',
      billingCycle,
      status,
      renewsAt:
        billingCycle === 'ANNUAL'
          ? '03/11/2027 (Renovação Anual)'
          : billingCycle === 'MONTHLY'
          ? '03/12/2026 (Renovação Mensal)'
          : 'Acesso Gratuito Vitalício',
    };

    setFamily((prev) => ({
      ...prev,
      subscriptionTier: isPaidActive ? 'premium' : 'gratuito',
      subscription: nextSubscription,
    }));
  };

  const updateSchoolSubscription = (
    billingCycle: BillingCycle,
    status: UserSubscription['status'] = 'ACTIVE'
  ) => {
    const isPaidActive =
      status === 'ACTIVE' &&
      (billingCycle === 'MONTHLY' || billingCycle === 'ANNUAL');
    const nextSub: UserSubscription = {
      planId: isPaidActive ? 'plan-school-complete' : 'plan-school-starter',
      billingCycle,
      status,
      renewsAt:
        billingCycle === 'ANNUAL'
          ? '15/02/2027 (Licenciamento Anual)'
          : billingCycle === 'MONTHLY'
          ? '03/12/2026 (Licenciamento Mensal)'
          : 'Degustação Institucional Piloto',
    };
    setSchoolSubscription(nextSub);
    setSchoolMeta((prev) => ({
      ...prev,
      licensePlan:
        billingCycle === 'ANNUAL'
          ? 'PARTNER_FULL_ECOSYSTEM'
          : billingCycle === 'MONTHLY'
          ? 'PARTNER_STANDARD'
          : 'TRIAL',
    }));
  };

  const setSubscriptionTier = (tier: AccessTier) => {
    updateFamilySubscription(tier === 'premium' ? 'ANNUAL' : 'FREE', 'ACTIVE');
  };

  const selectActiveChild = (childId: string) => {
    setFamily((prev) => ({ ...prev, activeChildId: childId }));
  };

  const addChildProfile = (
    name: string,
    age: number,
    avatarTheme: ChildProfile['avatarTheme']
  ) => {
    const newChild: ChildProfile = {
      id: `child-${Date.now()}`,
      parentId: MOCK_PARENT_USER.id,
      name,
      age,
      avatarTheme,
      goldenSeeds: 50,
      completedItemIds: [],
      unlockedItemIds: ['livro-sementinha-girassol', 'jogo-compostagem-viva'],
      dailyLimitMinutes: 45,
      minutesUsedToday: 0,
      audioNarrationEnabled: true,
      badges: ['Novo Semeador'],
      pillarsProgress: {
        Plantar: 20,
        Colher: 15,
        Cozinhar: 15,
      },
    };
    setFamily((prev) => ({
      ...prev,
      activeChildId: newChild.id,
      children: [...prev.children, newChild],
    }));
  };

  const updateChildSettings = (
    childId: string,
    updates: Partial<
      Pick<
        ChildProfile,
        | 'name'
        | 'age'
        | 'avatarTheme'
        | 'dailyLimitMinutes'
        | 'audioNarrationEnabled'
      >
    >
  ) => {
    setFamily((prev) => ({
      ...prev,
      children: prev.children.map((child) =>
        child.id === childId ? { ...child, ...updates } : child
      ),
    }));
  };

  const purchaseItem = (itemId: string) => {
    setFamily((prev) => ({
      ...prev,
      purchasedItemIds: prev.purchasedItemIds.includes(itemId)
        ? prev.purchasedItemIds
        : [...prev.purchasedItemIds, itemId],
    }));
  };

  const rewardGoldenSeeds = (
    amount: number,
    pillar: 'Plantar' | 'Colher' | 'Cozinhar' = 'Plantar',
    itemId?: string
  ) => {
    setFamily((prev) => ({
      ...prev,
      children: prev.children.map((child) => {
        if (child.id !== prev.activeChildId) return child;
        const updatedCompleted =
          itemId && !child.completedItemIds.includes(itemId)
            ? [...child.completedItemIds, itemId]
            : child.completedItemIds;
        return {
          ...child,
          goldenSeeds: child.goldenSeeds + amount,
          completedItemIds: updatedCompleted,
          pillarsProgress: {
            ...child.pillarsProgress,
            [pillar]: Math.min(100, child.pillarsProgress[pillar] + 8),
          },
        };
      }),
    }));
  };

  const updateCropParameters = (
    cropId: string,
    updates: Partial<
      Pick<VirtualCrop, 'moisture' | 'sunlightHours' | 'compostGrams'>
    >
  ) => {
    setCrops((prev) =>
      prev.map((crop) => (crop.id === cropId ? { ...crop, ...updates } : crop))
    );
  };

  const advanceCropStage = (cropId: string) => {
    setCrops((prev) =>
      prev.map((crop) => {
        if (crop.id !== cropId) return crop;
        const nextStage = Math.min(3, crop.stage + 1) as 0 | 1 | 2 | 3;
        return { ...crop, stage: nextStage };
      })
    );
    rewardGoldenSeeds(15, 'Plantar');
  };

  const harvestAndCookCrop = (cropId: string) => {
    setCrops((prev) =>
      prev.map((crop) => {
        if (crop.id !== cropId) return crop;
        return {
          ...crop,
          stage: 0,
          harvestedCount: crop.harvestedCount + 1,
        };
      })
    );
    rewardGoldenSeeds(30, 'Cozinhar');
  };

  const registerOrLoginSchool = (data: RegisterSchoolInput) => {
    setSchoolMeta((prev) => ({
      ...prev,
      institutionName: data.institutionName.trim() || prev.institutionName,
      cnpj: data.cnpj.trim() || prev.cnpj,
      cityState: data.cityState.trim() || prev.cityState,
      coordinatorName: data.coordinatorName.trim() || prev.coordinatorName,
      coordinatorEmail: data.coordinatorEmail.trim() || prev.coordinatorEmail,
      licensePlan: data.licensePlan,
    }));

    if (data.firstClassroomName && data.firstClassroomName.trim()) {
      addClassroom(
        data.firstClassroomName.trim(),
        data.firstClassroomAgeGroup || 'Pré-Escola (4 a 6 anos)',
        data.firstClassroomTeacher?.trim() || data.coordinatorName.trim(),
        18,
        'Canteiro Escolar Recém-Inaugurado pela Turma'
      );
    }
  };

  const setSchoolLicensePlan = (plan: SchoolTenant['licensePlan']) => {
    setSchoolMeta((prev) => ({ ...prev, licensePlan: plan }));
  };

  const addClassroom = (
    name: string,
    ageGroup: string,
    teacherName: string,
    studentsCount: number,
    gardenStatus?: string
  ) => {
    const newClassroom: SchoolClassroom = {
      id: `turma-${Date.now()}`,
      name,
      ageGroup,
      teacherName,
      studentsCount,
      activeTrailId: 'trilha-escola-solo-vivo-bncc',
      completedActivities: 1,
      totalActivities: 16,
      gardenStatus:
        gardenStatus || 'Preparação do Berçário de Sementes e Composteira',
      appliedLessonPlanIds: ['aula-01-minhocas-engenheiras'],
      rubrics: [
        {
          id: `rub-${Date.now()}-1`,
          competency:
            'Compartilha cuidados com plantas e reconhece necessidades hídricas do solo',
          bnccCode: 'EI02ET03',
          level: 2,
          notes: 'Turma recém-iniciada na observação do solo.',
        },
        {
          id: `rub-${Date.now()}-2`,
          competency:
            'Identifica transformações dos alimentos crus e cozidos na culinária pedagógica',
          bnccCode: 'EI03ET03',
          level: 2,
          notes: 'Primeira roda sensorial agendada.',
        },
        {
          id: `rub-${Date.now()}-3`,
          competency:
            'Adota hábitos de autocuidado e higiene alimentar ao manipular colheitas',
          bnccCode: 'EI03CG04',
          level: 3,
          notes: 'Lavagem de mãos antes das oficinas culinárias.',
        },
      ],
    };
    setClassrooms((prev) => [newClassroom, ...prev]);
  };

  const updateRubricLevel = (
    classroomId: string,
    rubricId: string,
    level: 1 | 2 | 3 | 4
  ) => {
    setClassrooms((prev) =>
      prev.map((cls) =>
        cls.id === classroomId
          ? {
              ...cls,
              rubrics: cls.rubrics.map((r) =>
                r.id === rubricId ? { ...r, level } : r
              ),
            }
          : cls
      )
    );
  };

  const applyLessonPlanToClassroom = (
    classroomId: string,
    lessonPlanId: string
  ) => {
    setClassrooms((prev) =>
      prev.map((cls) => {
        if (cls.id !== classroomId) return cls;
        const existing = cls.appliedLessonPlanIds || [];
        if (existing.includes(lessonPlanId)) return cls;
        return {
          ...cls,
          appliedLessonPlanIds: [...existing, lessonPlanId],
          completedActivities: Math.min(
            cls.totalActivities,
            cls.completedActivities + 1
          ),
        };
      })
    );
  };

  const addMusicTrack = (track: Omit<VivilandiaMusicTrack, 'id'>) => {
    const newTrack: VivilandiaMusicTrack = {
      ...track,
      id: `track-${Date.now()}`,
    };
    setMusicTracks((prev) => [newTrack, ...prev]);
  };

  const updateMusicTrackAccessTier = (
    trackId: string,
    accessTier: MusicAccessTier
  ) => {
    setMusicTracks((prev) =>
      prev.map((t) => (t.id === trackId ? { ...t, accessTier } : t))
    );
  };

  const deleteMusicTrack = (trackId: string) => {
    setMusicTracks((prev) => prev.filter((t) => t.id !== trackId));
  };

  return (
    <VivilandiaContext.Provider
      value={{
        catalog,
        interactiveBooks,
        musicTracks,
        subscriptionPlans,
        familySubscription,
        schoolSubscription,
        lessonPlans,
        family,
        parentUser,
        schoolTenant,
        adminUser: MOCK_ADMIN_USER,
        crops,
        classrooms,
        activeChild,
        toggleItemAccessTier,
        addCatalogItem,
        updateCatalogItem,
        deleteCatalogItem,
        upsertInteractiveBook,
        deleteInteractiveBook,
        toggleInteractiveBookAccess,
        addMusicTrack,
        updateMusicTrackAccessTier,
        deleteMusicTrack,
        updateSubscriptionPlan,
        registerOrLoginParent,
        setSubscriptionTier,
        updateFamilySubscription,
        updateSchoolSubscription,
        selectActiveChild,
        addChildProfile,
        updateChildSettings,
        purchaseItem,
        rewardGoldenSeeds,
        updateCropParameters,
        advanceCropStage,
        harvestAndCookCrop,
        registerOrLoginSchool,
        setSchoolLicensePlan,
        addClassroom,
        updateRubricLevel,
        applyLessonPlanToClassroom,
      }}
    >
      {children}
    </VivilandiaContext.Provider>
  );
}

export function useVivilandia() {
  const context = useContext(VivilandiaContext);
  if (!context) {
    throw new Error(
      'useVivilandia deve ser utilizado dentro de um VivilandiaProvider'
    );
  }
  return context;
}
