import { moderateScale } from "react-native-size-matters";
import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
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
import { formatSeconds } from '../utils/Utility';
import { styles } from '../styles/ExpandedMusicPlayer.styles';
import useTrackPlayer from '../hooks/useTrackPlayer';
import FastImage from '@d11/react-native-fast-image';
import { usePlayerStore } from '../zustand/playerStore';
import useTrackProgress from '../hooks/useTrackProgress';
import { useQueueStore } from '../zustand/queueStore';

const PlaybackControls = () => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const playButtonSize = Math.max(
    46,
    Math.min(windowWidth * 0.17, windowHeight * 0.1, 65),
  );
  const controlIconSize = Math.max(
    20,
    Math.min(windowWidth * 0.068, windowHeight * 0.06, 26),
  );
  const { isPlaying, togglePlayPause, playNextSong, playPreviousSong } =
    useTrackPlayer();
  const { currentDuration, maxDuration } = useTrackProgress(); // ✅ only this component re-renders on tick
  const { activeTrack } = usePlayerStore();
  const { songsQueue } = useQueueStore();
  const playbackState = usePlaybackState();
  const isFetchingSong =
    playbackState.state === State.Loading ||
    playbackState.state === State.Buffering;
  const [disablePrevButton, setDisablePrevButton] = React.useState(false);
  const [disableNextButton, setDisableNextButton] = React.useState(false);

  useEffect(() => {
    const updateButtonStates = async () => {
      const currentSongIndx = await TrackPlayer.getActiveTrackIndex();
      if(currentSongIndx !== undefined || currentSongIndx != null){
      setDisablePrevButton(currentSongIndx === 0);
      setDisableNextButton(currentSongIndx >= songsQueue.length - 1);
      }
    };
    updateButtonStates();
  }, [activeTrack, songsQueue]);

  const handleSeek = (value: number): void => {
    TrackPlayer.seekTo(value);
  };

  const handlePlayNextOnSongEnd = async () => {
    if (maxDuration === 0 && currentDuration === 0) return;
    if (maxDuration - currentDuration < 1) {
      playNextSong();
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
          marginTop: moderateScale(8),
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
              width: playButtonSize,
              height: playButtonSize,
            }}
          />
        ) : (
          <TouchableOpacity onPress={togglePlayPause}>
            {isPlaying ? (
              <PauseCircleIcon
                size={playButtonSize}
                color={ColorList.white}
              />
            ) : (
              <PlayCircleIcon
                size={playButtonSize}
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
          size={controlIconSize}
          color={ColorList.white}
          opacity={0.5}
        />
      </View>
    </View>
  );
};

export default PlaybackControls;
