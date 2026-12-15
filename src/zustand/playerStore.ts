import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Track } from 'react-native-track-player';

export type AudioQuality = '320kbps' | '160kbps' | '96kbps';
export type PlayerRepeatMode = 'off' | 'queue' | 'track';

type PlayerState = {
  loadedTrackId: string;
  setLoadedTrackId: (id: string) => void;
  isExpanded: boolean;
  expand: () => void;
  collapse: () => void;
  activeTrack: Track | null;
  setActiveTrack: (data: Track) => void;
  setActiveTrackAndId: (data: Track) => void;
  audioQuality: AudioQuality;
  setAudioQuality: (quality: AudioQuality) => void;
  playbackRate: number;
  setPlaybackRate: (rate: number) => void;
  repeatMode: PlayerRepeatMode;
  setRepeatMode: (mode: PlayerRepeatMode) => void;
  isShuffled: boolean;
  setIsShuffled: (shuffled: boolean) => void;
  autoplayRadio: boolean;
  setAutoplayRadio: (enabled: boolean) => void;
  sleepTimerEndAt: number | null;
  setSleepTimerEndAt: (timestamp: number | null) => void;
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
      setActiveTrackAndId: (data: Track) =>
        set({ activeTrack: data, loadedTrackId: String(data.id) }),

      audioQuality: '320kbps',
      setAudioQuality: audioQuality => set({ audioQuality }),

      playbackRate: 1,
      setPlaybackRate: playbackRate => set({ playbackRate }),

      repeatMode: 'off',
      setRepeatMode: repeatMode => set({ repeatMode }),

      isShuffled: false,
      setIsShuffled: isShuffled => set({ isShuffled }),

      autoplayRadio: true,
      setAutoplayRadio: autoplayRadio => set({ autoplayRadio }),

      sleepTimerEndAt: null,
      setSleepTimerEndAt: sleepTimerEndAt => set({ sleepTimerEndAt }),

      clearAllData: () =>
        set({
          activeTrack: null,
          loadedTrackId: '',
          isExpanded: false,
          sleepTimerEndAt: null,
          isShuffled: false,
          repeatMode: 'off',
        }),
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        activeTrack: state.activeTrack,
        loadedTrackId: state.loadedTrackId,
        audioQuality: state.audioQuality,
        playbackRate: state.playbackRate,
        repeatMode: state.repeatMode,
        isShuffled: state.isShuffled,
        autoplayRadio: state.autoplayRadio,
      }),
    },
  ),
);
