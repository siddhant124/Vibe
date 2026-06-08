import { useEffect, useRef, useCallback } from 'react';
import TrackPlayer, {
  State,
  Track,
  usePlaybackState,
} from 'react-native-track-player';
import { usePlayerStore } from '../zustand/playerStore';
import {
  skipToNextTrack,
  skipToPreviousTrack,
} from '../utils/playerService.utils';
import { useSearchStore } from '../zustand/searchStore';

const useTrackPlayer = () => {
  const { activeTrack, loadedTrackId, setLoadedTrackId } = usePlayerStore();

  const { shouldAutoPlay } = useSearchStore();
  const playbackState = usePlaybackState();

  // Ref to track which song ID is currently loaded in TrackPlayer
  // Ref to prevent concurrent load calls
  const isLoadingRef = useRef(false);

  const isPlaying = playbackState.state === State.Playing;
  const isLoading = playbackState.state === State.Buffering;

  const loadTrackIfNeeded = useCallback(
    async (song: Track) => {
      // Prevent concurrent loading
      if (isLoadingRef.current) {
        console.log('Already loading, skipping...');
        return;
      }

      try {
        isLoadingRef.current = true;

        // FIX 1: Use TrackPlayer's own API to get the active index,
        // not Zustand's queue — they are not guaranteed to be in sync,
        // especially after resets.
        const currentIndex = await TrackPlayer.getActiveTrackIndex();

        if (currentIndex != null) {
          const currentTrack = await TrackPlayer.getTrack(currentIndex);

          // If the track URL already matches, no need to reload
          if (currentTrack?.url === song.url) {
            console.log('Track already loaded, skipping...');
            setLoadedTrackId(song.id);
            return;
          }
        }

        console.log('Loading new track:', song.title);
        await TrackPlayer.reset();

        // FIX 2: Pass `song` directly — not `song[0]`.
        // Previously `song[0]` was used which is incorrect for a Track object.
        await TrackPlayer.add(song);
        setLoadedTrackId(song.id);

        if (shouldAutoPlay) {
          await TrackPlayer.play();
        }
      } catch (e) {
        console.error('loadTrackIfNeeded failed:', e);
      } finally {
        isLoadingRef.current = false;
      }
    },
    // FIX 3: `shouldAutoPlay` is the only external value used inside
    // this callback, so it's the only dep needed. activeTrack and
    // songsQueue are no longer referenced inside (we use TrackPlayer
    // APIs directly), eliminating the stale closure risk.
    [shouldAutoPlay],
  );

  useEffect(() => {
    if (!activeTrack) return;

    // Skip reload if this exact song is already loaded
    if (loadedTrackId === String(activeTrack.id)) {
      console.log('Song already loaded, skipping effect');
      return;
    }

    loadTrackIfNeeded(activeTrack);
  }, [activeTrack?.id, loadTrackIfNeeded]);

  const togglePlayPause = async () => {
    try {
      if (isPlaying) {
        await TrackPlayer.pause();
      } else {
        await TrackPlayer.play();
      }
    } catch (e) {
      console.error('togglePlayPause failed:', e);
    }
  };

  const playNextSong = async () => {
    await skipToNextTrack();
  };

  // FIX 5: Typo fixed — "Pervious" → "Previous"
  const playPreviousSong = async () => {
    await skipToPreviousTrack();
  };

  return {
    isLoading,
    isPlaying,
    togglePlayPause,
    playNextSong,
    playPreviousSong,
  };
};

export default useTrackPlayer;
