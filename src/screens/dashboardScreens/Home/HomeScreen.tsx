/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  Pressable,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { ChevronRightIcon, UserIcon } from 'react-native-heroicons/outline';
import { EllipsisHorizontalIcon, PlayIcon as PlaySolidIcon } from 'react-native-heroicons/solid';
import LayoutScreen from '../../../common/LayoutScreen';
import { useUserStore } from '../../../zustand/userData';
import {
  decodeHtmlEntities,
  formatDurationWithUnits,
  getArtistsName,
  getGreeting,
  getSongArtworkUrl,
  mapZustandSongRespToTrackPlayer,
} from '../../../utils/Utility';
import BasicCarousel from 'rn-snap-carousel-sg';
import {
  defaultTrendingSongs,
  HOME_LANGUAGE_FILTERS,
  selectRandomSongCategories,
  TOTAL_ITEMS,
} from '../../../constants/constantValues';
import {
  getNewReleaseSongs,
  getTrendingSongs,
  searchSongs,
} from '../../../services/searchService';
import { SongResponseType } from '../../../type/SearchSongByQueryType';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import DefaultSongsList from '../../../common/DefaultSongsList';
import ArtistLanguageBS from '../../../common/ArtistLanguageBS';
import { useMultipleSongCategories } from '../../../hooks/useMultipleSongCategories';
import { useTabBarScroll } from '../../../hooks/useTabBarScroll';
import { styles } from '../../../styles/HomeScreen.styles';
import { RBSheetRef } from '../../../type/commonType';
import SongOptionsBottomSheet from '../../../common/SongOptionsBottomSheet';
import TrackPlayer, { Capability } from 'react-native-track-player';
import { usePlayerStore } from '../../../zustand/playerStore';
import { fetchFBSongHistory } from '../../../services/addSongHistoryToFirebaseService';
import { useQueueStore } from '../../../zustand/queueStore';
import { useHistoryStore } from '../../../zustand/historyStore';
import { fbFetchAllPlaylist } from '../../../services/firebasePlaylistService';
import { usePlaylistStore } from '../../../zustand/playlistStore';
import { fbFetchUserLibrary } from '../../../services/firebaseLibraryService';
import { useLibraryStore } from '../../../zustand/libraryStore';
import { ScreenNames } from '../../../common/ScreenNames';
import { ColorList } from '../../../constants/colors';
import { moderateScale } from 'react-native-size-matters';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';
import {
  applyPlaybackRate,
  applyRepeatMode,
  playSingleSong,
  playSongsList,
} from '../../../utils/playerService.utils';

