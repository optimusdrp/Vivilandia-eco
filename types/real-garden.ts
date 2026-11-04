import { AccessType } from './vivilandia';

export type RealWeatherCondition = 'SUNNY' | 'RAINY' | 'CLOUDY';

export type PlantGrowthStageId =
  | 'SEED_SLEEPING'
  | 'FIRST_SPROUT'
  | 'SOLAR_LEAVES'
  | 'READY_TO_HARVEST_COOK';

export interface PlantGrowthStage {
  stageNumber: 1 | 2 | 3 | 4;
  id: PlantGrowthStageId;
  dayMilestoneLabel: string;
  title: string;
  childObservationPrompt: string;
  scientificExplanation: string;
  requiredCheckIns: number;
}

export interface PostHarvestCookingMission {
  recipeTitle: string;
  childTask: string;
  parentSafetyTip: string;
  nutritionalFact: string;
}

export interface RealPlantSpecies {
  id: string;
  name: string;
  scientificName: string;
  subtitle: string;
  accessType: AccessType; // 'FREE' | 'PAID'
  difficulty: 'Muito Fácil (Algodão ou Copinho)' | 'Fácil (Vasinho na Janela)';
  estimatedDaysToHarvest: number;
  colorPalette: 'emerald' | 'amber' | 'rose' | 'orange' | 'teal';
  materialsAtHome: string[];
  stages: PlantGrowthStage[];
  postHarvestCookingMission: PostHarvestCookingMission;
}

export interface DailyCheckInLog {
  id: string;
  dateISO: string;
  dayLabel: string;
  weatherOnWindow: RealWeatherCondition;
  wateredRealPot: boolean;
  tookSunlight: boolean;
  observedStageNumber: 1 | 2 | 3 | 4;
  childDiscoveryText: string;
  parentObservationNote?: string;
}

export interface ChildRealGarden {
  potId: string;
  childId: string;
  speciesId: string;
  customPotNickname: string;
  startedAt: string;
  currentStageNumber: 1 | 2 | 3 | 4;
  checkInLogs: DailyCheckInLog[];
  cookingMissionCompleted: boolean;
  certificateIssued: boolean;
}
