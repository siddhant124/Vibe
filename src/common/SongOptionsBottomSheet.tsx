/* eslint-disable react-native/no-inline-styles */
import { View, TouchableOpacity, Text, ScrollView } from 'react-native';
import React from 'react';
import { HeartIcon, PlayIcon, XMarkIcon } from 'react-native-heroicons/outline';
import { HeartIcon as HeartIconSolid } from 'react-native-heroicons/solid';
import RBSheet from 'react-native-raw-bottom-sheet';
import { RBSheetRef } from '../type/commonType';
import FastImage from '@d11/react-native-fast-image';
import SongOptionsView from './SongOptionsView';
import AddToPlayListIcon from '../assets/vectorImages/AddToPlayListIcon';
import AddToQueueIcon from '../assets/vectorImages/AddToQueueIcon';
import { SongResponseType } from '../type/SearchSongByQueryType';
import {
  getArtistsName,
  mapZustandSongRespToTrackPlayer,
} from '../utils/Utility';
import { ColorList } from '../constants/colors';
import { usePlayerStore } from '../zustand/playerStore';
import TrackPlayer, { Track } from 'react-native-track-player';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';

const SongOptionsBottomSheet = ({
  refTrendingSongsBSheet,
  refRBSheet,
  item,
}: {
  refTrendingSongsBSheet?: React.RefObject<RBSheetRef | null>;
  refRBSheet: React.RefObject<RBSheetRef | null>;
  item: SongResponseType | undefined;
}) => {
  const {
    expand,
    setShouldAutoPlay,
    insertSongsInQueue,
    clearSongQueue,
    setActiveTrack,
    appendSongHistory,
    songHistory,
  } = usePlayerStore();

  const handlePlaySong = async () => {
    if (item) {
      const newCurrentTrack: Track = mapZustandSongRespToTrackPlayer([item])[0];
      clearSongQueue();
      setShouldAutoPlay(true);
      insertSongsInQueue(item);
      await TrackPlayer.reset();
      console.log('item: is: : : : ', newCurrentTrack);
      setActiveTrack(newCurrentTrack);
      await TrackPlayer.add(newCurrentTrack);
      await TrackPlayer.play();
      // Close current sheet first
      refRBSheet.current?.close();

      // Close the parent sheet after a small delay to avoid conflicts
      // setTimeout(() => {
      //   refTrendingSongsBSheet && refTrendingSongsBSheet.current?.close();
      // }, 0);

      appendSongHistory([item], songHistory.total, songHistory.lastDoc);
      await addSongHistoryToFirebase(item);
    } else {
      console.log('song not found');
    }
  };
  return (
    <RBSheet
      ref={refRBSheet}
      useNativeDriver={false}
      height={390}
      openDuration={250}
      closeDuration={200}
      closeOnPressMask={true}
      closeOnPressBack={true}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        container: {
          backgroundColor: '#1a1a1a',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          overflow: 'visible',
        },
        draggableIcon: {
          backgroundColor: '#666',
          width: 40,
          height: 4,
        },
      }}
      customModalProps={{
        animationType: 'fade',
        statusBarTranslucent: true,
      }}
      customAvoidingViewProps={{
        enabled: false,
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: -110,
          alignSelf: 'center',
          gap: 10,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            refRBSheet.current?.close();
            // setItem(undefined);
          }}
          style={{
            padding: 8,
            alignSelf: 'center',
            borderRadius: 999,
            backgroundColor: ColorList.gray7,
          }}
        >
          <XMarkIcon size={18} color={ColorList.white} />
        </TouchableOpacity>

        {/* Floating Image */}
        <FastImage
          source={{ uri: item?.image[2]?.url ?? item?.image[0]?.url }}
          resizeMode="cover"
          style={{
            borderColor: '#bbb',
            borderWidth: 1,
            width: 120,
            height: 120,
            borderRadius: 14,
            shadowColor: ColorList.black,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.4,
            shadowRadius: 16,
          }}
        />
      </View>

      <View
        style={{
          gap: 8,
          marginTop: 75,
          marginBottom: 22,
          paddingHorizontal: 16,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            color: ColorList.white,
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: 18,
          }}
        >
          {item?.name?.replaceAll?.('&quot;', '"') ?? 'Unknown Song'}
        </Text>

        <Text
          numberOfLines={2}
          style={{
            color: ColorList.white,
            textAlign: 'center',
            opacity: 0.6,
            justifyContent: 'center',
          }}
        >
          {`${item?.language} - ${item?.album.name} - ${
            item && getArtistsName(item.artists).replaceAll('&quot;', '"')
          }`}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          paddingHorizontal: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        {/* Options */}
        <View
          style={{
            gap: 14,
          }}
        >
          <SongOptionsView
            icon={<PlayIcon color={ColorList.white} />}
            title={'Play'}
            handleOnItemPressed={() => {
              handlePlaySong();
            }}
          />

          <SongOptionsView
            icon={
              false ? (
                <HeartIconSolid color={'red'} />
              ) : (
                <HeartIcon color={ColorList.white} />
              )
            }
            title={false ? 'Liked' : 'Like'}
            handleOnItemPressed={() => {}}
          />

          <SongOptionsView
            icon={<AddToPlayListIcon />}
            title={'Add to Playlist'}
            handleOnItemPressed={() => console.log('calld add to playlist')}
          />

          <SongOptionsView
            icon={
              <View
                style={{
                  transform: [{ rotate: '-180deg' }, { scaleX: -1 }],
                }}
              >
                <AddToQueueIcon />
              </View>
            }
            title={'Play Next'}
            handleOnItemPressed={() => console.log('calld Play Next')}
          />

          <SongOptionsView
            icon={<AddToQueueIcon />}
            title={'Add to Queue'}
            handleOnItemPressed={async () => {
              if (item) {
                insertSongsInQueue(item);
                await TrackPlayer.add(mapZustandSongRespToTrackPlayer([item]));
              }

              refRBSheet.current?.close();
              // setItem(undefined);
            }}
          />
        </View>
      </ScrollView>
    </RBSheet>
  );
};

export default SongOptionsBottomSheet;
