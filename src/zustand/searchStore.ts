import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type SearchStore = {
  searchedHistory: string[];
  setSearchedHistory: (data: string[]) => void;
  shouldAutoPlay: boolean;
  setShouldAutoPlay: (data: boolean) => void;
};

export const useSearchStore = create<SearchStore>()(
  persist(
    set => ({
      searchedHistory: [],
      setSearchedHistory: data => set({ searchedHistory: [...data] }),
      shouldAutoPlay: false,
      setShouldAutoPlay: data => set({ shouldAutoPlay: data }),
    }),
    {
      name: 'search-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ searchedHistory: state.searchedHistory, shouldAutoPlay: state.shouldAutoPlay }),
    },
  ),
);
