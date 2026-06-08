import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Track } from 'react-native-track-player';

type PlayerState = {
  loadedTrackId: string;
  setLoadedTrackId: (id: string) => void;
  isExpanded: boolean;
  expand: () => void;
  collapse: () => void;
  activeTrack: Track | null;
  setActiveTrack: (data: Track) => void;
  clearAllData: () => void;
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    set => ({
      loadedTrackId: '',
      setLoadedTrackId: (trackId: string) => set({ loadedTrackId: trackId }),

      isExpanded: false,
      expand: () => set({ isExpanded: true }),
      collapse: () => set({ isExpanded: false }),

      activeTrack: null,
      setActiveTrack: (data: Track) => set({ activeTrack: data }),

      clearAllData: () =>
        set({
          activeTrack: null,
          loadedTrackId: '',
          isExpanded: false,
        }),
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ activeTrack: state.activeTrack, loadedTrackId: state.loadedTrackId, isExpanded: state.isExpanded }),
    },
  ),
);
