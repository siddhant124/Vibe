/* eslint-disable react-native/no-inline-styles */
import { View, Text, FlatList, Pressable } from 'react-native';
import React from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import { HEIGHT } from '../constants/constantValues';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../styles/ArtistLangBS.styles';
import { RBSheetRef } from '../type/commonType';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { Bars3Icon } from 'react-native-heroicons/solid';
import { usePlayerStore } from '../zustand/playerStore';

const SongsQueueBottomSheet = ({
  songsList,
  songsQueueBSRef,
}: {
  songsList: SongResponseType[];
  songsQueueBSRef: React.RefObject<RBSheetRef | null>;
}) => {
  const { setSongRespData, setShouldAutoPlay } = usePlayerStore();

  const handlePlaySelectedSong = (songItem: SongResponseType) => {
    setSongRespData(songItem);
    setShouldAutoPlay(true);
    // Close the parent sheet after a small delay to avoid conflicts
    setTimeout(() => {
      songsQueueBSRef.current?.close();
    }, 0);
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
        },
        draggableIcon: { backgroundColor: '#666', width: 40, height: 4 },
      }}
      customModalProps={{ animationType: 'fade', statusBarTranslucent: true }}
      customAvoidingViewProps={{ enabled: false }}
    >
      <View style={styles.mainContainer}>
        {/* Title */}
        <View style={styles.artistImageContainer}>
          <ArrowLeftIcon
            size={20}
            color={ColorList.white}
            onPress={() => {
              songsQueueBSRef.current?.close();
            }}
          />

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
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: 'row',
                flex: 1,
                paddingHorizontal: 16,
                gap: 24,
              }}
            >
              <Pressable
                onPress={() => {
                  handlePlaySelectedSong(item);
                }}
                style={({ pressed }) => [
                  {
                    flexDirection: 'row',
                    gap: 5,
                    flex: 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <FastImage
                  source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
                  style={{ ...styles.songImage }}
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
                    {item.artists.primary.map(singer => singer.name).join(', ')}
                  </Text>
                </View>
              </Pressable>
              <Bars3Icon color={ColorList.white} />
            </View>
          )}
          style={{
            marginBottom: 20,
          }}
        />
      </View>
    </RBSheet>
  );
};

export default SongsQueueBottomSheet;
