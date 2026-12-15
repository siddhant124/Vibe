import TrackPlayer, { Event, State } from 'react-native-track-player';
import {
  loadRadioSuggestionsForSong,
  skipToNextTrack,
  skipToPreviousTrack,
} from './src/utils/playerService.utils';
import { usePlayerStore } from './src/zustand/playerStore';
import { addSongHistoryToFirebase } from './src/services/addSongHistoryToFirebaseService';
import { useHistoryStore } from './src/zustand/historyStore';
import { useQueueStore } from './src/zustand/queueStore';

let pausedByDuck = false;

module.exports = async function () {
  TrackPlayer.addEventListener(Event.PlaybackError, event => {
    console.error('PlaybackError:', event);
  });

  TrackPlayer.addEventListener(Event.PlaybackQueueEnded, async event => {
    const { repeatMode, autoplayRadio, activeTrack, sleepTimerEndAt } =
      usePlayerStore.getState();

    if (sleepTimerEndAt === -1) {
      usePlayerStore.getState().setSleepTimerEndAt(null);
      await TrackPlayer.pause();
      return;
    }

    if (repeatMode === 'track') {
      await TrackPlayer.seekTo(0);
      await TrackPlayer.play();
      return;
    }

    const queue = await TrackPlayer.getQueue();
    const currentIndex =
      typeof event?.track === 'number'
        ? event.track
        : await TrackPlayer.getActiveTrackIndex();

    if (
      currentIndex != null &&
      currentIndex >= 0 &&
      currentIndex < queue.length - 1
    ) {
      const nextIndex = currentIndex + 1;
      const nextTrack = queue[nextIndex];
      if (nextTrack) {
        usePlayerStore.getState().setActiveTrackAndId(nextTrack);
        await TrackPlayer.skip(nextIndex);
        await TrackPlayer.setPlayWhenReady(true);
        await TrackPlayer.play();
        return;
      }
    }

    if (repeatMode === 'queue' && queue.length > 0) {
      usePlayerStore.getState().setActiveTrackAndId(queue[0]);
      await TrackPlayer.skip(0);
      await TrackPlayer.setPlayWhenReady(true);
      await TrackPlayer.play();
      return;
    }

    if (autoplayRadio && activeTrack?.id) {
      const added = await loadRadioSuggestionsForSong(
        String(activeTrack.id),
        8,
      );
      if (added.length > 0) {
        const updatedQueue = await TrackPlayer.getQueue();
        const nextIdx =
          currentIndex != null ? currentIndex + 1 : updatedQueue.length - added.length;
        const nextTrack = updatedQueue[nextIdx];
        if (nextTrack) {
          usePlayerStore.getState().setActiveTrackAndId(nextTrack);
          await TrackPlayer.skip(nextIdx);
          await TrackPlayer.setPlayWhenReady(true);
          await TrackPlayer.play();
        }
      }
    }
  });

  TrackPlayer.addEventListener(
    Event.PlaybackActiveTrackChanged,
    async event => {
      const { sleepTimerEndAt, autoplayRadio, repeatMode } =
        usePlayerStore.getState();
      if (sleepTimerEndAt === -1 && event.lastTrack) {
        usePlayerStore.getState().setSleepTimerEndAt(null);
        await TrackPlayer.pause();
      }

      if (event.track) {
        usePlayerStore.getState().setActiveTrackAndId(event.track);
        const queue = useQueueStore.getState().songsQueue;
        const currIndx = queue.findIndex(
          item => item.id === String(event.track?.id),
        );
        if (currIndx >= 0 && queue[currIndx]) {
          useHistoryStore
            .getState()
            .appendSongHistory(
              [queue[currIndx]],
              useHistoryStore.getState().songHistory.total,
              useHistoryStore.getState().songHistory.lastDoc,
            );
          addSongHistoryToFirebase(queue[currIndx]).catch(() => {});
        }

        if (
          autoplayRadio &&
          repeatMode === 'off' &&
          typeof event.index === 'number' &&
          event.index >= queue.length - 1
        ) {
          loadRadioSuggestionsForSong(String(event.track.id), 8);
        }
      }
    },
  );

  TrackPlayer.addEventListener(Event.RemotePlay, async () => {
    pausedByDuck = false;
    await TrackPlayer.play();
  });

  TrackPlayer.addEventListener(Event.RemotePause, async () => {
    pausedByDuck = false;
    await TrackPlayer.pause();
  });

  TrackPlayer.addEventListener(Event.RemotePlayPause, async () => {
    pausedByDuck = false;
    const { state } = await TrackPlayer.getPlaybackState();
    if (state === State.Playing) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  });

  TrackPlayer.addEventListener(Event.RemoteStop, async () => {
    pausedByDuck = false;
    await TrackPlayer.stop();
  });

  TrackPlayer.addEventListener(Event.RemoteSeek, async event => {
    await TrackPlayer.seekTo(event.position);
  });

  TrackPlayer.addEventListener(Event.RemoteDuck, async event => {
    if (event.permanent === true) {
      pausedByDuck = false;
      await TrackPlayer.pause();
      return;
    }

    if (event.paused) {
      const { state } = await TrackPlayer.getPlaybackState();
      if (state === State.Playing) {
        await TrackPlayer.pause();
        pausedByDuck = true;
      }
    } else {
      if (pausedByDuck) {
        await TrackPlayer.play();
        pausedByDuck = false;
      }
    }
  });

  TrackPlayer.addEventListener(Event.RemotePrevious, async () => {
    await skipToPreviousTrack();
  });

  TrackPlayer.addEventListener(Event.RemoteNext, async () => {
    await skipToNextTrack();
  });
};
