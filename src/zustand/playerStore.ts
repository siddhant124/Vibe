import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { TrackPlayerType } from '../type/trackType';

type PlayerState = {
  isExpanded: boolean;
  songRespData: SongResponseType | null;
  setSongRespData: (data: SongResponseType | null) => void;
  searchedHistory: string[];
  shouldAutoPlay: boolean;
  songsQueue: SongResponseType[];
  setSongsQueue: (data: SongResponseType) => void;
  trackPlayreQueue: TrackPlayerType[];
  setTrackPlayreQueue: (data: TrackPlayerType) => void;
  setShouldAutoPlay: (data: boolean) => void;
  setSearchedHistory: (data: string[]) => void;
  expand: () => void;
  collapse: () => void;
  clearAllData: () => void;
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    set => ({
      isExpanded: false,
      songRespData: null,
      searchedHistory: [],
      shouldAutoPlay: false,
      songsQueue: [],
      setSongsQueue: song =>
        set(state => ({
          songsQueue: [...state.songsQueue, song],
        })),
      trackPlayreQueue: [],
      setTrackPlayreQueue: song =>
        set(state => ({
          trackPlayreQueue: [...state.trackPlayreQueue, song],
        })),
      setShouldAutoPlay: (data: boolean) => set({ shouldAutoPlay: data }),
      setSearchedHistory: data => set({ searchedHistory: [...data] }),
      setSongRespData: data => set({ songRespData: data }),
      expand: () => set({ isExpanded: true }),
      collapse: () => set({ isExpanded: false }),
      clearAllData: () =>
        set({
          songRespData: null,
          searchedHistory: [],
          songsQueue: [],
        }),
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        songRespData: state.songRespData,
        searchedHistory: state.searchedHistory,
        songsQueue: state.songsQueue,
      }),
    },
  ),
);
