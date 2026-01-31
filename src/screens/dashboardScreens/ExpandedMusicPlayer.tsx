/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  Dimensions,
  StyleSheet,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';
import Slider from '@react-native-community/slider';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';
import {
  ArrowDownTrayIcon,
  Bars3CenterLeftIcon,
  ChevronLeftIcon,
  HeartIcon,
  ShareIcon,
} from 'react-native-heroicons/outline';

import {
  PlayCircleIcon,
  PauseCircleIcon,
  ArrowPathRoundedSquareIcon,
} from 'react-native-heroicons/solid';
import TextTicker from 'react-native-text-ticker';
import SkipNextTrack from '../../assets/vectorImages/SkipNextTrack';
import SkipPreviousTrack from '../../assets/vectorImages/SkipPreviousTrack';
import ShuffleIcon from '../../assets/vectorImages/ShuffleIcon';
import { styles } from '../../styles/ExpandedMusicPlayer.styles';
import { getArtistsName } from '../../utils/Utility';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive helpers
export const isSmallDevice = SCREEN_WIDTH < 375;

// Dynamic spacing based on screen size
export const spacing = {
  xs: isSmallDevice ? 4 : 6,
  sm: isSmallDevice ? 8 : 12,
  md: isSmallDevice ? 12 : 16,
  lg: isSmallDevice ? 16 : 20,
  xl: isSmallDevice ? 20 : 24,
  xxl: isSmallDevice ? 24 : 30,
};

// Dynamic sizes
export const sizes = {
  artworkWidth: SCREEN_WIDTH * (isSmallDevice ? 0.8 : 0.85),
  playButtonSize: isSmallDevice ? 60 : 65,
  iconSize: isSmallDevice ? 18 : 20,
  heartIconSize: isSmallDevice ? 20 : 22,
  controlIconSize: isSmallDevice ? 24 : 26,
};

export const ExpandedMusicPlayer = () => {
  const collapse = usePlayerStore(s => s.collapse);
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const insets = useSafeAreaInsets();
  const { songRespData } = usePlayerStore();

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCollapse = () => {
    console.log('first: close ');
    Animated.timing(translateY, {
      toValue: SCREEN_HEIGHT,
      duration: 300,
      useNativeDriver: true,
    }).start(() => collapse());
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        handleCollapse();
        return true;
      },
    );

    return () => backHandler.remove();
  }, []);

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[styles.container, { transform: [{ translateY }] }]}
      >
        {/* Header */}
        <View style={{ paddingTop: insets.top }}>
          <Pressable onPress={handleCollapse} style={styles.close}>
            <ChevronLeftIcon color={ColorList.white} />
          </Pressable>
        </View>

        {/* Main content */}
        <View style={styles.content}>
          {/* Top Section: Artwork + Actions */}
          <View style={{ gap: spacing.xxl, marginTop: spacing.sm }}>
            <FastImage
              source={{
                uri: songRespData?.image[2]?.url ?? songRespData?.image[0]?.url,
              }}
              style={styles.artwork}
            />

            <View style={styles.actionsWrapper}>
              <View style={styles.actionsPill}>
                <TouchableOpacity activeOpacity={0.7}>
                  <HeartIcon
                    size={sizes.heartIconSize}
                    color={ColorList.white}
                  />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7}>
                  <ShareIcon size={sizes.iconSize} color={ColorList.white} />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7}>
                  <ArrowDownTrayIcon color={ColorList.white} size={24} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Bottom Section: Metadata + Controls + Queue */}
          <View style={{ gap: spacing.xxl }}>
            {/* Song Info */}
            <View style={styles.meta}>
              <TextTicker
                duration={9000}
                loop
                bounce={false}
                repeatSpacer={50}
                marqueeDelay={1000}
                style={styles.title}
              >
                {songRespData?.name?.replaceAll?.('&quot;', '"') ?? ''}
              </TextTicker>

              <Text numberOfLines={1} style={styles.subtitle}>
                {songRespData && getArtistsName(songRespData?.artists)}
              </Text>
            </View>

            {/* Playback Controls */}
            <View style={styles.sliderSection}>
              <Slider
                minimumValue={0}
                maximumValue={5}
                step={1}
                minimumTrackTintColor="white"
                maximumTrackTintColor="rgba(255,255,255,0.29)"
                thumbTintColor="white"
              />

              <View style={styles.controls}>
                <TouchableOpacity disabled>
                  <ShuffleIcon opacity={0.5} />
                </TouchableOpacity>

                <TouchableOpacity>
                  <SkipPreviousTrack opacity={0.5} />
                </TouchableOpacity>

                {true ? (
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

                <TouchableOpacity>
                  <SkipNextTrack opacity={0.5} />
                </TouchableOpacity>

                <ArrowPathRoundedSquareIcon
                  size={sizes.controlIconSize}
                  color={ColorList.white}
                  opacity={0.5}
                />
              </View>
            </View>

            {/* Up Next Queue */}
            <View style={[styles.upNextContainer]}>
              <View style={styles.upNext}>
                <Text numberOfLines={1} style={styles.upNextText}>
                  <Text style={styles.nextLabel}>Next: </Text>
                  Shri Parasnath Chalisa
                </Text>
              </View>

              <View style={styles.queueButton}>
                <Bars3CenterLeftIcon
                  size={sizes.iconSize}
                  color={ColorList.white}
                />
              </View>
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};
