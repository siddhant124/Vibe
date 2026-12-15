import { useCallback } from 'react';
import TrackPlayer, {
  State,
  usePlaybackState,
} from 'react-native-track-player';
import {
  skipToNextTrack,
  skipToPreviousTrack,
} from '../utils/playerService.utils';

const useTrackPlayer = () => {
  const playbackState = usePlaybackState();

  const isPlaying = playbackState.state === State.Playing;
  const isLoading =
    playbackState.state === State.Buffering ||
    playbackState.state === State.Loading;

  const togglePlayPause = useCallback(async () => {
    try {
      const current = await TrackPlayer.getPlaybackState();
      if (current.state === State.Playing) {
        await TrackPlayer.pause();
      } else {
        await TrackPlayer.play();
      }
    } catch (e) {
      console.error('togglePlayPause failed:', e);
    }
  }, []);

  const playNextSong = useCallback(async () => {
    await skipToNextTrack();
  }, []);

  const playPreviousSong = useCallback(async () => {
    await skipToPreviousTrack();
  }, []);

  return {
    isLoading,
    isPlaying,
    togglePlayPause,
    playNextSong,
    playPreviousSong,
  };
};

export default useTrackPlayer;
