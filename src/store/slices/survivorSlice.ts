import { StateCreator } from 'zustand';
import { Survivor } from '../../systems/types';

export interface SurvivorSlice {
  survivors: Survivor[];

  addSurvivor: (survivor: Survivor) => void;
  removeSurvivor: (id: string) => void;
  updateSurvivor: (id: string, updates: Partial<Survivor>) => void;
  assignSurvivorToRoom: (survivorId: string, roomId?: string) => void;
  getSurvivor: (id: string) => Survivor | undefined;
  getAvailableSurvivors: () => Survivor[];
}

export const survivorSlice: StateCreator<SurvivorSlice> = (set, get) => ({
  survivors: [],

  addSurvivor: (survivor) =>
    set((state) => ({
      survivors: [...state.survivors, survivor],
    })),

  removeSurvivor: (id) =>
    set((state) => ({
      survivors: state.survivors.filter((s) => s.id !== id),
    })),

  updateSurvivor: (id, updates) =>
    set((state) => ({
      survivors: state.survivors.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    })),

  assignSurvivorToRoom: (survivorId, roomId) =>
    set((state) => ({
      survivors: state.survivors.map((s) =>
        s.id === survivorId ? { ...s, assignedRoom: roomId } : s
      ),
    })),

  getSurvivor: (id) => get().survivors.find((s) => s.id === id),

  getAvailableSurvivors: () => get().survivors.filter((s) => !s.assignedRoom),
});
