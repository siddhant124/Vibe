import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type UserDataType = {
  providerId: string;
  phoneNumber: string;
  profilePic: string;
  displayName: string;
  email: string;
  userID: string;
  username: string;
  bio?: string;
  isNewUser: boolean;
  createdAt: any;
};

type UserStoreType = {
  user: UserDataType | null;
  setUser: (data: UserDataType) => void;
  updateUserProfile: (patch: Partial<UserDataType>) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserStoreType>()(
  persist(
    set => ({
      user: null,
      setUser: data => set({ user: data }),
      updateUserProfile: patch =>
        set(state => ({
          user: state.user ? { ...state.user, ...patch } : null,
        })),
      clearUser: () => set({ user: null }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
