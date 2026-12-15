/* eslint-disable react-hooks/exhaustive-deps */
import {
  Text,
  FlatList,
  Pressable,
  View,
  ActivityIndicator,
  ListRenderItem,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { ListFooter } from '../../../../common/ArtistLanguageBS';
import useFetchSongs from '../../../../hooks/useFetchSongs';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { ColorList } from '../../../../constants/colors';
import { RBSheetRef } from '../../../../type/commonType';
import SongOptionsBottomSheet from '../../../../common/SongOptionsBottomSheet';
import { SongResponseType } from '../../../../type/SearchSongByQueryType';
import { decodeHtmlEntities, getArtistsName, getSongArtworkUrl } from '../../../../utils/Utility';
import { songsTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';
import { EllipsisVerticalIcon } from 'react-native-heroicons/solid';
import { moderateScale } from 'react-native-size-matters';
import { playSongsList } from '../../../../utils/playerService.utils';

const SongsTab = ({ searchQuery }: { searchQuery: string }) => {
  const refRBSheet = useRef<RBSheetRef>(null);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();

  const [page, setPage] = useState(1);
  const { songResponse, isLoading, totalSongs, fetchSongs } =
    useFetchSongs(searchQuery);

  useEffect(() => {
    setPage(1);
    fetchSongs(1);
  }, [searchQuery]);

  const loadMore = () => {
    if (isLoading) return;
    if (songResponse.length >= totalSongs) return;
    setPage(prev => prev + 1);
    fetchSongs(page + 1);
  };

  if (!isLoading && !songResponse?.length) {
    return <NoSongFoundView title="No Songs Found" />;
  }

  if (isLoading && songResponse.length === 0) {
    return (
      <View style={styles.initialLoader}>
        <ActivityIndicator color={ColorList.accent} size="large" />
      </View>
    );
  }

  const handleOpenBottomSheet = (item: SongResponseType) => {
    setSelectedSong(item);
    refRBSheet.current?.open();
  };

  const formatDuration = (duration: number) => {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const renderSongItem: ListRenderItem<SongResponseType> = ({ item, index }) => {
    const artistName = getArtistsName(item.artists);

    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Play ${decodeHtmlEntities(item.name)} by ${artistName}`}
        android_ripple={{ color: 'rgba(255,255,255,0.07)' }}
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={() => playSongsList(songResponse, index, false)}
        onLongPress={() => handleOpenBottomSheet(item)}
      >
        <FastImage
          source={{ uri: getSongArtworkUrl(item.image) }}
          style={styles.image}
        />
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>
            {decodeHtmlEntities(item.name)}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {artistName}
          </Text>
        </View>
        <View style={styles.trailingInfo}>
          <Text style={styles.duration}>{formatDuration(item.duration)}</Text>
          {item.explicitContent && (
            <View style={styles.explicitBadge}>
              <Text style={styles.explicitText}>E</Text>
            </View>
          )}
          <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Options for ${decodeHtmlEntities(item.name)}`}
            onPress={() => handleOpenBottomSheet(item)}
          >
            <EllipsisVerticalIcon
              size={moderateScale(18)}
              color={ColorList.textSecondary}
            />
          </Pressable>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.flexOne}>
      <FlatList
        nestedScrollEnabled
        data={songResponse}
        style={styles.listContainer}
        keyExtractor={(item, index) => `${item.id.toString()}_${index}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: moderateScale(150) },
        ]}
        renderItem={renderSongItem}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews
        ListFooterComponent={() =>
          ListFooter({
            loadMoreSongs: loadMore,
            totalPages: Math.ceil(totalSongs / 10),
            currentPage: page,
            isLoading: isLoading,
          })
        }
      />
      <SongOptionsBottomSheet refRBSheet={refRBSheet} item={selectedSong} />
    </View>
  );
};

export default SongsTab;
