import { StateCreator } from 'zustand';
import {
  Resources,
  ResourceCapacity,
  Currencies,
  ResourceType,
  CurrencyType,
} from '../../systems/types';

export interface ResourceSlice {
  resources: Resources;
  resourceCapacity: ResourceCapacity;
  currencies: Currencies;
  morale: number;

  updateResource: (type: ResourceType, amount: number) => void;
  updateCurrency: (type: CurrencyType, amount: number) => void;
  updateMorale: (amount: number) => void;
  setResourceCapacity: (type: ResourceType, capacity: number) => void;
  canAffordResources: (cost: Partial<Resources>) => boolean;
  canAffordCurrencies: (cost: Partial<Currencies>) => boolean;
  spendResources: (cost: Partial<Resources>) => boolean;
  spendCurrencies: (cost: Partial<Currencies>) => boolean;
}

export const resourceSlice: StateCreator<ResourceSlice> = (set, get) => ({
  resources: {
    food: 100,
    water: 100,
    power: 50,
    heat: 50,
  },
  resourceCapacity: {
    food: 200,
    water: 200,
    power: 100,
    heat: 100,
  },
  currencies: {
    favor: 0,
    salvage: 50,
    preciousMetals: 0,
    tradeGoods: 20,
  },
  morale: 70,

  updateResource: (type, amount) =>
    set((state) => {
      const newAmount = Math.max(
        0,
        Math.min(state.resourceCapacity[type], state.resources[type] + amount)
      );
      return {
        resources: {
          ...state.resources,
          [type]: newAmount,
        },
      };
    }),

  updateCurrency: (type, amount) =>
    set((state) => ({
      currencies: {
        ...state.currencies,
        [type]: Math.max(0, state.currencies[type] + amount),
      },
    })),

  updateMorale: (amount) =>
    set((state) => ({
      morale: Math.max(0, Math.min(100, state.morale + amount)),
    })),

  setResourceCapacity: (type, capacity) =>
    set((state) => ({
      resourceCapacity: {
        ...state.resourceCapacity,
        [type]: capacity,
      },
    })),

  canAffordResources: (cost) => {
    const { resources } = get();
    return Object.entries(cost).every(
      ([type, amount]) => resources[type as ResourceType] >= (amount || 0)
    );
  },

  canAffordCurrencies: (cost) => {
    const { currencies } = get();
    return Object.entries(cost).every(
      ([type, amount]) => currencies[type as CurrencyType] >= (amount || 0)
    );
  },

  spendResources: (cost) => {
    if (!get().canAffordResources(cost)) return false;
    set((state) => {
      const newResources = { ...state.resources };
      Object.entries(cost).forEach(([type, amount]) => {
        newResources[type as ResourceType] -= amount || 0;
      });
      return { resources: newResources };
    });
    return true;
  },

  spendCurrencies: (cost) => {
    if (!get().canAffordCurrencies(cost)) return false;
    set((state) => {
      const newCurrencies = { ...state.currencies };
      Object.entries(cost).forEach(([type, amount]) => {
        newCurrencies[type as CurrencyType] -= amount || 0;
      });
      return { currencies: newCurrencies };
    });
    return true;
  },
});
