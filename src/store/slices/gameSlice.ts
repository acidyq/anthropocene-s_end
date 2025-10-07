import { StateCreator } from 'zustand';
import { GameState, WorldConditions } from '../../systems/types';

export interface GameSlice {
  gameState: GameState;
  worldConditions: WorldConditions;

  togglePause: () => void;
  setGameSpeed: (speed: 1 | 2 | 3) => void;
  advanceTime: (hours: number) => void;
  updateWorldConditions: (conditions: Partial<WorldConditions>) => void;
  newGame: (shelterName: string, difficulty: GameState['difficulty']) => void;
}

export const gameSlice: StateCreator<GameSlice> = (set) => ({
  gameState: {
    shelterName: 'Shelter Alpha',
    daysPassed: 0,
    gameTime: 0,
    difficulty: 'normal',
    isPaused: false,
    gameSpeed: 1,
  },
  worldConditions: {
    temperature: -35,
    radiationLevel: 75,
    weatherEvent: 'clear',
  },

  togglePause: () =>
    set((state) => ({
      gameState: {
        ...state.gameState,
        isPaused: !state.gameState.isPaused,
      },
    })),

  setGameSpeed: (speed) =>
    set((state) => ({
      gameState: {
        ...state.gameState,
        gameSpeed: speed,
      },
    })),

  advanceTime: (hours) =>
    set((state) => {
      const newGameTime = state.gameState.gameTime + hours;
      const newDaysPassed = Math.floor(newGameTime / 24);

      return {
        gameState: {
          ...state.gameState,
          gameTime: newGameTime,
          daysPassed: newDaysPassed,
        },
      };
    }),

  updateWorldConditions: (conditions) =>
    set((state) => ({
      worldConditions: {
        ...state.worldConditions,
        ...conditions,
      },
    })),

  newGame: (shelterName, difficulty) =>
    set({
      gameState: {
        shelterName,
        daysPassed: 0,
        gameTime: 0,
        difficulty,
        isPaused: false,
        gameSpeed: 1,
      },
    }),
});
