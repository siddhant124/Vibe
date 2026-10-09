import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import {
  View,
  Text,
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
import SongsListComponent from './SongsListComponent';
import { getNewReleaseSongs } from '../services/searchService';

export const ListFooter = ({
  loadMoreSongs,
  totalPages,
  currentPage,
  isLoading,
  hasMore,
}: {
  loadMoreSongs: () => void;
  totalPages: number;
  currentPage: number;
  isLoading: boolean;
  hasMore?: boolean;
}) => {
  if (hasMore === false || (hasMore === undefined && currentPage === totalPages)) {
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
  preloadedSongs,
}: {
  bsref: React.RefObject<RBSheetRef | null>;
  isArtist?: boolean;
  artistImageUrl?: string;
  searchFor: string;
  bottomSheettitle: string;
  startPage?: number;
  callAPI?: boolean;
  setMoreBtnClickedFromHome?: Dispatch<SetStateAction<boolean>>;
  preloadedSongs?: SongResponseType[];
}) => {
  const refRBSheet = useRef<RBSheetRef>(null);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();

  const [page, setPage] = useState(startPage);
  const [releaseSongs, setReleaseSongs] = useState<SongResponseType[]>([]);
  const [releasePage, setReleasePage] = useState(1);
  const [releaseLoading, setReleaseLoading] = useState(false);
  const [hasMoreReleases, setHasMoreReleases] = useState(false);
  const { songResponse, isLoading, totalSongs, fetchSongs } =
    useFetchSongs(searchFor);
  const isNewReleaseList = preloadedSongs !== undefined;
  const songsToDisplay = isNewReleaseList ? releaseSongs : songResponse;

  useEffect(() => {
    if (preloadedSongs === undefined) return;
    setReleaseSongs(preloadedSongs);
    setReleasePage(1);
    setHasMoreReleases(preloadedSongs.length >= 10);
  }, [preloadedSongs]);

  // initial fetch + refetch when query changes
  useEffect(() => {
    if (callAPI) searchFor.length > 0 && fetchSongs(startPage);
  }, [searchFor, callAPI]);

  const loadMore = async () => {
    if (isNewReleaseList) {
      if (releaseLoading || !hasMoreReleases) return;
      const nextPage = releasePage + 1;
      setReleaseLoading(true);
      try {
        const result = await getNewReleaseSongs(nextPage, 10);
        if (result.success) {
          const nextSongs = result.data ?? [];
          setReleaseSongs(previousSongs => [...previousSongs, ...nextSongs]);
          setReleasePage(nextPage);
          setHasMoreReleases(nextSongs.length === 10);
        }
      } catch (error) {
        console.error('Failed to load more new releases:', error);
      } finally {
        setReleaseLoading(false);
      }
      return;
    }

    if (isLoading || songResponse.length >= totalSongs) return;
    setPage(prev => prev + 1);
    fetchSongs(page + 1);
  };

  function handleSongSelection(item: SongResponseType) {
    refRBSheet.current?.open();
    setSelectedSong(item);
  }

  const handleAddPlaylistClicked = () => {
    console.log("clicked add playlist from artist language")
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
          borderTopLeftRadius: moderateScale(20),
          borderTopRightRadius: moderateScale(20),
          borderWidth: 0.3,
          borderTopColor: ColorList.gray2,
          borderLeftColor: ColorList.gray2,
        },
        draggableIcon: { backgroundColor: '#666', width: moderateScale(40), height: moderateScale(4) },
      }}
      customModalProps={{ animationType: 'fade', statusBarTranslucent: true }}
      customAvoidingViewProps={{ enabled: false }}
    >
      <View style={styles.mainContainer}>
        {/* Title */}
        {isArtist ? (
          <View style={styles.artistImageContainer}>
            <ArrowLeftIcon
              size={moderateScale(20)}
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
              size={moderateScale(20)}
              color={ColorList.white}
              onPress={() => {
                bsref.current?.close();
                setMoreBtnClickedFromHome(false);
              }}
            />
            <Text style={styles.languageTitle}>{bottomSheettitle}</Text>
          </View>
        )}

        <SongsListComponent
          songList={songsToDisplay}
          handleSongSelection={handleSongSelection}
          loadMore={loadMore}
          totalSongs={isNewReleaseList ? releaseSongs.length : totalSongs}
          page={isNewReleaseList ? releasePage : page}
          isLoading={isNewReleaseList ? releaseLoading : isLoading}
          hasMore={isNewReleaseList ? hasMoreReleases : undefined}
        />

      </View>
      <SongOptionsBottomSheet
        refRBSheet={refRBSheet}
        item={selectedSong}
      />
    </RBSheet>
  );
};

export default ArtistLanguageBS;
