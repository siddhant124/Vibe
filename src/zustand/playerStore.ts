import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { Track } from 'react-native-track-player';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

type SongHistoryState = {
  list: SongResponseType[];
  total: number;
  lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null;
};

type PlayerState = {
  loadedTrackId: string;
  setLoadedTrackId: (id: string) => void;
  isExpanded: boolean;
  searchedHistory: string[];
  activeTrack: Track | null;
  setActiveTrack: (data: Track) => void;
  songsQueue: SongResponseType[];
  insertSongsInQueue: (data: SongResponseType) => void;

  // ✅ unified state
  songHistory: SongHistoryState;
  setSongHistory: (data: SongHistoryState) => void;
  appendSongHistory: (
    data: SongResponseType[],
    total: number,
    lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null,
  ) => void;
  clearSongHistory: () => void;

  shouldAutoPlay: boolean;
  setShouldAutoPlay: (data: boolean) => void;
  setSearchedHistory: (data: string[]) => void;
  expand: () => void;
  collapse: () => void;
  clearAllData: () => void;
  clearSongQueue: () => void;
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    set => ({
      loadedTrackId: '',
      setLoadedTrackId: (trackId: string) => set({ loadedTrackId: trackId }),

      isExpanded: false,
      expand: () => set({ isExpanded: true }),
      collapse: () => set({ isExpanded: false }),

      searchedHistory: [],
      setSearchedHistory: data => set({ searchedHistory: [...data] }),

      shouldAutoPlay: false,
      setShouldAutoPlay: (data: boolean) => set({ shouldAutoPlay: data }),

      activeTrack: null,
      setActiveTrack: (data: Track) => set({ activeTrack: data }),

      songsQueue: [],
      insertSongsInQueue: song =>
        set(state => ({
          songsQueue: [...state.songsQueue, song],
        })),
      clearSongQueue: () => set({ songsQueue: [] }),

      // ✅ Unified Song History State
      songHistory: {
        list: [],
        total: 0,
        lastDoc: null,
      },

      setSongHistory: data => set({songHistory: data}),

      appendSongHistory: (songs, total, lastDoc) =>
        set(state => {
          // prevent duplicates
          const existingIds = new Set(state.songHistory.list.map(s => s.id));
          const newSongs = songs.filter(s => !existingIds.has(s.id));

          return {
            songHistory: {
              ...state.songHistory,
              list: [...state.songHistory.list, ...newSongs],
              total: total,
              lastDoc,
            },
          };
        }),

      clearSongHistory: () =>
        set({
          songHistory: {
            list: [],
            total: 0,
            lastDoc: null,
          },
        }),

      clearAllData: () =>
        set({
          searchedHistory: [],
          songsQueue: [],
          activeTrack: null,
          songHistory: {
            list: [],
            total: 0,
            lastDoc: null,
          },
        }),
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),

      // ✅ Persist only serializable + meaningful data
      partialize: state => ({
        searchedHistory: state.searchedHistory,
        songsQueue: state.songsQueue,
        activeTrack: state.activeTrack,
        songHistory: {
          list: state.songHistory.list,
          total: state.songHistory.total,
        },
      }),
    },
  ),
);
