/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from 'react';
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
import { formatSeconds, getArtistsImageUrl } from '../../utils/Utility';
import TrackPlayer from 'react-native-track-player';
import useTrackPlayer from '../../hooks/useTrackPlayer';
import ArtistLanguageBS from '../../common/ArtistLanguageBS';
import { RBSheetRef } from '../../type/commonType';
import SongsQueueBottomSheet from '../../common/SongsQueueBottomSheet';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive helpers
export const isSmallDevice = SCREEN_WIDTH < 375;

// Dynamic spacing based on screen size
export const spacing = {
  xs: isSmallDevice ? 4 : 6,
  sm: isSmallDevice ? 6 : 8,
  md: isSmallDevice ? 12 : 16,
  lg: isSmallDevice ? 16 : 20,
  xl: isSmallDevice ? 20 : 24,
  xxl: isSmallDevice ? 24 : 30,
};

// Dynamic sizes
export const sizes = {
  artworkWidth: SCREEN_WIDTH * (isSmallDevice ? 0.65 : 0.7),
  playButtonSize: isSmallDevice ? 60 : 65,
  iconSize: isSmallDevice ? 18 : 20,
  heartIconSize: isSmallDevice ? 20 : 22,
  controlIconSize: isSmallDevice ? 24 : 26,
};

export const ExpandedMusicPlayer = () => {
  const collapse = usePlayerStore(s => s.collapse);
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const insets = useSafeAreaInsets();
  const { songRespData, songsQueue } = usePlayerStore();
  const artistBSref = useRef<RBSheetRef>(null);
  const songsBSRef = useRef<RBSheetRef>(null);

  const [selectedArtistUrl, setSelectedArtistUrl] = useState('');
  const [selectedArtistName, setSelectedArtistName] = useState('');

  const { currentDuration, maxDuration, isPlaying, togglePlayPause } =
    useTrackPlayer();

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

  const handleSeek = (value: number): void => {
    TrackPlayer.seekTo(value);
  };

  const artistData = songRespData
    ? getArtistsImageUrl(songRespData.artists)
    : null;

  const handleShowSongsQueue = () => {
    songsBSRef.current?.open();
  };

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
          <View
            style={{
              gap: spacing.xxl,
              marginTop: spacing.sm,
            }}
          >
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
          <View style={{ marginTop: 10 }}>
            {/* Song Info */}
            <View style={styles.meta}>
              <TextTicker
                duration={15000}
                loop
                bounce={false}
                repeatSpacer={50}
                marqueeDelay={1000}
                style={styles.title}
              >
                {songRespData?.name?.replaceAll?.('&quot;', '"') ?? ''}
              </TextTicker>

              {artistData?.type === 'images' ? (
                <View
                  style={{
                    flexDirection: 'row',
                    gap: 6,
                    alignSelf: 'center',
                    paddingHorizontal: 16,
                  }}
                >
                  {artistData.urls.map((uri, index) => {
                    const artistName = artistData.name[index];
                    return (
                      <Pressable
                        key={uri}
                        style={({ pressed }) => [
                          {
                            transform: [{ scale: pressed ? 0.97 : 1 }],
                          },
                        ]}
                        onPress={() => {
                          setSelectedArtistUrl(uri);
                          setSelectedArtistName(artistName);
                          setTimeout(() => {
                            artistBSref.current?.open();
                          }, 0);
                        }}
                      >
                        <FastImage
                          key={index}
                          source={{ uri }}
                          style={{
                            width: 33,
                            height: 33,
                            borderRadius: 999,
                            borderWidth: 1,
                            borderColor: ColorList.gray2,
                          }}
                        />
                      </Pressable>
                    );
                  })}
                </View>
              ) : (
                <Text numberOfLines={1} style={styles.subtitle}>
                  {artistData?.text}
                </Text>
              )}
            </View>

            {/* Playback Controls */}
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

                <TouchableOpacity>
                  <SkipPreviousTrack opacity={0.5} />
                </TouchableOpacity>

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
            {songsQueue.length > 0 && (
              <Pressable
                onPress={handleShowSongsQueue}
                style={({ pressed }) => [
                  styles.upNextContainer,
                  { transform: [{ scale: pressed ? 0.97 : 1 }] },
                ]}
              >
                <View style={styles.upNext}>
                  <Bars3CenterLeftIcon
                    size={sizes.iconSize}
                    color={ColorList.white}
                  />
                  <Text numberOfLines={1} style={styles.nextLabel}>
                    {songsQueue[0].name}
                  </Text>
                </View>
              </Pressable>
            )}
          </View>
        </View>

        <SongsQueueBottomSheet
          songsList={songsQueue}
          songsQueueBSRef={songsBSRef}
        />
        <ArtistLanguageBS
          bsref={artistBSref}
          searchFor={`top ${selectedArtistName} Songs`}
          bottomSheettitle={selectedArtistName}
          isArtist={true}
          artistImageUrl={selectedArtistUrl}
        />
      </Animated.View>
    </View>
  );
};
