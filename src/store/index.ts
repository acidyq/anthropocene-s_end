import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { resourceSlice, ResourceSlice } from './slices/resourceSlice';
import { survivorSlice, SurvivorSlice } from './slices/survivorSlice';
import { roomSlice, RoomSlice } from './slices/roomSlice';
import { gameSlice, GameSlice } from './slices/gameSlice';
import { eventSlice, EventSlice } from './slices/eventSlice';
import { missionSlice, MissionSlice } from './slices/missionSlice';

export type GameStore = ResourceSlice &
  SurvivorSlice &
  RoomSlice &
  GameSlice &
  EventSlice &
  MissionSlice;

export const useGameStore = create<GameStore>()(
  devtools(
    persist(
      (...a) => ({
        ...resourceSlice(...a),
        ...survivorSlice(...a),
        ...roomSlice(...a),
        ...gameSlice(...a),
        ...eventSlice(...a),
        ...missionSlice(...a),
      }),
      {
        name: 'anthropocenes-end-storage',
        version: 1,
        partialize: (state) => ({
          resources: state.resources,
          resourceCapacity: state.resourceCapacity,
          currencies: state.currencies,
          morale: state.morale,
          survivors: state.survivors,
          rooms: state.rooms,
          gameState: state.gameState,
          worldConditions: state.worldConditions,
          events: state.events,
          missions: state.missions,
        }),
      }
    )
  )
);
