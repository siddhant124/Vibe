/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import { HEIGHT } from '../constants/constantValues';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../styles/ArtistLangBS.styles';
import { RBSheetRef } from '../type/commonType';
import useFetchSongs from '../hooks/useFetchSongs';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { SongResponseType } from '../type/SearchSongByQueryType';
import SongOptionsBottomSheet from './SongOptionsBottomSheet';

export const ListFooter = ({
  loadMoreSongs,
  totalPages,
  currentPage,
  isLoading,
}: {
  loadMoreSongs: () => void;
  totalPages: number;
  currentPage: number;
  isLoading: boolean;
}) => {
  if (currentPage === totalPages) {
    return;
  }
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={ColorList.white} size={'large'} />
      </View>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.65}
      onPress={loadMoreSongs}
      style={styles.loadMoreButton}
    >
      <Text style={styles.loadMoreText}>Load More</Text>
    </TouchableOpacity>
  );
};

const ArtistLanguageBS = ({
  bsref,
  isArtist = false,
  artistImageUrl = '',
  searchFor,
  bottomSheettitle,
  startPage = 1,
  callAPI = true,
  setMoreBtnClickedFromHome = () => false,
}: {
  bsref: React.RefObject<RBSheetRef | null>;
  isArtist?: boolean;
  artistImageUrl?: string;
  searchFor: string;
  bottomSheettitle: string;
  startPage?: number;
  callAPI?: boolean;
  setMoreBtnClickedFromHome?: Dispatch<SetStateAction<boolean>>;
}) => {
  const refRBSheet = useRef<RBSheetRef>(null);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();

  const [page, setPage] = useState(startPage);
  const { songResponse, isLoading, totalSongs, fetchSongs } =
    useFetchSongs(searchFor);

  // initial fetch + refetch when query changes
  useEffect(() => {
    if (callAPI) searchFor.length > 0 && fetchSongs(startPage);
  }, [searchFor, callAPI]);

  const loadMore = () => {
    if (isLoading) return;
    if (songResponse.length >= totalSongs) return;
    setPage(prev => prev + 1);
    fetchSongs(page + 1);
  };

  function handleSongSelection(item: SongResponseType) {
    refRBSheet.current?.open();
    setSelectedSong(item);
  }

  return (
    <RBSheet
      ref={bsref}
      useNativeDriver={false}
      height={HEIGHT * 0.9}
      onClose={() => {
        setPage(1);
        setMoreBtnClickedFromHome(false);
      }}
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
        {isArtist ? (
          <View style={styles.artistImageContainer}>
            <ArrowLeftIcon
              size={20}
              color={ColorList.white}
              onPress={() => {
                bsref.current?.close();
              }}
            />
            <FastImage
              source={{
                uri: artistImageUrl,
              }}
              style={styles.artistImage}
            />
            <Text style={styles.artistTitle}>{bottomSheettitle}</Text>
          </View>
        ) : (
          <View style={[styles.artistImageContainer, { paddingBottom: 0 }]}>
            <ArrowLeftIcon
              size={20}
              color={ColorList.white}
              onPress={() => {
                bsref.current?.close();
                setMoreBtnClickedFromHome(false);
              }}
            />
            <Text style={styles.languageTitle}>{bottomSheettitle}</Text>
          </View>
        )}

        <FlatList
          data={songResponse?.slice(3) ?? []}
          keyExtractor={(item, index) => `${index}_${item.id.toString()}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              {/* Top 3 songs grid */}
              <View style={styles.topGrid}>
                {songResponse?.slice(0, 3).map(song => (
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
              {songResponse && songResponse?.length > 3 && (
                <Text style={styles.sectionTitle}>More Like This</Text>
              )}
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                handleSongSelection(item);
              }}
              style={({ pressed }) => [
                styles.songItemContainer,
                {
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
            >
              <FastImage
                source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
                style={styles.songImage}
              />
              <View style={styles.songTextContainer}>
                <Text numberOfLines={1} style={styles.songName}>
                  {item?.name?.replaceAll?.('&quot;', '"') || 'Unknown Song'}
                </Text>
                <Text numberOfLines={1} style={styles.songArtist}>
                  {item.artists.primary.map(singer => singer.name).join(', ')}
                </Text>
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
          style={{
            marginBottom: 20,
          }}
        />
      </View>
      <SongOptionsBottomSheet
        refTrendingSongsBSheet={bsref}
        // setItem={setSelectedSong}
        refRBSheet={refRBSheet}
        item={selectedSong}
      />
    </RBSheet>
  );
};

export default ArtistLanguageBS;
