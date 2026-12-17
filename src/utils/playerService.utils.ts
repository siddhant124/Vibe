import TrackPlayer, { RepeatMode, Track } from 'react-native-track-player';
import { usePlayerStore, PlayerRepeatMode } from '../zustand/playerStore';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';
import { useQueueStore } from '../zustand/queueStore';
import { useHistoryStore } from '../zustand/historyStore';
import { useSearchStore } from '../zustand/searchStore';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { mapZustandSongRespToTrackPlayer, shuffleArray } from './Utility';
import { getSongSuggestions } from '../services/songsService';
import {
  extractVideoIdFromTrackId,
  isStreamUrlExpired,
  isYoutubeTrackId,
  mapYoutubeItemToSongResponse,
  resolveYouTubeMedia,
} from '../services/youtubeService';
import { useYoutubeImportStore } from '../zustand/youtubeImportStore';

let isSkipInFlight = false;

const recordSongToHistory = (song: SongResponseType | undefined) => {
  if (!song) return;
  const historyState = useHistoryStore.getState();
  historyState.appendSongHistory(
    [song],
    historyState.songHistory.total,
    historyState.songHistory.lastDoc,
  );
  addSongHistoryToFirebase(song).catch(error => {
    console.warn('addSongHistoryToFirebase failed:', error);
  });
};

export const loadRadioSuggestionsForSong = async (
  songId: string,
  limit: number = 8,
  expectedActiveId?: string,
): Promise<SongResponseType[]> => {
  if (!songId || isYoutubeTrackId(songId)) return [];
  try {
    const resp = await getSongSuggestions(songId, limit);
    const suggested: SongResponseType[] = resp?.data ?? [];
    if (!suggested.length) return [];

    if (
      expectedActiveId &&
      String(usePlayerStore.getState().activeTrack?.id ?? '') !==
        expectedActiveId
    ) {
      return [];
    }

    const existingIds = new Set(
      useQueueStore.getState().songsQueue.map(s => s.id),
    );
    const freshSongs = suggested.filter(s => s?.id && !existingIds.has(s.id));
    if (!freshSongs.length) return [];

    const tracks = mapZustandSongRespToTrackPlayer(freshSongs).filter(
      t => !!t.url,
    );
    if (!tracks.length) return [];

    const validTrackIds = new Set(tracks.map(t => String(t.id)));
    const validSongs = freshSongs.filter(s => validTrackIds.has(s.id));

    validSongs.forEach(s => useQueueStore.getState().insertSongsInQueue(s));
    await TrackPlayer.add(tracks);
    return validSongs;
  } catch (error) {
    console.warn('loadRadioSuggestionsForSong failed:', error);
    return [];
  }
};

export const playSingleSong = async (
  song: SongResponseType,
  withRadioSuggestions = false,
) => {
  let targetSong = song;
  if (isYoutubeTrackId(song.id)) {
    const existingUrl = song.downloadUrl?.[0]?.url;
    if (!existingUrl || isStreamUrlExpired(existingUrl)) {
      const videoId = extractVideoIdFromTrackId(song.id);
      const customResolverUrl =
        useYoutubeImportStore.getState().customResolverUrl;
      const refreshed = await resolveYouTubeMedia(videoId, {
        customResolverUrl,
        preferredFormat: 'mp3',
      });
      useYoutubeImportStore.getState().addOrUpdateImport(refreshed);
      targetSong = mapYoutubeItemToSongResponse(refreshed);
    }
  }

  const newCurrentTrack: Track = mapZustandSongRespToTrackPlayer([targetSong])[0];
  if (!newCurrentTrack?.url) return;

  useQueueStore.getState().setSongsQueue([targetSong]);
  useSearchStore.getState().setShouldAutoPlay(true);
  usePlayerStore.getState().setIsShuffled(false);
  usePlayerStore.getState().setActiveTrackAndId(newCurrentTrack);

  await TrackPlayer.reset();
  await TrackPlayer.setQueue([newCurrentTrack]);
  await TrackPlayer.setPlayWhenReady(true);
  const rate = usePlayerStore.getState().playbackRate || 1;
  if (rate !== 1) {
    await TrackPlayer.setRate(rate);
  }
  await TrackPlayer.play();

  recordSongToHistory(targetSong);

  if (
    !isYoutubeTrackId(targetSong.id) &&
    (withRadioSuggestions || usePlayerStore.getState().autoplayRadio)
  ) {
    loadRadioSuggestionsForSong(targetSong.id, 8, targetSong.id);
  }
};

