/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useCallback } from 'react';
import TrackPlayer, {
  State,
  usePlaybackState,
  useProgress,
} from 'react-native-track-player';
import { usePlayerStore } from '../zustand/playerStore';
import { getArtistsName } from '../utils/Utility';
import { SongResponseType } from '../type/SearchSongByQueryType';

const useTrackPlayer = () => {
  const { songRespData, shouldAutoPlay } = usePlayerStore();
  const { position: currentDuration, duration: maxDuration } = useProgress();
  const playbackState = usePlaybackState();
  const loadedTrackIdRef = useRef<string | null>(null);
  const isLoadingRef = useRef(false); // Prevent concurrent loads

  const isPlaying = playbackState.state === State.Playing;
  const isLoading = playbackState.state === State.Buffering;

  const loadTrackIfNeeded = useCallback(
    async (song: SongResponseType) => {
      // Prevent concurrent loading
      if (isLoadingRef.current) {
        console.log('Already loading, skipping...');
        return;
      }

      try {
        isLoadingRef.current = true;
        const desiredUrl = song.downloadUrl[4].url;
        const currentIndex = await TrackPlayer.getActiveTrackIndex();

        if (currentIndex != null) {
          const currentTrack = await TrackPlayer.getTrack(currentIndex);
          if (currentTrack?.url === desiredUrl) {
            console.log('Track already loaded, skipping...');
            loadedTrackIdRef.current = song.id;
            isLoadingRef.current = false;
            return;
          }
        }

        console.log('Loading new track:', song.name);
        await TrackPlayer.reset(); // Clear the queue first
        await TrackPlayer.add({
          id: song.id,
          url: desiredUrl,
          title: song.name,
          artist: getArtistsName(song.artists),
          artwork: song.image[2].url,
          duration: song.duration,
          album: song.album.name,
        });

        loadedTrackIdRef.current = song.id;

        if (shouldAutoPlay) {
          await TrackPlayer.play();
        }
      } catch (e) {
        console.error('loadTrackIfNeeded failed:', e);
      } finally {
        isLoadingRef.current = false;
      }
    },
    [shouldAutoPlay],
  ); // Only recreate if shouldAutoPlay changes

  useEffect(() => {
    if (!songRespData) return;

    // Don't reload if we already loaded this exact song
    if (loadedTrackIdRef.current === songRespData.id) {
      console.log('Song already loaded, skipping effect');
      return;
    }

    loadTrackIfNeeded(songRespData);
  }, [songRespData?.id, loadTrackIfNeeded]);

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

  return {
    currentDuration,
    maxDuration,
    isLoading,
    isPlaying,
    togglePlayPause,
  };
};

export default useTrackPlayer;
