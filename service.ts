// service.js
import TrackPlayer, { Event } from 'react-native-track-player';
import { DeviceEventEmitter } from 'react-native';

module.exports = async function () {
  // Basic playback controls
  TrackPlayer.addEventListener(Event.RemotePlay, () => TrackPlayer.play());
  TrackPlayer.addEventListener(Event.RemotePause, () => TrackPlayer.pause());

  // Handle next/previous with queue management
  TrackPlayer.addEventListener(Event.RemoteNext, async () => {
    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    const queue = await TrackPlayer.getQueue();

    if (
      currentIndex &&
      currentIndex !== null &&
      currentIndex < queue.length - 1
    ) {
      console.log('called here 1');
      await TrackPlayer.skipToNext();
    } else {
      // If at end of queue, you can either:
      // 1. Loop back to first track
      // Add feature later
      console.log(
        'If no song in the queue then dont play in loop for the same song',
      );
      // await TrackPlayer.skip(0);
      // 2. Or handle custom logic here
    }
  });

  TrackPlayer.addEventListener(Event.RemotePrevious, async () => {
    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    const queue = await TrackPlayer.getQueue();

    if (currentIndex && currentIndex !== null && currentIndex > 0) {
      console.log('called here 3');
      await TrackPlayer.skipToPrevious();
    } else {
      console.log('called here 4');
      // If at beginning, go to last track
      await TrackPlayer.skip(queue.length - 1);
    }
  });

  // Handle playback queue ended - auto play next
  TrackPlayer.addEventListener(Event.PlaybackQueueEnded, async () => {
    // This fires when current track ends
    const currentIndex = await TrackPlayer.getActiveTrackIndex();
    const queue = await TrackPlayer.getQueue();

    if (
      currentIndex !== null &&
      currentIndex !== undefined &&
      currentIndex < queue.length - 1
    ) {
      // Auto play next track
      await TrackPlayer.skipToNext();
      await TrackPlayer.play();
    } else {
      // Handle end of queue - could loop or stop
      // For looping:
      await TrackPlayer.skip(0);
      await TrackPlayer.play();
    }
  });

  // Handle track change events
  TrackPlayer.addEventListener(
    Event.PlaybackActiveTrackChanged,
    async event => {
      if (event.track) {
        const activeTrack = event.track;
        console.log('Track changed to:', activeTrack);

        // Broadcast the track change to the main app
        DeviceEventEmitter.emit('trackChanged', {
          id: activeTrack.id ?? '',
          url: activeTrack.url ?? '',
          artist: activeTrack.artist ?? '',
          title: activeTrack.title ?? '',
          artwork: activeTrack.artwork ?? '',
        });
      } else {
        console.log('No active track (stopped)');
        DeviceEventEmitter.emit('trackChanged', null);
      }
    },
  );

  // Handle playback state changes
  TrackPlayer.addEventListener(Event.PlaybackState, async event => {
    console.log('Playback state:', event);
  });
};
