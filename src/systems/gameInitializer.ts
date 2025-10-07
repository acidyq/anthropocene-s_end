import { GameStore } from '../store';
import { Survivor, Room } from './types';

export function initializeNewGame(store: GameStore) {
  const startingSurvivors: Survivor[] = [
    {
      id: 'survivor-1',
      name: 'Marcus Chen',
      age: 42,
      gender: 'male',
      stats: {
        health: 100,
        hunger: 50,
        thirst: 50,
        warmth: 70,
        fatigue: 30,
        morale: 60,
      },
      skills: {
        farming: 3,
        crafting: 5,
        scavenging: 2,
        medical: 1,
        engineering: 7,
        leadership: 4,
      },
      backstory: 'Former mechanical engineer. Pragmatic and resourceful.',
      traits: ['Pragmatic', 'Resourceful'],
      relationships: {},
    },
    {
      id: 'survivor-2',
      name: 'Elena Rodriguez',
      age: 35,
      gender: 'female',
      stats: {
        health: 100,
        hunger: 50,
        thirst: 50,
        warmth: 70,
        fatigue: 30,
        morale: 70,
      },
      skills: {
        farming: 7,
        crafting: 3,
        scavenging: 2,
        medical: 5,
        engineering: 2,
        leadership: 6,
      },
      backstory: 'Agricultural scientist. Optimistic despite everything.',
      traits: ['Optimist', 'Green Thumb'],
      relationships: {},
    },
    {
      id: 'survivor-3',
      name: 'Jake Morrison',
      age: 28,
      gender: 'male',
      stats: {
        health: 100,
        hunger: 50,
        thirst: 50,
        warmth: 70,
        fatigue: 30,
        morale: 50,
      },
      skills: {
        farming: 1,
        crafting: 4,
        scavenging: 8,
        medical: 2,
        engineering: 3,
        leadership: 3,
      },
      backstory: 'Former delivery driver. Knows the ruins like the back of his hand.',
      traits: ['Navigator', 'Cautious'],
      relationships: {},
    },
  ];

  const startingRoom: Room = {
    id: 'room-command-1',
    type: 'command_center',
    level: 1,
    position: { x: 2, y: 0, z: 0 },
    size: { width: 3, height: 2 },
    operational: true,
    powerConsumption: 5,
    assignedSurvivors: [],
  };

  startingSurvivors.forEach((survivor) => store.addSurvivor(survivor));
  store.addRoom(startingRoom);

  store.logMessage('Welcome to your shelter. Day 0. The long winter begins.');
  store.logMessage(`${startingSurvivors.length} survivors ready. Resources scarce. Stay alive.`);
}
