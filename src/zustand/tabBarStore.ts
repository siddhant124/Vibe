import { create } from 'zustand';

type TabBarStore = {
  isHidden: boolean;
  setHidden: (isHidden: boolean) => void;
};

export const useTabBarStore = create<TabBarStore>(set => ({
  isHidden: false,
  setHidden: isHidden => set({ isHidden }),
}));
