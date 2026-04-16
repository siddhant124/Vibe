import TrackPlayer, { Event, State } from 'react-native-track-player';
import { skipToNextTrack, skipToPreviousTrack } from './src/utils/playerService.utils';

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
    TrackPlayer.addEventListener(Event.PlaybackActiveTrackChanged, event => {
      console.log('ActiveTrackChanged:', event);
    });
  }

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