export const playSongsList = async (
  songs: SongResponseType[],
  startIndex: number = 0,
  shouldShuffle: boolean = false,
) => {
  if (!songs.length) return;

  const songsToPlay = shouldShuffle ? shuffleArray(songs) : [...songs];
  const tracks = mapZustandSongRespToTrackPlayer(songsToPlay).filter(
    t => !!t.url,
  );
  if (!tracks.length) return;

  const validTrackIds = new Set(tracks.map(t => String(t.id)));
  const validSongs = songsToPlay.filter(s => validTrackIds.has(s.id));

  const safeIndex = shouldShuffle
    ? 0
    : Math.max(0, Math.min(startIndex, validSongs.length - 1));

  useQueueStore.getState().setSongsQueue(validSongs);
  useSearchStore.getState().setShouldAutoPlay(true);
  usePlayerStore.getState().setIsShuffled(shouldShuffle);
  usePlayerStore.getState().setActiveTrackAndId(tracks[safeIndex]);

  await TrackPlayer.reset();
  await TrackPlayer.setQueue(tracks);
  if (safeIndex > 0) {
    await TrackPlayer.skip(safeIndex);
  }
  await TrackPlayer.setPlayWhenReady(true);
  const rate = usePlayerStore.getState().playbackRate || 1;
  if (rate !== 1) {
    await TrackPlayer.setRate(rate);
  }
  await TrackPlayer.play();

  recordSongToHistory(validSongs[safeIndex]);
};

export const playNextInQueue = async (song: SongResponseType) => {
  const track = mapZustandSongRespToTrackPlayer([song])[0];
  if (!track?.url) return;

  const activeTrack = usePlayerStore.getState().activeTrack;
  const currentQueue = await TrackPlayer.getQueue();

  if (currentQueue.length === 0 || !activeTrack) {
    await playSingleSong(song);
    return;
  }

  const currentIndex = await TrackPlayer.getActiveTrackIndex();
  const insertAt = currentIndex != null ? currentIndex + 1 : 0;

  useQueueStore
    .getState()
    .insertPlayNext(song, activeTrack ? String(activeTrack.id) : undefined);

  const existingIdx = currentQueue.findIndex(t => String(t.id) === song.id);
  if (existingIdx !== -1 && existingIdx !== currentIndex) {
    await TrackPlayer.remove(existingIdx);
    const adjustedInsert = existingIdx < insertAt ? insertAt - 1 : insertAt;
    await TrackPlayer.add([track], adjustedInsert);
  } else if (existingIdx === -1) {
    await TrackPlayer.add([track], insertAt);
  }
};

export const addSongToQueueEnd = async (song: SongResponseType) => {
  const track = mapZustandSongRespToTrackPlayer([song])[0];
  if (!track?.url) return;
  useQueueStore.getState().insertSongsInQueue(song);
  await TrackPlayer.add(track);
};

export const applyRepeatMode = async (mode: PlayerRepeatMode) => {
  usePlayerStore.getState().setRepeatMode(mode);
  const tpMode =
    mode === 'track'
      ? RepeatMode.Track
      : mode === 'queue'
        ? RepeatMode.Queue
        : RepeatMode.Off;
  await TrackPlayer.setRepeatMode(tpMode);
};

export const applyPlaybackRate = async (rate: number) => {
  usePlayerStore.getState().setPlaybackRate(rate);
  await TrackPlayer.setRate(rate);
};

