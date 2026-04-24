import { View, Text, FlatList, Pressable } from 'react-native';
import React, { Dispatch, SetStateAction, useCallback, useMemo, useState, useEffect } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../styles/ArtistLangBS.styles';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { ListFooter } from './ArtistLanguageBS';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

const SongItem = React.memo(
  ({
    item,
    onPress,
    index,
    showCheckBox,
    isChecked,
    setDeleteIndexList,
  }: {
    item: SongResponseType;
    onPress: (item: SongResponseType) => void;
    index: number;
    showCheckBox: boolean;
    isChecked: boolean;
    setDeleteIndexList: Dispatch<SetStateAction<string[]>>;
  }) => {
    const imageUri = item.image?.[2]?.url ?? item.image?.[0]?.url;
    const songName =
      item?.name?.replaceAll?.('&quot;', '"') || 'Unknown Song';
    const artistNames = item.artists.primary.map(a => a.name).join(', ');

    const handleCheckPress = (checked: boolean) => {
      if (checked) {
        setDeleteIndexList(prev => [...prev, item.id]);
      } else {
        setDeleteIndexList(prev => prev.filter(i => i !== item.id));
      }
    };

    return (
      <Pressable
        onPress={() => onPress(item)}
        style={({ pressed }) => [
          styles.songItemContainer,
          { transform: [{ scale: pressed ? 0.97 : 1 }] },
        ]}
      >
        {showCheckBox && (
          <BouncyCheckbox
            isChecked={isChecked}
            iconImageStyle={{
              tintColor: 'black',
            }}
            size={20}
            fillColor="#ffffffc4"
            unFillColor="#000"
            iconStyle={{ borderColor: 'red' }}
            innerIconStyle={{ borderWidth: 2 }}
            onPress={handleCheckPress}
          />
        )}
        <FastImage source={{ uri: imageUri }} style={styles.songImage} />
        <View style={styles.songTextContainer}>
          <Text numberOfLines={1} style={styles.songName}>
            {songName}
          </Text>
          <Text numberOfLines={1} style={styles.songArtist}>
            {artistNames}
          </Text>
        </View>
      </Pressable>
    );
  },
);

SongItem.displayName = 'SongItem';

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
  showCheckBox = false,
  deleteSongsIndexList = [],
  setDeleteSongIndexList = () => {},
}: {
  songList: SongResponseType[];
  showHeader?: boolean;
  showFooter?: boolean;
  handleSongSelection(item: SongResponseType): void;
  loadMore?: () => void;
  totalSongs?: number;
  page?: number;
  isLoading?: boolean;
  showCheckBox?: boolean;
  deleteSongsIndexList?: string[];
  setDeleteSongIndexList?: Dispatch<SetStateAction<string[]>>;
}) => {
  const renderItem = useCallback(
    ({ item, index }: { item: SongResponseType; index: number }) => (
      <SongItem
        item={item}
        onPress={handleSongSelection}
        index={index}
        showCheckBox={showCheckBox}
        isChecked={deleteSongsIndexList.includes(item.id)}
        setDeleteIndexList={setDeleteSongIndexList}
      />
    ),
    [handleSongSelection, showCheckBox, deleteSongsIndexList],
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
    if (!showHeader) return null;

    return (
      <SongListHeader
        topThreeSongs={topThree}
        handleSongSelection={handleSongSelection}
        totalSongsLength={songList.length}
      />
    );
  }, [showHeader, topThree, handleSongSelection, songList.length]);

  const footerComponent = useMemo(() => {
    if (!showFooter) return null;

    
    return (
      <ListFooter
        loadMoreSongs={loadMore}
        totalPages={Math.ceil(totalSongs / 3)}
        currentPage={page}
        isLoading={isLoading}
      />
    );
  }, [showFooter, loadMore, totalSongs, page, isLoading]);

  return (
    <FlatList
      data={restSongs}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={headerComponent}
      ListFooterComponent={footerComponent}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={5}
      removeClippedSubviews={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.flatListContent}
    />
  );
};

export default SongsListComponent;