const extraStyles = StyleSheet.create({
  filterScroll: {
    paddingHorizontal: moderateScale(16),
    gap: moderateScale(8),
    paddingBottom: moderateScale(16),
  },
  filterChip: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(7),
    borderRadius: 999,
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  filterChipActive: {
    backgroundColor: ColorList.accent,
    borderColor: ColorList.accent,
  },
  filterText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  filterTextActive: {
    color: ColorList.accentText,
    fontWeight: '700',
  },
  carouselMoreBtn: {
    position: 'absolute',
    top: moderateScale(12),
    right: moderateScale(12),
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: 999,
    backgroundColor: 'rgba(9,9,11,0.68)',
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselPlayBadge: {
    position: 'absolute',
    bottom: moderateScale(64),
    right: moderateScale(14),
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  quickSection: {
    paddingHorizontal: moderateScale(16),
    marginTop: moderateScale(22),
    gap: moderateScale(12),
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: moderateScale(8),
  },
  quickCard: {
    width: '48.6%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    borderRadius: moderateScale(12),
    overflow: 'hidden',
    height: moderateScale(54),
  },
  quickArt: {
    width: moderateScale(54),
    height: moderateScale(54),
    backgroundColor: ColorList.surfaceElevated,
  },
  quickCopy: {
    flex: 1,
    paddingHorizontal: moderateScale(9),
  },
  quickTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  quickArtist: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(10),
    marginTop: moderateScale(1),
  },
});

const HomeScreen = ({ navigation }: { navigation: any }) => {
  const insets = useSafeAreaInsets();
  const onScroll = useTabBarScroll();
  const refRBSheet = useRef<RBSheetRef>(null);

  const hasSyncedFbRef = useRef(false);

  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const hasLoadedInitialTrack = useRef(false);
  const [playerReady, setPlayerReady] = useState(false);

  const { activeTrack, repeatMode, playbackRate } = usePlayerStore();
  const { songsQueue } = useQueueStore();

  const setPlaylists = usePlaylistStore(state => state.setPlaylists);
  const appendSongHistory = useHistoryStore(state => state.appendSongHistory);
  const historySongs = useHistoryStore(state => state.songHistory.list);
  const likedSongs = useLibraryStore(state => state.likedSongs);
  const hydrateLibrary = useLibraryStore(state => state.hydrateLibrary);

  const { user } = useUserStore();
  const refTrendingSongsBSheet = useRef<RBSheetRef>(null);
  const refNewReleasesBSheet = useRef<RBSheetRef>(null);
  const [seeAllCategory, setSeeAllCategory] = useState({
    title: '',
    query: '',
    open: false,
  });

  const [selectedLangFilter, setSelectedLangFilter] = useState(
    HOME_LANGUAGE_FILTERS[0],
  );
  const [refreshing, setRefreshing] = useState(false);

  const [bannerSongs, setBannerSongs] = useState<(SongResponseType | null)[]>(
    () => Array(TOTAL_ITEMS).fill(null),
  );

  const [newReleaseSongs, setNewReleaseSongs] = useState<SongResponseType[]>(
    [],
  );
  const [isNewReleaseLoading, setIsNewReleaseLoading] = useState(true);

  const [songCategories, setSongCategories] = useState(
    selectRandomSongCategories,
  );
  const songSections = useMultipleSongCategories(songCategories);

  const quickPickSongs = useMemo(() => {
    const merged: SongResponseType[] = [];
    const seen = new Set<string>();
    for (const song of [...historySongs, ...likedSongs]) {
      if (song?.id && !seen.has(song.id)) {
        seen.add(song.id);
        merged.push(song);
      }
      if (merged.length >= 6) break;
    }
    return merged;
  }, [historySongs, likedSongs]);

  const fetchTrending = useCallback(async (langApiValue?: string) => {
    setBannerSongs(Array(TOTAL_ITEMS).fill(null));
    try {
      const resp = await getTrendingSongs(langApiValue, TOTAL_ITEMS);
      const list: SongResponseType[] = resp?.data ?? [];
      if (list.length > 0) {
        setBannerSongs(list.slice(0, TOTAL_ITEMS));
        return;
      }
    } catch (err) {
      console.log('Trending API failed, using search fallback:', err);
    }

    const fallbackResults = await Promise.all(
      defaultTrendingSongs.slice(0, TOTAL_ITEMS).map(async songName => {
        try {
          const resp = await searchSongs(songName, 1, 1);
          return resp?.data?.results?.[0] ?? null;
        } catch {
          return null;
        }
      }),
    );
    setBannerSongs(fallbackResults);
  }, []);

  const fetchNewReleaseSongs = useCallback(async (langApiValue?: string) => {
    setIsNewReleaseLoading(true);
    try {
      const result = await getNewReleaseSongs(1, 12, langApiValue);
      if (result?.success) {
        setNewReleaseSongs(result.data ?? []);
      }
    } catch (error) {
      console.log('New releases error: ', error);
    } finally {
      setIsNewReleaseLoading(false);
    }
  }, []);

  useEffect(() => {
    setupPlayerOnce();
  }, []);

  useEffect(() => {
    fetchTrending(selectedLangFilter.apiValue);
    fetchNewReleaseSongs(selectedLangFilter.apiValue);
  }, [selectedLangFilter, fetchTrending, fetchNewReleaseSongs]);

  useEffect(() => {
    if (!user?.userID || hasSyncedFbRef.current) return;
    hasSyncedFbRef.current = true;
    fetchFBSongHistory()
      .then(data => {
        if (data) {
          appendSongHistory(data.songList, data.total, data.lastDoc);
        }
      })
      .catch(() => {});

    fbFetchAllPlaylist()
      .then(data => {
        if (data) {
          setPlaylists(data);
        }
      })
      .catch(() => {});

    fbFetchUserLibrary()
      .then(data => {
        if (data) {
          hydrateLibrary(data);
        }
      })
      .catch(() => {});
  }, [user?.userID]);

  const setupPlayerOnce = useCallback(async () => {
    try {
      await TrackPlayer.setupPlayer();
      await TrackPlayer.updateOptions({
        capabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
          Capability.Stop,
          Capability.SeekTo,
        ],
        notificationCapabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
          Capability.SeekTo,
        ],
        progressUpdateEventInterval: 1,
      });
      await applyRepeatMode(repeatMode);
      if (playbackRate && playbackRate !== 1) {
        await applyPlaybackRate(playbackRate);
      }
      setPlayerReady(true);
    } catch (e) {
      console.error('TrackPlayer setup failed', e);
    }
  }, [repeatMode, playbackRate]);

  useEffect(() => {
    if (!playerReady) return;
    if (hasLoadedInitialTrack.current) return;

    hasLoadedInitialTrack.current = true;
    setTrackQueueList();
  }, [playerReady]);

  const setTrackQueueList = useCallback(async () => {
    try {
      if (songsQueue && songsQueue.length > 0) {
        await TrackPlayer.setQueue(mapZustandSongRespToTrackPlayer(songsQueue));
        if (activeTrack) {
          const index = songsQueue.findIndex(
            item => item.id === String(activeTrack.id),
          );
          if (index !== -1) {
            await TrackPlayer.skip(index);
          }
        }
      }
    } catch (error) {
      console.error('Failed to set track queue', error);
    }
  }, [activeTrack, songsQueue]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setSongCategories(selectRandomSongCategories());
    await Promise.all([
      fetchTrending(selectedLangFilter.apiValue),
      fetchNewReleaseSongs(selectedLangFilter.apiValue),
    ]);
    setRefreshing(false);
  }, [fetchTrending, fetchNewReleaseSongs, selectedLangFilter.apiValue]);

  const openSongSheet = useCallback((item: SongResponseType) => {
    setSelectedSong(item);
    requestAnimationFrame(() => {
      refRBSheet.current?.open();
    });
  }, []);

  const handleSeeAllPress = useCallback((title: string, query: string) => {
    setSeeAllCategory({ title, query, open: true });
    requestAnimationFrame(() => {
      refTrendingSongsBSheet.current?.open();
    });
  }, []);

  const validBannerSongs = useMemo(
    () => bannerSongs.filter((s): s is SongResponseType => !!s),
    [bannerSongs],
  );

  const renderItem = useCallback(
    (item: SongResponseType | null) => {
      if (!item) {
        return (
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            shimmerStyle={styles.card}
            shimmerColors={['#1C1C22', '#27272A', '#1C1C22']}
          />
        );
      }

      return (
        <Pressable
          onPress={() => {
            const idx = validBannerSongs.findIndex(s => s.id === item.id);
            if (idx >= 0) {
              playSongsList(validBannerSongs, idx, false);
            } else {
              playSingleSong(item);
            }
          }}
          onLongPress={() => openSongSheet(item)}
          style={({ pressed }) => [
            styles.card,
            { transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
        >
          <ImageBackground
            source={{ uri: getSongArtworkUrl(item.image) }}
            style={styles.image}
            resizeMode="cover"
          >
            <Pressable
              onPress={() => openSongSheet(item)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Options for ${decodeHtmlEntities(item.name)}`}
              style={extraStyles.carouselMoreBtn}
            >
              <EllipsisHorizontalIcon
                size={moderateScale(18)}
                color={ColorList.white}
              />
            </Pressable>

            <View style={extraStyles.carouselPlayBadge}>
              <PlaySolidIcon
                size={moderateScale(18)}
                color={ColorList.accentText}
              />
            </View>

            <View style={styles.bottomContent}>
              <View style={styles.rowBetween}>
                <Text style={styles.songTitle} numberOfLines={1}>
                  {decodeHtmlEntities(item.name)}
                </Text>

                {item.explicitContent && (
                  <View style={styles.explicitBadge}>
                    <Text style={styles.explicitText}>E</Text>
                  </View>
                )}
              </View>

              <Text style={styles.artistText} numberOfLines={1}>
                {getArtistsName(item.artists)}
              </Text>

              <View style={styles.metaRow}>
                <Text
                  numberOfLines={1}
                  style={{ ...styles.metaText, maxWidth: '45%' }}
                >
                  {decodeHtmlEntities(item.album?.name ?? '')}
                </Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>
                  {formatDurationWithUnits(item.duration)}
                </Text>
              </View>
            </View>
          </ImageBackground>
        </Pressable>
      );
    },
    [openSongSheet, validBannerSongs],
  );

  const renderNewReleaseSong = useCallback(
    (item: SongResponseType, index: number) => (
      <Pressable
        key={item.id}
        onPress={() => playSongsList(newReleaseSongs, index, false)}
        onLongPress={() => openSongSheet(item)}
        style={({ pressed }) => [
          styles.songCard,
          { transform: [{ scale: pressed ? 0.96 : 1 }] },
        ]}
      >
        <FastImage
          source={{ uri: getSongArtworkUrl(item.image) }}
          style={styles.albumArt}
        />
        <View style={{ gap: moderateScale(2) }}>
          <Text style={styles.songName} numberOfLines={1}>
            {decodeHtmlEntities(item.name)}
          </Text>
          <Text style={styles.songArtist} numberOfLines={1}>
            {getArtistsName(item.artists)}
          </Text>
        </View>
      </Pressable>
    ),
    [newReleaseSongs, openSongSheet],
  );

  return (
    <LayoutScreen>
      <View style={styles.container}>
        <LinearGradient
          colors={ColorList.heroGradient}
          locations={[0, 0.45, 1]}
          style={[
            styles.heroGlow,
            {
              top: -insets.top,
              height: '110%',
            },
          ]}
          pointerEvents="none"
        />

        {/* Greeting */}
        <View style={styles.greeting}>
          <View style={styles.greetingTopRow}>
            <View style={styles.greetingCopy}>
              <Text style={styles.greetingTitle}>
                {getGreeting()}
                {user?.displayName?.split(' ')[0] || 'Viber'}
              </Text>
              <Text style={styles.greetingCaption}>
                Tap any track to play · hold for options
              </Text>
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.profileButton,
                { transform: [{ scale: pressed ? 0.94 : 1 }] },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Open profile"
              onPress={() => navigation.navigate(ScreenNames.ProfileScreen)}
              hitSlop={10}
            >
              <UserIcon color={ColorList.textPrimary} size={moderateScale(20)} />
            </Pressable>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={ColorList.accent}
            />
          }
          contentContainerStyle={{
            paddingBottom: moderateScale(145),
          }}
        >
          {/* Language Filter Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={extraStyles.filterScroll}
          >
            {HOME_LANGUAGE_FILTERS.map(lang => {
              const isSelected = selectedLangFilter.key === lang.key;
              return (
                <Pressable
                  key={lang.key}
                  onPress={() => setSelectedLangFilter(lang)}
                  style={[
                    extraStyles.filterChip,
                    isSelected && extraStyles.filterChipActive,
                  ]}
                >
                  <Text
                    style={[
                      extraStyles.filterText,
                      isSelected && extraStyles.filterTextActive,
                    ]}
                  >
                    {lang.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Trending Carousel */}
          <View style={styles.featuredHeader}>
            <Text style={styles.featuredTitle}>Trending now</Text>
            <Text style={styles.featuredCount}>
              {selectedLangFilter.label}
            </Text>
          </View>
          <BasicCarousel
            autoScroll={false}
            data={bannerSongs}
            renderItem={renderItem}
          />

          {/* Quick Picks */}
          {quickPickSongs.length > 0 && (
            <View style={extraStyles.quickSection}>
              <Text style={styles.newReleaseTitle}>Jump back in</Text>
              <View style={extraStyles.quickGrid}>
                {quickPickSongs.map(song => (
                  <Pressable
                    key={`qp_${song.id}`}
                    onPress={() => playSingleSong(song)}
                    onLongPress={() => openSongSheet(song)}
                    style={({ pressed }) => [
                      extraStyles.quickCard,
                      pressed && { opacity: 0.78 },
                    ]}
                  >
                    <FastImage
                      source={{ uri: getSongArtworkUrl(song.image) }}
                      style={extraStyles.quickArt}
                    />
                    <View style={extraStyles.quickCopy}>
                      <Text numberOfLines={1} style={extraStyles.quickTitle}>
                        {decodeHtmlEntities(song.name)}
                      </Text>
                      <Text numberOfLines={1} style={extraStyles.quickArtist}>
                        {getArtistsName(song.artists)}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          <View
            style={{
              marginTop: moderateScale(24),
              gap: moderateScale(24),
            }}
          >
            <View style={styles.newReleaseSection}>
              <View style={styles.newReleaseHeader}>
                <Text style={styles.newReleaseTitle}>New releases</Text>
                {newReleaseSongs.length > 0 && (
                  <Pressable
                    onPress={() => refNewReleasesBSheet.current?.open()}
                    style={styles.newReleaseSeeAll}
                  >
                    <Text style={styles.seeAllText}>See all</Text>
                    <ChevronRightIcon
                      color={ColorList.accent}
                      size={moderateScale(15)}
                    />
                  </Pressable>
                )}
              </View>

              {isNewReleaseLoading ? (
                <View style={styles.newReleaseLoading}>
                  <ActivityIndicator color={ColorList.accent} size="small" />
                </View>
              ) : (
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={newReleaseSongs}
                  keyExtractor={item => item.id}
                  initialNumToRender={4}
                  maxToRenderPerBatch={4}
                  windowSize={3}
                  removeClippedSubviews
                  renderItem={({ item, index }) =>
                    renderNewReleaseSong(item, index)
                  }
                  contentContainerStyle={styles.list}
                />
              )}
            </View>

            <ArtistLanguageBS
              bsref={refNewReleasesBSheet}
              searchFor=""
              bottomSheettitle="New Releases"
              callAPI={false}
              preloadedSongs={newReleaseSongs}
            />

            {songCategories.map(cat => {
              const section = songSections[cat.key];
              const songs = section?.songs ?? [];
              const isLoading = section?.isLoading ?? true;

              if (!isLoading && songs.length === 0) return null;

              return (
                <DefaultSongsList
                  key={cat.key}
                  title={cat.title}
                  query={cat.query}
                  bollywoodHits={songs}
                  isLoading={isLoading}
                  showSeeAll={songs.length >= 10}
                  onSeeAllPress={handleSeeAllPress}
                  onSongPress={(item: SongResponseType) => {
                    const idx = songs.findIndex(s => s.id === item.id);
                    playSongsList(songs, idx >= 0 ? idx : 0, false);
                  }}
                  onSongLongPress={openSongSheet}
                />
              );
            })}
          </View>
        </ScrollView>

        <ArtistLanguageBS
          bsref={refTrendingSongsBSheet}
          searchFor={seeAllCategory.query}
          bottomSheettitle={seeAllCategory.title}
          startPage={2}
          callAPI={seeAllCategory.open}
          setMoreBtnClickedFromHome={() =>
            setSeeAllCategory(prev => ({ ...prev, open: false }))
          }
        />
        <SongOptionsBottomSheet refRBSheet={refRBSheet} item={selectedSong} />
      </View>
    </LayoutScreen>
  );
};

export default HomeScreen;
