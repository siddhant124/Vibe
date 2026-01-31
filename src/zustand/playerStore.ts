import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';

type PlayerState = {
  isExpanded: boolean;
  songRespData: SongResponseType | null;
  setSongRespData: (data: SongResponseType | null) => void;
  searchedHistory: string[];
  setSearchedHistory: (data: string[]) => void;
  expand: () => void;
  collapse: () => void;
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    set => ({
      isExpanded: false,
      songRespData: null,
      searchedHistory: [],
      setSearchedHistory: data => set({ searchedHistory: [...data] }),
      setSongRespData: data => set({ songRespData: data }),
      expand: () => set({ isExpanded: true }),
      collapse: () => set({ isExpanded: false }),
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        songRespData: state.songRespData,
        searchedHistory: state.searchedHistory,
      }),
    },
  ),
);
