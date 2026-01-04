import { create } from 'zustand';

interface PlayerState {
  isExpanded: boolean;
  expand: () => void;
  collapse: () => void;
}

export const usePlayerStore = create<PlayerState>(set => ({
  isExpanded: false,
  expand: () => set({ isExpanded: true }),
  collapse: () => set({ isExpanded: false }),
}));
