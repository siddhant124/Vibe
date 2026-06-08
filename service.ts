import TrackPlayer, { Event, State } from 'react-native-track-player';
import {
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

  if (__DEV__) {
    TrackPlayer.addEventListener(Event.PlaybackState, event => {
      console.log('PlaybackState:', event.state);
    });
    TrackPlayer.addEventListener(Event.PlaybackQueueEnded, event => {
      console.log('PlaybackQueueEnded:', event);
    });
  }

  TrackPlayer.addEventListener(
    Event.PlaybackActiveTrackChanged,
    async event => {
      if (__DEV__) {
        console.log('ActiveTrackChanged:', event);
      }

      // event.track is the new track, event.index is its queue index
      if (event.track) {
        usePlayerStore.getState().setActiveTrack(event.track);
        usePlayerStore.getState().setLoadedTrackId(String(event.track.id));
        const queue = useQueueStore.getState().songsQueue;
        const currIndx = queue.findIndex(
          item => item.id === String(event.track?.id),
        );
        console.log('currentINdx: ', currIndx);
        if (currIndx !== null) {
          useHistoryStore
            .getState()
            .appendSongHistory(
              [queue[currIndx]],
              useHistoryStore.getState().songHistory.total,
              useHistoryStore.getState().songHistory.lastDoc,
            );
          await addSongHistoryToFirebase(queue[currIndx]);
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
