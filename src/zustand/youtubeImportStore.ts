import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  YoutubeMediaFormat,
  YoutubeResolvedItem,
} from '../type/YoutubeImportType';

type YoutubeImportState = {
  imports: YoutubeResolvedItem[];
  preferredFormat: YoutubeMediaFormat;
  customResolverUrl: string;
  setPreferredFormat: (format: YoutubeMediaFormat) => void;
  setCustomResolverUrl: (url: string) => void;
  addOrUpdateImport: (item: YoutubeResolvedItem) => void;
  removeImport: (videoId: string) => void;
  clearImports: () => void;
  getImportById: (videoId: string) => YoutubeResolvedItem | undefined;
};

export const useYoutubeImportStore = create<YoutubeImportState>()(
  persist(
    (set, get) => ({
      imports: [],
      preferredFormat: 'mp3',
      customResolverUrl: '',

      setPreferredFormat: preferredFormat => set({ preferredFormat }),

      setCustomResolverUrl: customResolverUrl =>
        set({ customResolverUrl: customResolverUrl.trim() }),

      addOrUpdateImport: item =>
        set(state => {
          const filtered = state.imports.filter(
            existing => existing.id !== item.id,
          );
          return {
            imports: [item, ...filtered].slice(0, 50),
          };
        }),

      removeImport: videoId =>
        set(state => ({
          imports: state.imports.filter(item => item.id !== videoId),
        })),

      clearImports: () => set({ imports: [] }),

      getImportById: videoId =>
        get().imports.find(item => item.id === videoId),
    }),
    {
      name: 'youtube-import-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        imports: state.imports,
        preferredFormat: state.preferredFormat,
        customResolverUrl: state.customResolverUrl,
      }),
    },
  ),
);
