import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { View, Text, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../styles/ArtistLangBS.styles';
import { PlayCircleIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { Bars3Icon } from 'react-native-heroicons/solid';
import { usePlayerStore } from '../zustand/playerStore';
import TrackPlayer, {
  State,
  usePlaybackState,
} from 'react-native-track-player';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';
import { useHistoryStore } from '../zustand/historyStore';
import { useQueueStore } from '../zustand/queueStore';
import { useSearchStore } from '../zustand/searchStore';

const SongsQueueBottomSheet = ({
  songsList,
  songsQueueBSRef,
  topInset = 0,
  onIndexChange,
}: {
  songsList: SongResponseType[];
  songsQueueBSRef: React.RefObject<BottomSheet | null>;
  topInset?: number;
  onIndexChange?: (index: number) => void;
}) => {
  const insets = useSafeAreaInsets();
  const { activeTrack, setActiveTrack } = usePlayerStore();
  const { setShouldAutoPlay } = useSearchStore();
  const { songHistory, appendSongHistory } = useHistoryStore();
  const { songsQueue } = useQueueStore();

  const playbackState = usePlaybackState();
  const isPlaying = playbackState.state === State.Playing;
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(
    null,
  );

  // Update current track index whenever active track changes
  useEffect(() => {
    const updateCurrentIndex = async () => {
      const index = await TrackPlayer.getActiveTrackIndex();
      if (index !== undefined) setCurrentTrackIndex(index);
    };
    updateCurrentIndex();
  }, [activeTrack]);

  const isCurrentPlaying = (songId: string, index: number) => {
    return (
      songsQueue.length > 0 &&
      activeTrack &&
      activeTrack.id === songId &&
      index === currentTrackIndex
    );
  };

  const handlePlaySelectedSong = async (itemId: string) => {
    songsQueueBSRef.current?.snapToIndex(0);
    setShouldAutoPlay(true);
    const trackList = await TrackPlayer.getQueue();
    const trackIndex = trackList.findIndex(t => t.id === itemId);
    if (trackIndex === -1) {
      console.warn('Track not found in TrackPlayer queue');
      return;
    }
    await TrackPlayer.skip(trackIndex);
    setActiveTrack(trackList[trackIndex]);
    appendSongHistory(
      [songsQueue[trackIndex]],
      songHistory.total,
      songHistory.lastDoc,
    );
    await addSongHistoryToFirebase(songsQueue[trackIndex]);
  };

  const activeQueueIndex = songsQueue.findIndex(
    song => song.id === activeTrack?.id,
  );
  const nextSong =
    activeQueueIndex >= 0
      ? songsQueue[activeQueueIndex + 1] ?? songsQueue[0]
      : songsQueue[0];

  return (
    <BottomSheet
      ref={songsQueueBSRef}
      snapPoints={['11%', '50%', '90%']}
      topInset={topInset}
      enableDynamicSizing={false}
      enablePanDownToClose={false}
      enableContentPanningGesture
      enableHandlePanningGesture
      containerStyle={{ zIndex: 100, elevation: 100 }}
      style={{ zIndex: 100, elevation: 100 }}
      onChange={index => {
        if (index === -1) songsQueueBSRef.current?.snapToIndex(0);
        onIndexChange?.(index);
      }}
      backgroundStyle={{
        backgroundColor: '#121116',
        borderTopLeftRadius: moderateScale(28),
        borderTopRightRadius: moderateScale(28),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.16)',
      }}
      handleIndicatorStyle={{
        backgroundColor: 'rgba(255,255,255,0.28)',
        width: moderateScale(44),
      }}
    >
      <BottomSheetFlatList
        data={songsList ?? []}
        keyExtractor={(item, index) => `${index}_${item.id.toString()}`}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <Pressable
            onPress={() => songsQueueBSRef.current?.snapToIndex(1)}
            style={{
              paddingHorizontal: moderateScale(40),
              paddingTop: moderateScale(4),
              paddingBottom: moderateScale(15),
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: moderateScale(14),
              backgroundColor: '#121116',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                flex: 1,
                gap: moderateScale(18),
              }}
            >
              <View
                style={{
                  width: moderateScale(40),
                  height: moderateScale(40),
                  borderRadius: moderateScale(8),
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{ color: '#F3A31A', fontSize: moderateScale(18), fontWeight: '700' }}
                >
                  ♫
                </Text>
              </View>

              <View style={{ flex: 1, maxWidth: '80%', gap: moderateScale(2) }}>
                <Text
                  style={{
                    color: '#F3A31A',
                    fontSize: moderateScale(12),
                    fontWeight: '800',
                    letterSpacing: moderateScale(1.2),
                    marginBottom: moderateScale(2),
                  }}
                >
                  UP NEXT
                </Text>
                <Text
                  numberOfLines={1}
                  style={{
                    color: ColorList.white,
                    fontSize: moderateScale(16),
                    fontWeight: '700',
                  }}
                >
                  {nextSong?.name
                    ? `${nextSong?.name?.replaceAll?.('&quot;', '"')} • ${
                        nextSong?.album?.name
                      }`
                    : 'Open queue'}
                </Text>
              </View>
            </View>
          </Pressable>
        }
        contentContainerStyle={{
          gap: moderateScale(16),
          paddingBottom: insets.bottom + 16,
        }}
        renderItem={({ item, index }) => {
          const isCurrent = isCurrentPlaying(item.id, index);
          return (
            <View
              style={{
                flexDirection: 'row',
                paddingHorizontal: moderateScale(16),
                gap: moderateScale(8),
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: isCurrent ? 1 : 0,
                borderColor: 'pink',
                borderRadius: moderateScale(10),
                padding: isCurrent ? 8 : 0,
                marginHorizontal: isCurrent ? 16 : 0,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  gap: moderateScale(5),
                  flex: 1,
                }}
              >
                <FastImage
                  source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
                  style={styles.songImage}
                  resizeMode="contain"
                />
                <View style={styles.songTextContainer}>
                  <Text numberOfLines={1} style={styles.songName}>
                    {item?.name?.replaceAll?.('&quot;', '"')}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={{
                      color: ColorList.white,
                      fontSize: moderateScale(14),
                      opacity: 0.7,
                      width: '95%',
                    }}
                  >
                    {item.artists.primary.map(singer => singer.name).join(', ')}
                  </Text>
                </View>
              </View>

              {isCurrent ? (
                isPlaying ? (
                  <Pressable
                    onPress={async () => {
                      await TrackPlayer.pause();
                    }}
                    style={({ pressed }) => [
                      { transform: [{ scale: pressed ? 0.97 : 1 }] },
                    ]}
                  >
                    <FastImage
                      source={require('../assets/gifs/sound_wave.gif')}
                      style={styles.songImage}
                    />
                  </Pressable>
                ) : (
                  <Pressable
                    onPress={async () => {
                      await TrackPlayer.play();
                    }}
                    style={({ pressed }) => [
                      { transform: [{ scale: pressed ? 0.97 : 1 }] },
                    ]}
                  >
                    <PlayCircleIcon size={moderateScale(26)} color={ColorList.gray4} />
                  </Pressable>
                )
              ) : (
                <Pressable
                  onPress={() => {
                    handlePlaySelectedSong(item.id);
                  }}
                  style={({ pressed }) => [
                    { transform: [{ scale: pressed ? 0.97 : 1 }] },
                  ]}
                >
                  <PlayCircleIcon size={moderateScale(26)} color={ColorList.gray4} />
                </Pressable>
              )}

              <Bars3Icon size={moderateScale(26)} color={ColorList.gray4} />
            </View>
          );
        }}
      />
    </BottomSheet>
  );
};

export default SongsQueueBottomSheet;
