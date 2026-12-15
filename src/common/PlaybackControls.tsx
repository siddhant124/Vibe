import { moderateScale } from 'react-native-size-matters';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import React, { useEffect, useState } from 'react';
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
import { usePlayerStore, PlayerRepeatMode } from '../zustand/playerStore';
import useTrackProgress from '../hooks/useTrackProgress';
import { useQueueStore } from '../zustand/queueStore';
import {
  applyRepeatMode,
  toggleShuffleMode,
} from '../utils/playerService.utils';
import { useToast } from 'react-native-toast-notifications';

const REPEAT_SEQUENCE: PlayerRepeatMode[] = ['off', 'queue', 'track'];

const localStyles = StyleSheet.create({
  modeButton: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeButtonActive: {
    backgroundColor: 'rgba(245, 201, 139, 0.14)',
  },
  activeDot: {
    position: 'absolute',
    bottom: moderateScale(2),
    width: moderateScale(4),
    height: moderateScale(4),
    borderRadius: 2,
    backgroundColor: '#F5C98B',
  },
  repeatOneBadge: {
    position: 'absolute',
    top: moderateScale(3),
    right: moderateScale(3),
    width: moderateScale(13),
    height: moderateScale(13),
    borderRadius: 999,
    backgroundColor: '#F5C98B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  repeatOneText: {
    color: '#111',
    fontSize: moderateScale(8),
    fontWeight: '900',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(6),
  },
  timeText: {
    color: '#FFF',
    opacity: 0.6,
    fontSize: moderateScale(11),
  },
});

const TrackProgressSlider = React.memo(() => {
  const { currentDuration, maxDuration } = useTrackProgress();

  const handleSeek = (value: number): void => {
    TrackPlayer.seekTo(value);
  };

  return (
    <>
      <Slider
        value={currentDuration}
        minimumValue={0}
        maximumValue={maxDuration || 1}
        step={1}
        minimumTrackTintColor="#F5C98B"
        maximumTrackTintColor="rgba(255,255,255,0.25)"
        thumbTintColor="#FFFFFF"
        onSlidingComplete={handleSeek}
      />

      <View style={localStyles.timeRow}>
        <Text style={localStyles.timeText}>
          {formatSeconds(currentDuration)}
        </Text>
        <Text style={localStyles.timeText}>
          {formatSeconds(maxDuration)}
        </Text>
      </View>
    </>
  );
});

const PlaybackControls = () => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const toast = useToast();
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
  const activeTrack = usePlayerStore(s => s.activeTrack);
  const repeatMode = usePlayerStore(s => s.repeatMode);
  const isShuffled = usePlayerStore(s => s.isShuffled);
  const autoplayRadio = usePlayerStore(s => s.autoplayRadio);
  const songsQueue = useQueueStore(s => s.songsQueue);
  const playbackState = usePlaybackState();
  const isFetchingSong =
    playbackState.state === State.Loading ||
    playbackState.state === State.Buffering;
  const [disablePrevButton, setDisablePrevButton] = useState(false);
  const [disableNextButton, setDisableNextButton] = useState(false);

  useEffect(() => {
    const activeId = String(activeTrack?.id ?? '');
    const currentIndex = songsQueue.findIndex(s => s.id === activeId);
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;

    setDisablePrevButton(safeIndex === 0 && songsQueue.length <= 1);
    setDisableNextButton(
      safeIndex >= songsQueue.length - 1 &&
        repeatMode === 'off' &&
        !autoplayRadio,
    );
  }, [activeTrack?.id, songsQueue, repeatMode, autoplayRadio]);

  const handleCycleRepeat = async () => {
    const currentIdx = REPEAT_SEQUENCE.indexOf(repeatMode);
    const nextMode = REPEAT_SEQUENCE[(currentIdx + 1) % REPEAT_SEQUENCE.length];
    await applyRepeatMode(nextMode);
    const label =
      nextMode === 'track'
        ? 'Repeat current song'
        : nextMode === 'queue'
          ? 'Repeat queue'
          : 'Repeat off';
    toast.show(label, { type: 'normal' });
  };

  const handleToggleShuffle = async () => {
    await toggleShuffleMode();
    toast.show(!isShuffled ? 'Shuffle on' : 'Shuffle off', { type: 'normal' });
  };

  return (
    <View style={styles.sliderSection}>
      <TrackProgressSlider />

      <View style={styles.controls}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleToggleShuffle}
          accessibilityRole="button"
          accessibilityLabel="Toggle shuffle"
          style={[
            localStyles.modeButton,
            isShuffled && localStyles.modeButtonActive,
          ]}
        >
          <ShuffleIcon
            color={isShuffled ? '#F5C98B' : ColorList.white}
            opacity={isShuffled ? 1 : 0.65}
          />
          {isShuffled && <View style={localStyles.activeDot} />}
        </TouchableOpacity>

        <TouchableOpacity
          disabled={disablePrevButton}
          activeOpacity={0.6}
          onPress={playPreviousSong}
          accessibilityRole="button"
          accessibilityLabel="Previous song"
        >
          <SkipPreviousTrack opacity={disablePrevButton ? 0.4 : 1} />
        </TouchableOpacity>

        {isFetchingSong ? (
          <FastImage
            source={require('../assets/gifs/loader_gif.gif')}
            style={{
              width: playButtonSize,
              height: playButtonSize,
            } as any}
          />
        ) : (
          <TouchableOpacity
            onPress={togglePlayPause}
            accessibilityRole="button"
            accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
          >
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
          accessibilityRole="button"
          accessibilityLabel="Next song"
        >
          <SkipNextTrack opacity={disableNextButton ? 0.4 : 1} />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleCycleRepeat}
          accessibilityRole="button"
          accessibilityLabel={`Repeat mode: ${repeatMode}`}
          style={[
            localStyles.modeButton,
            repeatMode !== 'off' && localStyles.modeButtonActive,
          ]}
        >
          <ArrowPathRoundedSquareIcon
            size={controlIconSize}
            color={repeatMode !== 'off' ? '#F5C98B' : ColorList.white}
            opacity={repeatMode !== 'off' ? 1 : 0.65}
          />
          {repeatMode === 'track' && (
            <View style={localStyles.repeatOneBadge}>
              <Text style={localStyles.repeatOneText}>1</Text>
            </View>
          )}
          {repeatMode === 'queue' && <View style={localStyles.activeDot} />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PlaybackControls;
