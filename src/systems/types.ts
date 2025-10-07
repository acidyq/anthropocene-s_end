// Core game types and interfaces

export type ResourceType = 'food' | 'water' | 'power' | 'heat';
export type CurrencyType = 'favor' | 'salvage' | 'preciousMetals' | 'tradeGoods';

export interface Resources {
  food: number;
  water: number;
  power: number;
  heat: number;
}

export interface ResourceCapacity {
  food: number;
  water: number;
  power: number;
  heat: number;
}

export interface Currencies {
  favor: number;
  salvage: number;
  preciousMetals: number;
  tradeGoods: number;
}

export interface ResourceConsumption {
  food: number;
  water: number;
  power: number;
  heat: number;
}

export interface ResourceProduction {
  food: number;
  water: number;
  power: number;
  heat: number;
}

export interface SurvivorStats {
  health: number;
  hunger: number;
  thirst: number;
  warmth: number;
  fatigue: number;
  morale: number;
}

export interface SurvivorSkills {
  farming: number;
  crafting: number;
  scavenging: number;
  medical: number;
  engineering: number;
  leadership: number;
}

export interface Survivor {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  stats: SurvivorStats;
  skills: SurvivorSkills;
  assignedRoom?: string;
  backstory?: string;
  traits?: string[];
  relationships?: Record<string, number>;
}

export type RoomType =
  | 'living_quarters'
  | 'mushroom_farm'
  | 'water_reclamation'
  | 'power_generator'
  | 'workshop'
  | 'medical_bay'
  | 'storage'
  | 'command_center';

export interface RoomCost {
  salvage: number;
  tradeGoods?: number;
  preciousMetals?: number;
}

export interface Room {
  id: string;
  type: RoomType;
  level: number;
  position: { x: number; y: number; z: number };
  size: { width: number; height: number };
  operational: boolean;
  powerConsumption: number;
  assignedSurvivors: string[];
  productionRate?: Partial<ResourceProduction>;
  upgradeProgress?: number;
}

export interface RoomDefinition {
  type: RoomType;
  name: string;
  description: string;
  baseCost: RoomCost;
  maxWorkers: number;
  powerRequired: number;
  baseProduction?: Partial<ResourceProduction>;
  unlockRequirements?: {
    minSurvivors?: number;
    requiredRooms?: RoomType[];
    currencyCost?: Partial<Currencies>;
  };
}

export interface MissionProfile {
  id: string;
  name: string;
  description: string;
  duration: number;
  dangerScore: number;
  requiredCrew: number;
  optimalSkills: Partial<SurvivorSkills>;
  expectedYields: {
    salvage: { min: number; max: number };
    tradeGoods?: { min: number; max: number };
    preciousMetals?: { min: number; max: number };
  };
}

export interface ActiveMission {
  id: string;
  profile: MissionProfile;
  crew: string[];
  departTime: number;
  returnTime: number;
  status: 'departing' | 'active' | 'returning' | 'completed' | 'failed';
}

export interface CraftingRecipe {
  id: string;
  name: string;
  description: string;
  inputs: Partial<Currencies & Resources>;
  output: {
    item: string;
    quantity: number;
  };
  craftTime: number;
  requiredSkill?: keyof SurvivorSkills;
  skillLevel?: number;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  timestamp: number;
  choices?: EventChoice[];
  consequences?: EventConsequence;
}

export interface EventChoice {
  text: string;
  requirements?: {
    resources?: Partial<Resources>;
    currencies?: Partial<Currencies>;
    survivors?: number;
  };
  consequences: EventConsequence;
}

export interface EventConsequence {
  resourceChanges?: Partial<Resources>;
  currencyChanges?: Partial<Currencies>;
  moraleChange?: number;
  survivorEffects?: {
    id: string;
    healthChange?: number;
    moraleChange?: number;
    traitAdded?: string;
  }[];
  narrative?: string;
}

export interface GameState {
  shelterName: string;
  daysPassed: number;
  gameTime: number;
  difficulty: 'easy' | 'normal' | 'hard' | 'survival';
  isPaused: boolean;
  gameSpeed: 1 | 2 | 3;
}

export interface WorldConditions {
  temperature: number;
  radiationLevel: number;
  weatherEvent?: 'blizzard' | 'radiation_storm' | 'clear' | 'fog';
}
