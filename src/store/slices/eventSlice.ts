import { StateCreator } from 'zustand';
import { GameEvent } from '../../systems/types';

export interface EventSlice {
  events: GameEvent[];
  eventLog: Array<{ timestamp: number; message: string }>;

  addEvent: (event: GameEvent) => void;
  resolveEvent: (eventId: string, choiceIndex?: number) => void;
  logMessage: (message: string) => void;
  clearEvents: () => void;
}

export const eventSlice: StateCreator<EventSlice> = (set) => ({
  events: [],
  eventLog: [],

  addEvent: (event) =>
    set((state) => ({
      events: [...state.events, event],
      eventLog: [
        ...state.eventLog,
        { timestamp: Date.now(), message: `New event: ${event.title}` },
      ],
    })),

  resolveEvent: (eventId) =>
    set((state) => {
      const event = state.events.find((e) => e.id === eventId);
      if (!event) return state;

      return {
        events: state.events.filter((e) => e.id !== eventId),
        eventLog: [
          ...state.eventLog,
          { timestamp: Date.now(), message: `Resolved: ${event.title}` },
        ],
      };
    }),

  logMessage: (message) =>
    set((state) => ({
      eventLog: [...state.eventLog, { timestamp: Date.now(), message }],
    })),

  clearEvents: () => set({ events: [] }),
});