export const toggleShuffleMode = async () => {
  const playerStore = usePlayerStore.getState();
  const queueStore = useQueueStore.getState();
  const activeId = playerStore.activeTrack?.id
    ? String(playerStore.activeTrack.id)
    : undefined;

  const nextShuffled = !playerStore.isShuffled;
  playerStore.setIsShuffled(nextShuffled);

  const updatedQueue = nextShuffled
    ? queueStore.shuffleQueue(activeId)
    : queueStore.unshuffleQueue();

  try {
    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    if (currentIndex == null || updatedQueue.length <= 1) return;

    const currentTrack = await TrackPlayer.getTrack(currentIndex);
    const upcomingSongs = updatedQueue.filter(
      s => s.id !== String(currentTrack?.id ?? activeId ?? ''),
    );
    await TrackPlayer.removeUpcomingTracks();
    if (upcomingSongs.length > 0) {
      await TrackPlayer.add(mapZustandSongRespToTrackPlayer(upcomingSongs));
    }
  } catch (error) {
    console.warn('toggleShuffleMode queue sync failed:', error);
  }
};

export const removeQueueTrackAt = async (index: number) => {
  const songQueue = useQueueStore.getState().songsQueue;
  if (index < 0 || index >= songQueue.length) return;

  try {
    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    if (currentIndex === index && songQueue.length > 1) {
      if (index < songQueue.length - 1) {
        await TrackPlayer.skipToNext();
      } else {
        await TrackPlayer.skipToPrevious();
      }
    }
    await TrackPlayer.remove(index);
    useQueueStore.getState().removeSongFromQueue(index);
  } catch (error) {
    console.warn('removeQueueTrackAt failed:', error);
  }
};

export const moveQueueTrack = async (fromIndex: number, toIndex: number) => {
  const songQueue = useQueueStore.getState().songsQueue;
  if (
    fromIndex < 0 ||
    fromIndex >= songQueue.length ||
    toIndex < 0 ||
    toIndex >= songQueue.length ||
    fromIndex === toIndex
  ) {
    return;
  }

  try {
    useQueueStore.getState().moveSongInQueue(fromIndex, toIndex);
    await TrackPlayer.move(fromIndex, toIndex);
  } catch (error) {
    console.warn('moveQueueTrack failed:', error);
  }
};

export const skipToNextTrack = async () => {
  if (isSkipInFlight) return;
  isSkipInFlight = true;

  try {
    const queue = await TrackPlayer.getQueue();
    if (!queue.length) return;

    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    const safeCurrent = currentIndex ?? 0;
    const { repeatMode, autoplayRadio } = usePlayerStore.getState();

    let targetIndex = safeCurrent + 1;

    if (targetIndex >= queue.length) {
      if (repeatMode === 'queue') {
        targetIndex = 0;
      } else if (autoplayRadio) {
        const seedTrack = queue[queue.length - 1];
        const added = await loadRadioSuggestionsForSong(
          String(seedTrack.id),
          8,
        );
        if (!added.length) return;
      } else {
        return;
      }
    }

    const updatedQueue = await TrackPlayer.getQueue();
    const targetTrack = updatedQueue[targetIndex];
    if (!targetTrack) return;

    usePlayerStore.getState().setActiveTrackAndId(targetTrack);
    await TrackPlayer.skip(targetIndex);
    await TrackPlayer.setPlayWhenReady(true);
    await TrackPlayer.play();

    const songQueue = useQueueStore.getState().songsQueue;
    recordSongToHistory(songQueue[targetIndex]);
  } catch (e) {
    console.error('skipToNextTrack failed:', e);
  } finally {
    isSkipInFlight = false;
  }
};

export const skipToPreviousTrack = async () => {
  if (isSkipInFlight) return;
  isSkipInFlight = true;

  try {
    const progress = await TrackPlayer.getProgress();
    if (progress.position > 3) {
      await TrackPlayer.seekTo(0);
      await TrackPlayer.play();
      return;
    }

    const queue = await TrackPlayer.getQueue();
    if (!queue.length) return;

    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    const safeCurrent = currentIndex ?? 0;
    const targetIndex = safeCurrent <= 0 ? queue.length - 1 : safeCurrent - 1;
    const targetTrack = queue[targetIndex];
    if (!targetTrack) return;

    usePlayerStore.getState().setActiveTrackAndId(targetTrack);
    await TrackPlayer.skip(targetIndex);
    await TrackPlayer.setPlayWhenReady(true);
    await TrackPlayer.play();

    const songQueue = useQueueStore.getState().songsQueue;
    recordSongToHistory(songQueue[targetIndex]);
  } catch (e) {
    console.error('skipToPreviousTrack failed:', e);
  } finally {
    isSkipInFlight = false;
  }
};
