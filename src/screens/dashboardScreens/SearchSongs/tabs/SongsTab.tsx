/* eslint-disable react-hooks/exhaustive-deps */
import {
  Text,
  FlatList,
  Pressable,
  View,
  StyleSheet,
  ActivityIndicator,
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

  const handleAddPlaylistClicked = () => {
    console.log('clicked add playlist from Songs Tab');
  };

  return (
    <View style={styles.flexOne}>
      <FlatList
        nestedScrollEnabled
        data={songResponse}
        style={styles.listContainer}
        keyExtractor={(item, index) => `${item.id.toString()}_${index}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={() => {
              handleOpenBottomSheet(item);
            }}
            // onPress={() => handleSongPress(item)}
          >
            <FastImage
              source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
              style={styles.image}
            />

            <View style={styles.content}>
              <Text style={styles.title} numberOfLines={1}>
                {item.name.replaceAll('&quot;', '"')}
              </Text>

              <Text style={styles.artist} numberOfLines={1}>
                {item.artists.primary.map(singer => singer.name).join(', ')}
              </Text>

              {item.language !== '' && (
                <View style={styles.languageBadge}>
                  <Text style={styles.languageText}>
                    {item.language.toUpperCase()}
                  </Text>
                </View>
              )}
            </View>
          </Pressable>
        )}
        ListFooterComponent={() =>
          ListFooter({
            loadMoreSongs: loadMore,
            totalPages: Math.ceil(totalSongs / 10),
            currentPage: page,
            isLoading: isLoading,
          })
        }
      />
      <SongOptionsBottomSheet
        // setItem={setSelectedSong}
        refRBSheet={refRBSheet}
        item={selectedSong}
        handleAddToPlaylist={handleAddPlaylistClicked}
      />
    </View>
  );
};

export default SongsTab;

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  listContainer: {
    paddingHorizontal: 16,
  },
  listContent: {
    gap: 16,
  },
  card: {
    backgroundColor: 'rgba(45, 45, 45, 0.95)',
    borderRadius: 20,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#444',
    transform: [{ scale: 1 }],
  },
  cardPressed: {
    backgroundColor: '#333333',
    transform: [{ scale: 0.95 }],
  },
  image: {
    marginRight: 16,
    width: 70,
    height: 70,
    borderRadius: 14,
    resizeMode: 'cover',
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  content: {
    flex: 1,
  },
  title: {
    color: ColorList.white,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  artist: {
    color: '#C4C4C4',
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  album: {
    color: '#888888',
    fontSize: 13,
    fontWeight: '400',
    fontStyle: 'italic',
    letterSpacing: 0.1,
  },
  languageBadge: {
    backgroundColor: 'rgba(103, 126, 234, 0.2)',
    borderColor: 'rgba(103, 126, 234, 0.4)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,

    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
    marginTop: 15,
  },
  languageText: {
    color: '#A5B4FC',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  initialLoader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
