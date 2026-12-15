import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';
import FastImage from '@d11/react-native-fast-image';
import {
  ForwardIcon,
  PauseIcon,
  PlayIcon,
} from 'react-native-heroicons/solid';
import TextTicker from 'react-native-text-ticker';
import useTrackPlayer from '../../hooks/useTrackPlayer';
import useTrackProgress from '../../hooks/useTrackProgress';
import { decodeHtmlEntities } from '../../utils/Utility';
import { moderateScale } from 'react-native-size-matters';

const MiniProgressBar = React.memo(() => {
  const { currentDuration, maxDuration } = useTrackProgress();
  const progressRatio =
    maxDuration > 0 ? Math.min(1, Math.max(0, currentDuration / maxDuration)) : 0;

  return (
    <View style={styles.progressTrack}>
      <View
        style={[
          styles.progressFill,
          { width: `${Math.round(progressRatio * 100)}%` as any },
        ]}
      />
    </View>
  );
});

export const CollapsedMusicPlayer = () => {
  const expand = usePlayerStore(s => s.expand);
  const activeTrack = usePlayerStore(s => s.activeTrack);
  const { isPlaying, togglePlayPause, playNextSong } = useTrackPlayer();
  if (!activeTrack) return null;

  return (
    <Pressable
      onPress={expand}
      style={styles.container}
    >
      <View style={styles.songContainer}>
        <FastImage
          source={{
            uri: activeTrack?.artwork,
          }}
          style={styles.albumArt}
        />
        <View style={styles.textContainer}>
          <TextTicker
            duration={9000}
            loop
            bounce={false}
            repeatSpacer={50}
            marqueeDelay={1000}
            style={styles.songTitle}
          >
            {decodeHtmlEntities(activeTrack?.title ?? '')}
          </TextTicker>

          <Text numberOfLines={1} style={styles.artistName}>
            {decodeHtmlEntities(activeTrack?.artist ?? '')}
          </Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={togglePlayPause}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
          style={styles.playBtn}
        >
          {isPlaying ? (
            <PauseIcon color={ColorList.accentText} size={moderateScale(17)} />
          ) : (
            <PlayIcon color={ColorList.accentText} size={moderateScale(17)} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={playNextSong}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Next song"
          style={styles.nextBtn}
        >
          <ForwardIcon color={ColorList.textPrimary} size={moderateScale(17)} />
        </TouchableOpacity>
      </View>

      <MiniProgressBar />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: moderateScale(58),
    backgroundColor: ColorList.surfaceElevated,
    justifyContent: 'center',
    paddingHorizontal: moderateScale(10),
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    borderRadius: moderateScale(18),
    overflow: 'hidden',
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: moderateScale(6) },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  songContainer: {
    flexDirection: 'row',
    gap: moderateScale(10),
    alignItems: 'center',
  },
  albumArt: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(10),
    backgroundColor: ColorList.surface,
  },
  textContainer: {
    flex: 1,
  },
  songTitle: {
    color: ColorList.textPrimary,
    fontWeight: '700',
    fontSize: moderateScale(12.5),
  },
  artistName: {
    color: ColorList.textSecondary,
    fontWeight: '400',
    fontSize: moderateScale(10.5),
    marginTop: moderateScale(1),
  },
  playBtn: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    position: 'absolute',
    left: moderateScale(10),
    right: moderateScale(10),
    bottom: 0,
    height: moderateScale(2),
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 99,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: ColorList.accent,
  },
});
