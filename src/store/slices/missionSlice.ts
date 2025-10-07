import { StateCreator } from 'zustand';
import { ActiveMission, MissionProfile } from '../../systems/types';

export interface MissionSlice {
  missions: ActiveMission[];

  startMission: (profile: MissionProfile, crewIds: string[], startTime: number) => void;
  updateMissionStatus: (missionId: string, status: ActiveMission['status']) => void;
  completeMission: (missionId: string) => void;
  getActiveMissions: () => ActiveMission[];
}

export const missionSlice: StateCreator<MissionSlice> = (set, get) => ({
  missions: [],

  startMission: (profile, crewIds, startTime) => {
    const newMission: ActiveMission = {
      id: `mission-${Date.now()}`,
      profile,
      crew: crewIds,
      departTime: startTime,
      returnTime: startTime + profile.duration,
      status: 'departing',
    };

    set((state) => ({
      missions: [...state.missions, newMission],
    }));
  },

  updateMissionStatus: (missionId, status) =>
    set((state) => ({
      missions: state.missions.map((m) => (m.id === missionId ? { ...m, status } : m)),
    })),

  completeMission: (missionId) =>
    set((state) => ({
      missions: state.missions.filter((m) => m.id !== missionId),
    })),

  getActiveMissions: () =>
    get().missions.filter((m) => m.status !== 'completed' && m.status !== 'failed'),
});
