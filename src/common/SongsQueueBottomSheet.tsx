/* eslint-disable react-native/no-inline-styles */
import { View, Text, FlatList, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import { HEIGHT } from '../constants/constantValues';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../styles/ArtistLangBS.styles';
import { RBSheetRef } from '../type/commonType';
import { PlayCircleIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { Bars3Icon, XMarkIcon } from 'react-native-heroicons/solid';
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
}: {
  songsList: SongResponseType[];
  songsQueueBSRef: React.RefObject<RBSheetRef | null>;
}) => {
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
    setTimeout(() => songsQueueBSRef.current?.close(), 0);
  };

  return (
    <RBSheet
      ref={songsQueueBSRef}
      useNativeDriver={false}
      height={HEIGHT * 0.5}
      openDuration={200}
      closeDuration={200}
      closeOnPressMask={true}
      closeOnPressBack={true}
      draggable={true}
      customStyles={{
        wrapper: { backgroundColor: 'rgba(0, 0, 0, 0.7)' },
        container: {
          backgroundColor: '#1c1c1c',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderWidth: 0.3,
          borderTopColor: ColorList.gray2,
          borderLeftColor: ColorList.gray2,
          overflow: 'visible',
        },
        draggableIcon: { backgroundColor: '#666', width: 40, height: 4 },
      }}
      customModalProps={{ animationType: 'fade', statusBarTranslucent: true }}
      customAvoidingViewProps={{ enabled: false }}
    >
      <View style={styles.mainContainer}>
        <Pressable
          onPress={() => {
            songsQueueBSRef.current?.close();
          }}
          style={({ pressed }) => [
            {
              transform: [{ scale: pressed ? 0.97 : 1 }],
              padding: 8,
              alignSelf: 'center',
              borderRadius: 999,
              backgroundColor: ColorList.gray7,
              position: 'absolute',
              top: -70,
              gap: 10,
            },
          ]}
        >
          <XMarkIcon size={18} color={ColorList.white} />
        </Pressable>
        {/* Title */}
        <View style={styles.artistImageContainer}>
          <Text
            style={{
              fontWeight: '700',
              color: ColorList.white,
              marginLeft: 10,
              textAlign: 'center',
              fontSize: 20,
            }}
          >
            {'In Queue'}
          </Text>
        </View>
        <FlatList
          data={songsList ?? []}
          keyExtractor={(item, index) => `${index}_${item.id.toString()}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: 16,
          }}
          renderItem={({ item, index }) => {
            const isCurrent = isCurrentPlaying(item.id, index);
            return (
              <View
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  paddingHorizontal: 16,
                  gap: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: isCurrent ? 1 : 0,
                  borderColor: 'pink',
                  borderRadius: 10,
                  padding: isCurrent ? 8 : 0,
                  marginHorizontal: isCurrent ? 16 : 0,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    gap: 5,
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
                        fontSize: 14,
                        opacity: 0.7,
                        width: '95%',
                      }}
                    >
                      {item.artists.primary
                        .map(singer => singer.name)
                        .join(', ')}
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
                        style={{
                          width: 30,
                          height: 30,
                        }}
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
                      <PlayCircleIcon size={26} color={ColorList.gray4} />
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
                    <PlayCircleIcon size={26} color={ColorList.gray4} />
                  </Pressable>
                )}

                <Bars3Icon size={26} color={ColorList.gray4} />
              </View>
            );
          }}
          style={{}}
        />
      </View>
    </RBSheet>
  );
};

export default SongsQueueBottomSheet;
