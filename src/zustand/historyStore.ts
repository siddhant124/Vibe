import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

type SongHistoryState = {
  list: SongResponseType[];
  total: number;
  lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null;
};

type HistoryStore = {
  songHistory: SongHistoryState;
  setSongHistory: (data: SongHistoryState) => void;
  appendSongHistory: (
    data: SongResponseType[],
    total: number,
    lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null,
  ) => void;
  clearSongHistory: () => void;
};

export const useHistoryStore = create<HistoryStore>()(
  persist(
    set => ({
      songHistory: { list: [], total: 0, lastDoc: null },
      setSongHistory: data => set({ songHistory: data }),
      appendSongHistory: (songs, total, lastDoc) =>
        set(state => {
          const existingIds = new Set(state.songHistory.list.map(s => s.id));
          const newSongs = songs.filter(s => !existingIds.has(s.id));
          return {
            songHistory: {
              ...state.songHistory,
              list: [...state.songHistory.list, ...newSongs],
              total,
              lastDoc,
            },
          };
        }),
      clearSongHistory: () =>
        set({ songHistory: { list: [], total: 0, lastDoc: null } }),
    }),
    {
      name: 'history-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        songHistory: {
          list: state.songHistory.list,
          total: state.songHistory.total,
        },
      }),
    },
  ),
);
