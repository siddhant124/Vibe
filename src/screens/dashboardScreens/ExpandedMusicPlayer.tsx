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
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';
import { ChevronLeftIcon } from 'react-native-heroicons/outline';
import { ChevronDoubleUpIcon } from 'react-native-heroicons/solid';
import TextTicker from 'react-native-text-ticker';
import { styles } from '../../styles/ExpandedMusicPlayer.styles';
import { decodeHtmlEntities, getArtistsImageUrl } from '../../utils/Utility';
import ArtistLanguageBS from '../../common/ArtistLanguageBS';
import { RBSheetRef } from '../../type/commonType';
import SongsQueueBottomSheet from '../../common/SongsQueueBottomSheet';
import PlaybackControls from '../../common/PlaybackControls';
import { useQueueStore } from '../../zustand/queueStore';
import LikeShareDownloadComponent from '../../common/components/LikeShareDownloadComponent';
import { SongResponseType } from '../../type/SearchSongByQueryType';
import SongOptionsBottomSheet from '../../common/SongOptionsBottomSheet';
import { getSongById } from '../../services/songsService';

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
  const translateYUpNextArrow = useRef(new Animated.Value(0)).current;

  const insets = useSafeAreaInsets();
  const { activeTrack } = usePlayerStore();
  const { songsQueue } = useQueueStore();

  console.log('active track is: ', JSON.stringify(activeTrack));
  console.log('rendering...');
  const artistBSref = useRef<RBSheetRef>(null);
  const songsBSRef = useRef<RBSheetRef>(null);
  const playlistBSRef = useRef<RBSheetRef>(null);

  const [selectedArtistUrl, setSelectedArtistUrl] = useState('');
  const [selectedArtistName, setSelectedArtistName] = useState('');

  const [currentSongForPl, setCurrentSongForPl] = useState<SongResponseType>();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateYUpNextArrow, {
          toValue: -5, // move up
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(translateYUpNextArrow, {
          toValue: 0, // move down
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [translateYUpNextArrow]);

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

  const artistData = activeTrack
    ? getArtistsImageUrl(activeTrack.artistFromAPI)
    : null;

  const handleShowSongsQueue = () => {
    songsBSRef.current?.open();
  };

  const handleAddPlaylistClicked = async () => {
    const songDetails: SongResponseType[] = await getSongById(
      activeTrack?.id ?? '',
    );
    setCurrentSongForPl(songDetails[0]);
    playlistBSRef.current?.open();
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
                uri: activeTrack?.artwork ?? '',
              }}
              style={styles.artwork}
            />

            <LikeShareDownloadComponent
              songName={activeTrack?.title ?? ''}
              songId={activeTrack?.id ?? ''}
              album={activeTrack?.album ?? ''}
              handleAddPlaylistClicked={handleAddPlaylistClicked}
            />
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
                {decodeHtmlEntities(activeTrack?.title ?? '')}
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
                  {decodeHtmlEntities(activeTrack?.artist ?? '')}
                </Text>
              )}
            </View>

            {/* Playback Controls */}
            <PlaybackControls />

            {/* Up Next Queue */}
            {songsQueue.length > 0 && (
              <Pressable
                onPress={handleShowSongsQueue}
                style={({ pressed }) => [
                  {
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                    alignSelf: 'center',
                    marginTop: 14,
                    alignItems: 'center',
                    marginBottom: 8,
                  },
                ]}
              >
                <Animated.View
                  style={{ transform: [{ translateY: translateYUpNextArrow }] }}
                >
                  <ChevronDoubleUpIcon size={18} color={'#FFF'} />
                </Animated.View>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: '#FFF',
                  }}
                >
                  Up Next
                </Text>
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

        <SongOptionsBottomSheet
          refRBSheet={playlistBSRef}
          item={currentSongForPl}
          showPlaylistDirectly={true}
        />
      </Animated.View>
    </View>
  );
};
