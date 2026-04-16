import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import Slider from '@react-native-community/slider';
import {
  PauseCircleIcon,
  PlayCircleIcon,
  ArrowPathRoundedSquareIcon,
} from 'react-native-heroicons/solid';
import TrackPlayer, {
  State,
  usePlaybackState,
} from 'react-native-track-player';
import ShuffleIcon from '../assets/vectorImages/ShuffleIcon';
import SkipNextTrack from '../assets/vectorImages/SkipNextTrack';
import SkipPreviousTrack from '../assets/vectorImages/SkipPreviousTrack';
import { ColorList } from '../constants/colors';
import { sizes } from '../screens/dashboardScreens/ExpandedMusicPlayer';
import { formatSeconds } from '../utils/Utility';
import { styles } from '../styles/ExpandedMusicPlayer.styles';
import useTrackPlayer from '../hooks/useTrackPlayer';
import FastImage from '@d11/react-native-fast-image';
import { usePlayerStore } from '../zustand/playerStore';
import useTrackProgress from '../hooks/useTrackProgress';

const PlaybackControls = () => {
  const {
    isPlaying,
    togglePlayPause,
    playNextSong,
    playPreviousSong
  } = useTrackPlayer();
    const { currentDuration, maxDuration } = useTrackProgress(); // ✅ only this component re-renders on tick
  const { activeTrack, songsQueue, setActiveTrack } = usePlayerStore();
  const playbackState = usePlaybackState();
  const isFetchingSong =
    playbackState.state === State.Loading ||
    playbackState.state === State.Buffering;
  const [disablePrevButton, setDisablePrevButton] = React.useState(false);
  const [disableNextButton, setDisableNextButton] = React.useState(false);

  useEffect(() => {
    const updateButtonStates = async () => {
      const currentSongIndx = await TrackPlayer.getActiveTrackIndex();
      setDisablePrevButton(currentSongIndx === 0);
      setDisableNextButton(currentSongIndx === songsQueue.length - 1);
    };
    updateButtonStates();
  }, [activeTrack, songsQueue]);

  const handleSeek = (value: number): void => {
    TrackPlayer.seekTo(value);
  };

  const handlePlayNextOnSongEnd = async () => {
    if (maxDuration === 0 && currentDuration === 0) return;
    if (maxDuration - currentDuration < 2) {
      await TrackPlayer.skipToNext();
      await TrackPlayer.getActiveTrack().then(
        songDetails => songDetails && setActiveTrack(songDetails),
      );
      await TrackPlayer.play();
    }
  };

  useEffect(() => {
    handlePlayNextOnSongEnd();
  }, [currentDuration, maxDuration]);

  return (
    <View style={styles.sliderSection}>
      <Slider
        value={currentDuration}
        minimumValue={0}
        maximumValue={maxDuration || 1}
        step={1}
        minimumTrackTintColor="white"
        maximumTrackTintColor="rgba(255,255,255,0.29)"
        thumbTintColor="white"
        onSlidingComplete={handleSeek}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 8,
        }}
      >
        <Text style={{ color: '#FFF', opacity: 0.5 }}>
          {formatSeconds(currentDuration)}
        </Text>
        <Text style={{ color: '#FFF', opacity: 0.5 }}>
          {formatSeconds(maxDuration)}
        </Text>
      </View>
      <View style={styles.controls}>
        <TouchableOpacity disabled>
          <ShuffleIcon opacity={0.5} />
        </TouchableOpacity>

        <TouchableOpacity
          disabled={disablePrevButton}
          activeOpacity={0.6}
          onPress={playPreviousSong}
        >
          <SkipPreviousTrack opacity={disablePrevButton ? 0.5 : 1} />
        </TouchableOpacity>

        {isFetchingSong ? (
          <FastImage
            source={require('../assets/gifs/loader_gif.gif')}
            style={{
              width: sizes.playButtonSize,
              height: sizes.playButtonSize,
            }}
          />
        ) : (
          <TouchableOpacity onPress={togglePlayPause}>
            {isPlaying ? (
              <PauseCircleIcon
                size={sizes.playButtonSize}
                color={ColorList.white}
              />
            ) : (
              <PlayCircleIcon
                size={sizes.playButtonSize}
                color={ColorList.white}
              />
            )}
          </TouchableOpacity>
        )}

        <TouchableOpacity
          disabled={disableNextButton}
          activeOpacity={0.6}
          onPress={playNextSong}
        >
          <SkipNextTrack opacity={disableNextButton ? 0.5 : 1} />
        </TouchableOpacity>

        <ArrowPathRoundedSquareIcon
          size={sizes.controlIconSize}
          color={ColorList.white}
          opacity={0.5}
        />
      </View>
    </View>
  );
};

export default PlaybackControls;
