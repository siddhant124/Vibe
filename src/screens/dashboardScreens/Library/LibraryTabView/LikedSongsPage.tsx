import React, { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { moderateScale } from 'react-native-size-matters';
import {
  ArrowPathRoundedSquareIcon,
  EllipsisVerticalIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  PlayIcon,
  XMarkIcon,
} from 'react-native-heroicons/solid';
import { styles as libStyles } from '../../../../styles/LibraryScreen.styles';
import { ColorList } from '../../../../constants/colors';
import { useLibraryStore } from '../../../../zustand/libraryStore';
import { SongResponseType } from '../../../../type/SearchSongByQueryType';
import { RBSheetRef } from '../../../../type/commonType';
import SongOptionsBottomSheet from '../../../../common/SongOptionsBottomSheet';
import {
  decodeHtmlEntities,
  formatSeconds,
  getArtistsName,
  getSongArtworkUrl,
} from '../../../../utils/Utility';
import { playSongsList } from '../../../../utils/playerService.utils';
import { useTabBarScroll } from '../../../../hooks/useTabBarScroll';
import { fbToggleLikedSong } from '../../../../services/firebaseLibraryService';
import { useToast } from 'react-native-toast-notifications';

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: moderateScale(10),
  },
  topActions: {
    paddingHorizontal: moderateScale(16),
    gap: moderateScale(10),
    marginBottom: moderateScale(10),
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(12),
    height: moderateScale(40),
    gap: moderateScale(8),
  },
  searchInput: {
    flex: 1,
    color: ColorList.white,
    fontSize: moderateScale(13),
    paddingVertical: 0,
  },
  playRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  playBtn: {
    flex: 1,
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: '#F5C98B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
  },
  playBtnText: {
    color: '#17120E',
    fontSize: moderateScale(12.5),
    fontWeight: '800',
  },
  shuffleBtn: {
    flex: 1,
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
  },
  shuffleBtnText: {
    color: ColorList.white,
    fontSize: moderateScale(12.5),
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(9),
    gap: moderateScale(12),
  },
  art: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(10),
    backgroundColor: '#222',
  },
  info: {
    flex: 1,
    gap: moderateScale(3),
  },
  title: {
    color: ColorList.white,
    fontSize: moderateScale(13.5),
    fontWeight: '700',
  },
  artist: {
    color: '#A59E9B',
    fontSize: moderateScale(11),
  },
  duration: {
    color: '#8E888B',
    fontSize: moderateScale(10.5),
  },
});

const LikedSongsPage = () => {
  const onScroll = useTabBarScroll();
  const toast = useToast();
  const likedSongs = useLibraryStore(state => state.likedSongs);
  const toggleLikeSong = useLibraryStore(state => state.toggleLikeSong);

  const [filterText, setFilterText] = useState('');
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const songOptionsRef = useRef<RBSheetRef>(null);

  const filteredSongs = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return likedSongs;
    return likedSongs.filter(
      s =>
        decodeHtmlEntities(s.name).toLowerCase().includes(q) ||
        getArtistsName(s.artists).toLowerCase().includes(q),
    );
  }, [likedSongs, filterText]);

  if (likedSongs.length === 0) {
    return (
      <View style={libStyles.emptyCard}>
        <View style={libStyles.emptyIconWrap}>
          <FastImage
            source={require('../../../../assets/images/app_icon_no_bg.png')}
            style={{
              width: moderateScale(42),
              height: moderateScale(42),
              opacity: 0.9,
            } as any}
          />
        </View>
        <Text style={libStyles.emptyTitle}>No liked songs yet</Text>
        <Text style={libStyles.emptySubtitle}>
          Tap the heart on any song and it will appear right here.
        </Text>
      </View>
    );
  }

  return (
    <View style={localStyles.container}>
      <View style={localStyles.topActions}>
        <View style={localStyles.searchBox}>
          <MagnifyingGlassIcon size={moderateScale(17)} color="#9A9497" />
          <TextInput
            value={filterText}
            onChangeText={setFilterText}
            placeholder="Filter liked songs"
            placeholderTextColor="#7D787C"
            style={localStyles.searchInput}
          />
          {!!filterText && (
            <Pressable onPress={() => setFilterText('')} hitSlop={6}>
              <XMarkIcon size={moderateScale(16)} color="#9A9497" />
            </Pressable>
          )}
        </View>

        <View style={localStyles.playRow}>
          <Pressable
            onPress={() => playSongsList(filteredSongs, 0, false)}
            style={localStyles.playBtn}
          >
            <PlayIcon size={moderateScale(17)} color="#17120E" />
            <Text style={localStyles.playBtnText}>Play All</Text>
          </Pressable>
          <Pressable
            onPress={() => playSongsList(filteredSongs, 0, true)}
            style={localStyles.shuffleBtn}
          >
            <ArrowPathRoundedSquareIcon
              size={moderateScale(17)}
              color="#F5C98B"
            />
            <Text style={localStyles.shuffleBtnText}>Shuffle</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filteredSongs}
        keyExtractor={item => item.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: moderateScale(150) }}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() => playSongsList(filteredSongs, index, false)}
            style={({ pressed }) => [
              localStyles.row,
              pressed && { backgroundColor: 'rgba(255,255,255,0.05)' },
            ]}
          >
            <FastImage
              source={{ uri: getSongArtworkUrl(item.image) }}
              style={localStyles.art}
            />
            <View style={localStyles.info}>
              <Text numberOfLines={1} style={localStyles.title}>
                {decodeHtmlEntities(item.name)}
              </Text>
              <Text numberOfLines={1} style={localStyles.artist}>
                {getArtistsName(item.artists)}
              </Text>
            </View>
            <Text style={localStyles.duration}>
              {formatSeconds(item.duration)}
            </Text>
            <Pressable
              hitSlop={8}
              onPress={async () => {
                toggleLikeSong(item);
                toast.show('Removed from Liked Songs', { type: 'normal' });
                await fbToggleLikedSong(item, false);
              }}
            >
              <HeartIcon size={moderateScale(18)} color="#FF5C77" />
            </Pressable>
            <Pressable
              hitSlop={8}
              onPress={() => {
                setSelectedSong(item);
                songOptionsRef.current?.open();
              }}
            >
              <EllipsisVerticalIcon size={moderateScale(18)} color="#9A9497" />
            </Pressable>
          </Pressable>
        )}
      />

      <SongOptionsBottomSheet refRBSheet={songOptionsRef} item={selectedSong} />
    </View>
  );
};

export default LikedSongsPage;
