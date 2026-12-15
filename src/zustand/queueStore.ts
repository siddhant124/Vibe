import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { shuffleArray } from '../utils/Utility';

type QueueState = {
  songsQueue: SongResponseType[];
  originalQueue: SongResponseType[];
  setSongsQueue: (songs: SongResponseType[]) => void;
  insertSongsInQueue: (data: SongResponseType) => void;
  insertPlayNext: (data: SongResponseType, afterSongId?: string) => void;
  removeSongFromQueue: (index: number) => void;
  moveSongInQueue: (fromIndex: number, toIndex: number) => void;
  shuffleQueue: (activeSongId?: string) => SongResponseType[];
  unshuffleQueue: () => SongResponseType[];
  clearSongQueue: () => void;
};

export const useQueueStore = create<QueueState>()(
  persist(
    (set, get) => ({
      songsQueue: [],
      originalQueue: [],

      setSongsQueue: songs =>
        set({
          songsQueue: songs,
          originalQueue: songs,
        }),

      insertSongsInQueue: song =>
        set(state => ({
          songsQueue: [...state.songsQueue, song],
          originalQueue: [...state.originalQueue, song],
        })),

      insertPlayNext: (song, afterSongId) =>
        set(state => {
          const filtered = state.songsQueue.filter(s => s.id !== song.id);
          const activeIndex = afterSongId
            ? filtered.findIndex(s => s.id === afterSongId)
            : -1;
          const insertIndex = activeIndex >= 0 ? activeIndex + 1 : 0;
          const nextQueue = [
            ...filtered.slice(0, insertIndex),
            song,
            ...filtered.slice(insertIndex),
          ];
          return {
            songsQueue: nextQueue,
            originalQueue: nextQueue,
          };
        }),

      removeSongFromQueue: index =>
        set(state => {
          if (index < 0 || index >= state.songsQueue.length) return state;
          const removed = state.songsQueue[index];
          return {
            songsQueue: state.songsQueue.filter((_, i) => i !== index),
            originalQueue: state.originalQueue.filter(s => s.id !== removed?.id),
          };
        }),

      moveSongInQueue: (fromIndex, toIndex) =>
        set(state => {
          const list = [...state.songsQueue];
          if (
            fromIndex < 0 ||
            fromIndex >= list.length ||
            toIndex < 0 ||
            toIndex >= list.length ||
            fromIndex === toIndex
          ) {
            return state;
          }
          const [moved] = list.splice(fromIndex, 1);
          list.splice(toIndex, 0, moved);
          return {
            songsQueue: list,
          };
        }),

      shuffleQueue: activeSongId => {
        const current = get().songsQueue;
        if (current.length <= 1) return current;

        const original = get().originalQueue.length
          ? get().originalQueue
          : current;
        const activeSong = activeSongId
          ? current.find(s => s.id === activeSongId)
          : undefined;
        const rest = activeSong
          ? current.filter(s => s.id !== activeSong.id)
          : current;
        const shuffled = activeSong
          ? [activeSong, ...shuffleArray(rest)]
          : shuffleArray(rest);

        set({
          songsQueue: shuffled,
          originalQueue: original,
        });
        return shuffled;
      },

      unshuffleQueue: () => {
        const original = get().originalQueue;
        const restored = original.length ? original : get().songsQueue;
        set({ songsQueue: restored });
        return restored;
      },

      clearSongQueue: () => set({ songsQueue: [], originalQueue: [] }),
    }),
    {
      name: 'queue-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        songsQueue: state.songsQueue,
        originalQueue: state.originalQueue,
      }),
    },
  ),
);
