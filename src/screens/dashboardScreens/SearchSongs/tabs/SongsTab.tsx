import { moderateScale } from "react-native-size-matters";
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
import { decodeHtmlEntities } from '../../../../utils/Utility';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { songsTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';

const SongsTab = ({ searchQuery }: { searchQuery: string }) => {
  const refRBSheet = useRef<RBSheetRef>(null);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();

  const [page, setPage] = useState(1);
  const { songResponse, isLoading, totalSongs, fetchSongs } =
    useFetchSongs(searchQuery);

  // initial fetch + refetch when query changes
  useEffect(() => {
    fetchSongs();
  }, [searchQuery]);

  const loadMore = () => {
    if (isLoading) return;
    if (songResponse.length >= totalSongs) return;
    console.log('current page', page);
    setPage(prev => prev + 1);
    fetchSongs(page + 1);
  };

  if (!isLoading && !songResponse?.length) {
    return (
      <NoSongFoundView
        title={`No Songs Found ${songResponse.length} and ${isLoading}`}
      />
    );
  }

  if (isLoading && songResponse.length === 0) {
    return (
      <View style={styles.initialLoader}>
        <ActivityIndicator color={ColorList.white} size={'large'} />
      </View>
    );
  }

  const handleOpenBottomSheet = (item: SongResponseType) => {
    refRBSheet.current?.open();
    setSelectedSong(item);
  };

  const formatDuration = (duration: number) => {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const renderSongItem: ListRenderItem<SongResponseType> = ({ item }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Song options for ${decodeHtmlEntities(item.name)}`}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => handleOpenBottomSheet(item)}
    >
      <View pointerEvents="none" style={styles.glassSurface} />
      <View pointerEvents="none" style={styles.glassHighlight} />
      <FastImage
        source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {decodeHtmlEntities(item.name)}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {item.artists.primary.map(singer => singer.name).join(', ')}
        </Text>
        <View style={styles.metadataRow}>
          <View style={styles.metadataDetails}>
            {item.language !== '' && (
              <View style={styles.languageBadge}>
                <Text style={styles.languageText}>{item.language}</Text>
              </View>
            )}
            {!!item.album?.name && (
              <Text style={styles.album} numberOfLines={1}>
                {decodeHtmlEntities(item.album.name)}
              </Text>
            )}
            <Text style={styles.duration}>{formatDuration(item.duration)}</Text>
          </View>
        </View>
      </View>
      <View style={styles.optionsIndicator}>
        <ChevronRightIcon size={moderateScale(17)} color="#85858E" />
      </View>
    </Pressable>
  );

  return (
    <View style={styles.flexOne}>
      <FlatList
        nestedScrollEnabled
        data={songResponse}
        style={styles.listContainer}
        keyExtractor={(item, index) => `${item.id.toString()}_${index}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={renderSongItem}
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
