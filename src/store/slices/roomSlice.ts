import { StateCreator } from 'zustand';
import { Room, RoomType } from '../../systems/types';

export interface RoomSlice {
  rooms: Room[];

  addRoom: (room: Room) => void;
  removeRoom: (id: string) => void;
  updateRoom: (id: string, updates: Partial<Room>) => void;
  getRoom: (id: string) => Room | undefined;
  getRoomsByType: (type: RoomType) => Room[];
  assignWorkerToRoom: (roomId: string, survivorId: string) => boolean;
  removeWorkerFromRoom: (roomId: string, survivorId: string) => void;
}

export const roomSlice: StateCreator<RoomSlice> = (set, get) => ({
  rooms: [],

  addRoom: (room) =>
    set((state) => ({
      rooms: [...state.rooms, room],
    })),

  removeRoom: (id) =>
    set((state) => ({
      rooms: state.rooms.filter((r) => r.id !== id),
    })),

  updateRoom: (id, updates) =>
    set((state) => ({
      rooms: state.rooms.map((r) => (r.id === id ? { ...r, ...updates } : r)),
    })),

  getRoom: (id) => get().rooms.find((r) => r.id === id),

  getRoomsByType: (type) => get().rooms.filter((r) => r.type === type),

  assignWorkerToRoom: (roomId, survivorId) => {
    const room = get().getRoom(roomId);
    if (!room || room.assignedSurvivors.length >= 3) return false;

    set((state) => ({
      rooms: state.rooms.map((r) =>
        r.id === roomId
          ? { ...r, assignedSurvivors: [...r.assignedSurvivors, survivorId] }
          : r
      ),
    }));
    return true;
  },

  removeWorkerFromRoom: (roomId, survivorId) =>
    set((state) => ({
      rooms: state.rooms.map((r) =>
        r.id === roomId
          ? {
              ...r,
              assignedSurvivors: r.assignedSurvivors.filter((id) => id !== survivorId),
            }
          : r
      ),
    })),
});
