import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';

type QueueState = {
  songsQueue: SongResponseType[];
  insertSongsInQueue: (data: SongResponseType) => void;
  clearSongQueue: () => void;
};

export const useQueueStore = create<QueueState>()(
  persist(
    set => ({
      songsQueue: [],
      insertSongsInQueue: song =>
        set(state => ({
          songsQueue: [...state.songsQueue, song],
        })),
      clearSongQueue: () => set({ songsQueue: [] }),
    }),
    {
      name: 'queue-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ songsQueue: state.songsQueue }),
    },
  ),
);
