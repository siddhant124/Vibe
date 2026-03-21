// service.js
import TrackPlayer, {
  Event,
  State,
  usePlaybackState,
} from 'react-native-track-player';

module.exports = async function () {
  /*
  |--------------------------------------------------------------------------
   | PLAYER CORE EVENTS
   |--------------------------------------------------------------------------
   */

  // Generic player error
  TrackPlayer.addEventListener(Event.PlayerError, event => {
    console.error('PlayerError:', event);
  });

  // Playback state changed (idle, playing, paused, buffering, etc.)
  TrackPlayer.addEventListener(Event.PlaybackState, event => {
    console.log('PlaybackState:', event.state);
  });

  // Playback error
  TrackPlayer.addEventListener(Event.PlaybackError, event => {
    console.error('PlaybackError:', event);
  });

  // Queue finished playing
  TrackPlayer.addEventListener(Event.PlaybackQueueEnded, event => {
    console.log('PlaybackQueueEnded:', event);
  });

  // Active track changed
  TrackPlayer.addEventListener(Event.PlaybackActiveTrackChanged, event => {
    console.log('ActiveTrackChanged:', event);
  });

  // playWhenReady changed
  TrackPlayer.addEventListener(Event.PlaybackPlayWhenReadyChanged, event => {
    console.log('PlayWhenReadyChanged:', event.playWhenReady);
  });

  // Progress updated (requires progressUpdateEventInterval)
  TrackPlayer.addEventListener(Event.PlaybackProgressUpdated, event => {
    console.log('Progress:', event.position);
  });

  // Android playback resumption (Media3)
  TrackPlayer.addEventListener(Event.PlaybackResume, async () => {
    console.log('PlaybackResume (Android)');
    await TrackPlayer.play();
  });

  /*
   |--------------------------------------------------------------------------
   | REMOTE MEDIA CONTROLS
   |--------------------------------------------------------------------------
   */

  TrackPlayer.addEventListener(Event.RemotePlay, async () => {
    await TrackPlayer.play();
  });

  TrackPlayer.addEventListener(Event.RemotePause, async () => {
    await TrackPlayer.pause();
  });

  TrackPlayer.addEventListener(Event.RemotePlayPause, async () => {
    const playbackState = usePlaybackState();
    const isPlaying = playbackState.state === State.Playing;
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  });

  TrackPlayer.addEventListener(Event.RemoteStop, async () => {
    await TrackPlayer.stop();
  });

  TrackPlayer.addEventListener(Event.RemoteNext, async () => {
    await TrackPlayer.skipToNext();
  });

  TrackPlayer.addEventListener(Event.RemotePrevious, async () => {
    await TrackPlayer.skipToPrevious();
  });

  TrackPlayer.addEventListener(Event.RemoteSeek, async event => {
    await TrackPlayer.seekTo(event.position);
  });

  TrackPlayer.addEventListener(Event.RemoteSetRating, async event => {
    console.log('RemoteSetRating:', event.rating);
  });

  TrackPlayer.addEventListener(Event.RemoteDuck, async event => {
    console.log('RemoteDuck:', event);

    if (event.paused) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  });

  /*
   |--------------------------------------------------------------------------
   | ANDROID REMOTE EVENTS
   |--------------------------------------------------------------------------
   */

  TrackPlayer.addEventListener(Event.RemotePlaySearch, async event => {
    console.log('RemotePlaySearch:', event.query);
    // implement search → skip/play logic
  });

  TrackPlayer.addEventListener(Event.RemoteSkip, async event => {
    console.log('RemoteSkip:', event.index);
    await TrackPlayer.skip(event.index);
  });

  /*
   |--------------------------------------------------------------------------
   | METADATA EVENTS
   |--------------------------------------------------------------------------
   */

  TrackPlayer.addEventListener(Event.MetadataChapterReceived, event => {
    console.log('ChapterMetadata:', event);
  });

  TrackPlayer.addEventListener(Event.MetadataTimedReceived, event => {
    console.log('TimedMetadata:', event);
  });

  TrackPlayer.addEventListener(Event.MetadataCommonReceived, event => {
    console.log('CommonMetadata:', event);
  });

  /*
   |--------------------------------------------------------------------------
   | ANDROID CONNECTOR EVENTS
   |--------------------------------------------------------------------------
   */

  TrackPlayer.addEventListener(Event.AndroidConnectorConnected, event => {
    console.log('AndroidConnectorConnected:', event);
  });

  TrackPlayer.addEventListener(Event.AndroidConnectorDisconnected, event => {
    console.log('AndroidConnectorDisconnected:', event);
  });
};
