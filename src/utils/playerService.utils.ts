import TrackPlayer from 'react-native-track-player';
import { usePlayerStore } from '../zustand/playerStore';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';
import { useQueueStore } from '../zustand/queueStore';
import { useHistoryStore } from '../zustand/historyStore';

export const skipToNextTrack = async () => {
  try {
    const queue = await TrackPlayer.getQueue();
    const songQueue = useQueueStore.getState().songsQueue;
    const currentIndex = await TrackPlayer.getActiveTrackIndex();

    if (currentIndex == null || currentIndex >= queue.length - 1) {
      console.log('Already at end of queue');
      return;
    }

    await TrackPlayer.skipToNext();
    usePlayerStore.getState().setLoadedTrackId(''); // reset so hook reacts
    const newIndex = await TrackPlayer.getActiveTrackIndex();
    if (newIndex != null) {
      useHistoryStore
        .getState()
        .appendSongHistory(
          [songQueue[newIndex]],
          useHistoryStore.getState().songHistory.total,
          useHistoryStore.getState().songHistory.lastDoc,
        );
      await addSongHistoryToFirebase(songQueue[newIndex]);
    }
    await TrackPlayer.play();
  } catch (e) {
    console.error('skipToNextTrack failed:', e);
  }
};

export const skipToPreviousTrack = async () => {
  try {
    const queue = await TrackPlayer.getQueue();
    const songQueue = useQueueStore.getState().songsQueue;
    const currentIndex = await TrackPlayer.getActiveTrackIndex();

    if (currentIndex == null || currentIndex <= 0) {
      // At beginning — go to last track
      await TrackPlayer.skip(queue.length - 1);
    } else {
      await TrackPlayer.skipToPrevious();
    }

    usePlayerStore.getState().setLoadedTrackId('');
    const newIndex = await TrackPlayer.getActiveTrackIndex();
    if (newIndex != null) {
      useHistoryStore
        .getState()
        .appendSongHistory(
          [songQueue[newIndex]],
          useHistoryStore.getState().songHistory.total,
          useHistoryStore.getState().songHistory.lastDoc,
        );
      await addSongHistoryToFirebase(songQueue[newIndex]);
    }
    await TrackPlayer.play();
  } catch (e) {
    console.error('skipToPreviousTrack failed:', e);
  }
};
