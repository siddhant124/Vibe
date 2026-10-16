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
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet from '@gorhom/bottom-sheet';
import FastImage from '@d11/react-native-fast-image';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';
import {
  ChevronLeftIcon,
  HeartIcon,
} from 'react-native-heroicons/outline';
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
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from 'react-native-size-matters';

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
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const { activeTrack } = usePlayerStore();
  const { songsQueue } = useQueueStore();
  const queuePeekHeight = windowHeight * 0.11;
  const contentHeight = Math.max(
    0,
    windowHeight -
    insets.top -
    insets.bottom -
    moderateScale(58) -
    queuePeekHeight -
    spacing.sm * 2,
  );
  const artworkSize = Math.min(
    windowWidth * 0.72,
    contentHeight * 0.5,
    windowWidth - spacing.md * 2,
    360,
  );

  console.log('active track is: ', JSON.stringify(activeTrack));
  console.log('rendering...');
  const artistBSref = useRef<RBSheetRef>(null);
  const songsBSRef = useRef<BottomSheet>(null);
  const playlistBSRef = useRef<RBSheetRef>(null);

  const [selectedArtistUrl, setSelectedArtistUrl] = useState('');
  const [selectedArtistName, setSelectedArtistName] = useState('');

  const songsBSIndexRef = useRef(0);
  const [currentSongForPl, setCurrentSongForPl] = useState<SongResponseType>();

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
        if (songsBSIndexRef.current > 0) {
          songsBSRef.current?.snapToIndex(0);
        } else {
          handleCollapse();
        }
        return true;
      },
    );

    return () => backHandler.remove();
  }, []);

  const artistData = activeTrack
    ? getArtistsImageUrl(activeTrack.artistFromAPI)
    : null;

  const handleAddPlaylistClicked = async () => {
    console.log("calleddddddd add ti ")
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
        {activeTrack?.artwork && (
          <FastImage
            source={{ uri: activeTrack.artwork }}
            resizeMode="cover"
            style={styles.backgroundArtwork}
            pointerEvents="none"
          />
        )}
        <LinearGradient
          colors={[
            'rgba(15,11,13,0.62)',
            'rgba(12,10,13,0.76)',
            '#080809',
          ]}
          locations={[0, 0.42, 1]}
          style={styles.backgroundGradient}
          pointerEvents="none"
        />

          <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
            <View style={styles.headerRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close player"
                onPress={handleCollapse}
                style={({ pressed }) => [
                  styles.headerAction,
                  pressed && styles.headerActionPressed,
                ]}
              >
                <ChevronLeftIcon
                  size={moderateScale(22)}
                  color={ColorList.white}
                />
              </Pressable>
              <View style={styles.headerCopy}>
                <Text numberOfLines={1} style={styles.headerEyebrow}>
                  NOW PLAYING
                </Text>
                <Text style={styles.headerAlbum} numberOfLines={1}>
                  {decodeHtmlEntities(activeTrack?.album ?? 'Your library')}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Like Button"
                style={({ pressed }) => [
                  styles.headerAction,
                  pressed && styles.headerActionPressed,
                ]}
              >
                <HeartIcon
                  size={moderateScale(22)}
                  color={ColorList.white}
                />
              </Pressable>
            </View>
          </View>

        <View
          style={[
            styles.content,
            {
              gap: Math.max(spacing.sm, Math.min(windowHeight * 0.025, spacing.xxl)),
              paddingBottom:
                queuePeekHeight + insets.bottom + spacing.sm,
            },
          ]}
        >
          <View style={styles.topSection}>
            <View
              style={[
                styles.artworkStage,
                { width: artworkSize, height: artworkSize },
              ]}
            >
              <FastImage
                source={{
                  uri: activeTrack?.artwork ?? '',
                }}
                resizeMode="cover"
                style={styles.artwork}
              />
            </View>

            <LikeShareDownloadComponent
              songName={activeTrack?.title ?? ''}
              songId={activeTrack?.id ?? ''}
              album={activeTrack?.album ?? ''}
              handleAddPlaylistClicked={handleAddPlaylistClicked}
            />
          </View>

          <View style={styles.playerSection}>
            <View style={styles.meta}>
              <TextTicker
                scroll
                loop
                duration={15000}
                bounce={false}
                repeatSpacer={50}
                marqueeDelay={1000}
                style={styles.title}
              >
                {decodeHtmlEntities(activeTrack?.title ?? '')}
              </TextTicker>

              {artistData?.type === 'images' ? (
                <View style={styles.artistRow}>
                  {artistData.urls.map((uri, index) => {
                    const artistName = artistData.name[index];
                    return (
                      <Pressable
                        key={uri}
                        style={({ pressed }) => [
                          styles.artistButton,
                          { transform: [{ scale: pressed ? 0.97 : 1 }] },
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
                          style={styles.artistImage}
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

            <PlaybackControls />
          </View>
        </View>

        <SongsQueueBottomSheet
          songsList={songsQueue}
          songsQueueBSRef={songsBSRef}
          topInset={insets.top + moderateScale(72)}
          onIndexChange={index => { songsBSIndexRef.current = index; }}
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
