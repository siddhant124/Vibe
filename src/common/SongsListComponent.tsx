import {
  View,
  Text,
  FlatList,
  Pressable,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import React, { Dispatch, SetStateAction, useCallback, useMemo, useEffect } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../styles/ArtistLangBS.styles';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { ListFooter } from './ArtistLanguageBS';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';

import SongItem from './components/SongItem';

const SongListHeader = ({
  topThreeSongs,
  handleSongSelection,
  totalSongsLength,
}: {
  topThreeSongs: SongResponseType[];
  handleSongSelection(item: SongResponseType): void;
  totalSongsLength: number;
}) => {
  return (
    <View style={styles.headerContainer}>
      {/* Top 3 songs grid */}
      <View style={styles.topGrid}>
        {topThreeSongs?.slice(0, 3).map(song => (
          <Pressable
            onPress={() => {
              handleSongSelection(song);
            }}
            key={song.id}
            style={({ pressed }) => [
              styles.songCard,
              pressed && { transform: [{ scale: 0.97 }] },
            ]}
          >
            <FastImage
              source={{
                uri: song.image[2]?.url ?? song.image[0]?.url,
              }}
              style={styles.songImageBanner}
            />
            <Text style={styles.songTitle} numberOfLines={1}>
              {song.name.replaceAll('&quot;', '"')}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Section title */}
      {totalSongsLength > 3 && (
        <Text style={styles.sectionTitle}>More Like This</Text>
      )}
    </View>
  );
};

const SongsListComponent = ({
  songList = [],
  showHeader = true,
  showFooter = true,
  handleSongSelection,
  loadMore = () => false,
  totalSongs = 0,
  page = 1,
  isLoading = false,
  hasMore,
  showCheckBox = false,
  deleteSongsIndexList = [],
  setDeleteSongIndexList = () => {},
  handleLongPress,
  isLogPressAllowed = false,
  useBottomSheetScrollable = false,
  onScroll,
}: {
  songList: SongResponseType[];
  showHeader?: boolean;
  showFooter?: boolean;
  handleSongSelection(item: SongResponseType): void;
  loadMore?: () => void;
  totalSongs?: number;
  page?: number;
  isLoading?: boolean;
  hasMore?: boolean;
  showCheckBox?: boolean;
  deleteSongsIndexList?: string[];
  setDeleteSongIndexList?: Dispatch<SetStateAction<string[]>>;
  handleLongPress?: (selectedSongId: string) => void;
  isLogPressAllowed?: boolean;
  useBottomSheetScrollable?: boolean;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}) => {
  const renderItem = useCallback(
    ({ item }: { item: SongResponseType }) => (
      <SongItem
        item={item}
        onPress={handleSongSelection}
        showCheckBox={showCheckBox}
        isChecked={deleteSongsIndexList.includes(item.id)}
        deleteIndexList={deleteSongsIndexList}
        setDeleteIndexList={setDeleteSongIndexList}
        handleLongPress={() => {
          if (isLogPressAllowed) {
            handleLongPress && handleLongPress(item.id);
            setDeleteSongIndexList(prev =>
              prev.includes(item.id) ? prev : [...prev, item.id],
            );
          }
        }}
      />
    ),
    [
      handleSongSelection,
      showCheckBox,
      deleteSongsIndexList,
      handleLongPress,
      setDeleteSongIndexList,
    ],
  );

  // Sync internal state with parent component
  useEffect(() => {
    setDeleteSongIndexList(deleteSongsIndexList);
  }, [deleteSongsIndexList, setDeleteSongIndexList]);

  const topThree = useMemo(() => songList.slice(0, 3), [songList]);
  const restSongs = useMemo(
    () => (showHeader ? songList.slice(3) : songList),
    [songList, showHeader],
  );

  const keyExtractor = useCallback(
    (item: SongResponseType) => item.id.toString(),
    [],
  );

  const headerComponent = useMemo(() => {
    if (!showHeader) return <></>;

    return (
      <SongListHeader
        topThreeSongs={topThree}
        handleSongSelection={handleSongSelection}
        totalSongsLength={songList.length}
      />
    );
  }, [showHeader, topThree, handleSongSelection, songList.length]);

  const footerComponent = useMemo(() => {
    if (!showFooter) return <></>;

    return (
      <ListFooter
        loadMoreSongs={loadMore}
        totalPages={Math.ceil(totalSongs / 3)}
        currentPage={page}
        isLoading={isLoading}
        hasMore={hasMore}
      />
    );
  }, [showFooter, loadMore, totalSongs, page, isLoading, hasMore]);

  const ListComponent = useBottomSheetScrollable
    ? BottomSheetFlatList
    : FlatList;

  return (
    <ListComponent
      data={restSongs}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={headerComponent}
      ListFooterComponent={footerComponent}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={25}
      removeClippedSubviews={true}
      onScroll={onScroll}
      scrollEventThrottle={onScroll ? 16 : undefined}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.flatListContent}
    />
  );
};

export default SongsListComponent;
