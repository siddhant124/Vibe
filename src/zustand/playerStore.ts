import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { TrackPlayerType } from '../type/trackType';
import { Track } from 'react-native-track-player';

type PlayerState = {
  loadedTrackId: string;
  setLoadedTrackId: (id: string) => void;
  isExpanded: boolean;
  searchedHistory: string[];
  activeTrack: Track | null;
  setActiveTrack: (data: Track) => void;
  songsQueue: SongResponseType[];
  insertSongsInQueue: (data: SongResponseType) => void;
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
      searchedHistory: [],
      shouldAutoPlay: false,
      activeTrack: null,
      setActiveTrack: (data: Track) => set({ activeTrack: data }),
      songsQueue: [],
      insertSongsInQueue: song =>
        set(state => ({
          songsQueue: [...state.songsQueue, song],
        })),
      setShouldAutoPlay: (data: boolean) => set({ shouldAutoPlay: data }),
      setSearchedHistory: data => set({ searchedHistory: [...data] }),
      expand: () => set({ isExpanded: true }),
      collapse: () => set({ isExpanded: false }),
      clearSongQueue: () => set({ songsQueue: [] }),
      clearAllData: () =>
        set({
          searchedHistory: [],
          songsQueue: [],
          activeTrack: null,
        }),
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        searchedHistory: state.searchedHistory,
        songsQueue: state.songsQueue,
        activeTrack: state.activeTrack,
      }),
    },
  ),
);
