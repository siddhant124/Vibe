/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  Pressable,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { UserIcon } from 'react-native-heroicons/outline';
import LayoutScreen from '../../../common/LayoutScreen';
import { useUserStore } from '../../../zustand/userData';
import {
  formatDurationWithUnits,
  getArtistsName,
  mapZustandSongRespToTrackPlayer,
} from '../../../utils/Utility';
import BasicCarousel from 'rn-snap-carousel-sg';
import {
  defaultTrendingSongs,
  selectRandomSongCategories,
  topTenTrendingSongsPrompt,
  TOTAL_ITEMS,
} from '../../../constants/constantValues';
import { getSongSuggestionsFromAI } from '../../../services/HuggingFaceService';
import {
  getNewReleaseSongs,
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
import { ScreenNames } from '../../../common/ScreenNames';
import { ColorList } from '../../../constants/colors';
import { moderateScale } from 'react-native-size-matters';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';
import {
  mergeBannerSongResults,
  parseTrendingSongsResponse,
} from './homeScreenUtils';

const HomeScreen = ({ navigation }: { navigation: any }) => {
  const insets = useSafeAreaInsets();
  const onScroll = useTabBarScroll();
  const refRBSheet = useRef<RBSheetRef>(null);

  const hasFetchedSongHistoryFromFb = useRef(false);

  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const hasLoadedInitialTrack = useRef(false);
  const [playerReady, setPlayerReady] = useState(false);

  const { activeTrack } = usePlayerStore();
  const { songsQueue } = useQueueStore();

  const setPlaylists = usePlaylistStore(state => state.setPlaylists);
  const appendSongHistory = useHistoryStore(state => state.appendSongHistory);

  const { user } = useUserStore();
  const refTrendingSongsBSheet = useRef<RBSheetRef>(null);
  const refNewReleasesBSheet = useRef<RBSheetRef>(null);

  const [topTrending, setTopTrending] = useState<string[]>([]);
  const [bannerSongs, setBannerSongs] = useState<(SongResponseType | null)[]>(
    () => Array(TOTAL_ITEMS).fill(null),
  );

  const [newReleaseSongs, setNewReleaseSongs] = useState<SongResponseType[]>(
    [],
  );
  const [isNewReleaseLoading, setIsNewReleaseLoading] = useState(true);

  const [songCategories] = useState(selectRandomSongCategories);
  const songSections = useMultipleSongCategories(songCategories);

  const fetchNewReleaseSongs = useCallback(async () => {
    try {
      const result = await getNewReleaseSongs(1, 10);
      if (result.success) {
        setNewReleaseSongs(result.data);
      } else {
        console.log('no data');
      }
    } catch (error) {
      console.log('no data: ', error);
    } finally {
      setIsNewReleaseLoading(false);
    }
  }, []);

  /**
   * Step 1: Fetch song names from AI
   */
  useEffect(() => {
    setupPlayerOnce();
    fetchTrending();
    fetchNewReleaseSongs();
  }, []);

  useEffect(() => {
    if (!user?.userID || hasFetchedSongHistoryFromFb.current) return;
    hasFetchedSongHistoryFromFb.current = true;
    fetchFBSongHistory()
      .then(data => {
        if (data) {
          appendSongHistory(data.songList, data.total, data.lastDoc);
        }
      })
      .catch(() => {
        console.log('Error while fetching songs');
      });

    fbFetchAllPlaylist()
      .then(data => {
        if (data) {
          setPlaylists(data);
        }
      })
      .catch(() => {
        console.log('Error while fetching playList');
      });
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
      setPlayerReady(true);
      console.log('TrackPlayer ready');
    } catch (e) {
      console.error('TrackPlayer setup failed', e);
    }
  }, []);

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
            item => item.id === activeTrack.id,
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

  const fetchTrending = useCallback(async () => {
    try {
      const data = await getSongSuggestionsFromAI(topTenTrendingSongsPrompt);
      const content = data?.choices?.[0]?.message?.content ?? '';
      setTopTrending(parseTrendingSongsResponse(content));
    } catch (err) {
      console.log('Trending fetch error:', err);
      setTopTrending(defaultTrendingSongs.slice(0, TOTAL_ITEMS));
    }
  }, []);

  /**
   * Step 2: Fetch each song independently
   * Replace shimmer one-by-one
   */

  const fetchSequentially = useCallback(async () => {
    if (!topTrending.length) return;

    const results = await Promise.all(
      topTrending.map(async (songName, index) => {
        try {
          const resp = await searchSongs(songName, 1, 1);
          const song = resp?.data?.results?.[0] ?? null;
          return { index, song };
        } catch (err) {
          console.log(`Song fetch failed: ${songName}`, err);
          return { index, song: null };
        }
      }),
    );

    setBannerSongs(prev => mergeBannerSongResults(prev, results));
  }, [topTrending]);

  useEffect(() => {
    if (!topTrending.length) return;

    fetchSequentially();
  }, [fetchSequentially]);

  /**
   * Render each carousel item (shimmer OR data)
   */
  const openSongSheet = useCallback((item: SongResponseType) => {
    setSelectedSong(item);
    requestAnimationFrame(() => {
      refRBSheet.current?.open();
    });
  }, []);

  const renderItem = useCallback(
    (item: SongResponseType | null) => {
      if (!item) {
        return (
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            shimmerStyle={styles.card}
            shimmerColors={['#2A2A2A', '#3A3A3A', '#2A2A2A']}
          />
        );
      }

      return (
        <Pressable
          onPress={() => openSongSheet(item)}
          style={({ pressed }) => [
            styles.card,
            {
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
        >
          <ImageBackground
            source={{ uri: item.image?.[2]?.url }}
            style={styles.image}
            resizeMode="stretch"
          >
            {/* Bottom Info */}
            <View style={styles.bottomContent}>
              <View style={styles.rowBetween}>
                <Text style={styles.songTitle} numberOfLines={1}>
                  {item.name.replaceAll('&quot;', '"')}
                </Text>

                {item.explicitContent && (
                  <View style={styles.explicitBadge}>
                    <Text style={styles.explicitText}>E</Text>
                  </View>
                )}
              </View>

              <Text style={styles.artistText} numberOfLines={1}>
                {getArtistsName(item.artists).replaceAll('&quot;', '"')}
              </Text>

              <View style={styles.metaRow}>
                <Text
                  numberOfLines={1}
                  style={{ ...styles.metaText, maxWidth: '40%' }}
                >
                  {item.album?.name.replaceAll('&quot;', '"')}
                </Text>

                <Text style={styles.metaDot}>•</Text>

                <Text style={styles.metaText}>
                  {item.year || item.releaseDate?.slice(0, 4)}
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
    [openSongSheet],
  );

  const renderNewReleaseSong = useCallback(
    (item: SongResponseType) => (
      <Pressable
        key={item.id}
        onPress={() => openSongSheet(item)}
        style={({ pressed }) => [
          styles.songCard,
          { transform: [{ scale: pressed ? 0.96 : 1 }] },
        ]}
      >
        <FastImage
          source={{ uri: item.image?.[2]?.url ?? item.image?.[0]?.url }}
          style={styles.albumArt}
        />
        <View style={{ gap: moderateScale(3), marginStart: moderateScale(4) }}>
          <Text style={styles.songName} numberOfLines={1}>
            {item.name.replaceAll('&quot;', '"')}
          </Text>
          <Text style={styles.songArtist} numberOfLines={1}>
            {item.artists?.primary?.map(a => a.name).join(', ') ?? 'Unknown'}
          </Text>
        </View>
      </Pressable>
    ),
    [openSongSheet],
  );

  return (
    <LayoutScreen>
      <View style={styles.container}>
        <LinearGradient
          colors={['#24170F', '#120F12', '#0B0B0B']}
          locations={[0, 0.42, 1]}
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
              <Text style={styles.greetingEyebrow}>YOUR SOUNDTRACK</Text>
              <Text style={styles.greetingTitle}>
                Hello, {user?.displayName?.split(' ')[0] || 'Viber'}
              </Text>
              <Text style={styles.greetingCaption}>
                Find a little more feeling today.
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
              <View pointerEvents="none" style={styles.profileHighlight} />
              <UserIcon color={ColorList.white} size={moderateScale(22)} />
            </Pressable>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingBottom: moderateScale(20),
          }}
        >
          {/* Carousel */}
          <View style={styles.featuredHeader}>
            <View>
              <Text style={styles.featuredEyebrow}>
                LIVE FROM THE ALGORITHM
              </Text>
              <Text style={styles.featuredTitle}>Trending now</Text>
            </View>
            <Text style={styles.featuredCount}>10 PICKS</Text>
          </View>
          <BasicCarousel
            autoScroll={selectedSong ? false : true}
            data={bannerSongs}
            renderItem={renderItem}
          />

          <View
            style={{
              marginTop: moderateScale(25),
              gap: moderateScale(25),
              paddingBottom: moderateScale(90),
            }}
          >
            <View style={styles.newReleaseSection}>
              <View style={styles.newReleaseHeader}>
                <View>
                  <Text style={styles.newReleaseEyebrow}>FRESH DROPS</Text>
                  <Text style={styles.newReleaseTitle}>New Releases</Text>
                </View>
              </View>

              {isNewReleaseLoading ? (
                <View style={styles.newReleaseLoading}>
                  <ActivityIndicator color={ColorList.white} size="small" />
                </View>
              ) : (
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={newReleaseSongs}
                  keyExtractor={item => item.id}
                  renderItem={({ item }) => renderNewReleaseSong(item)}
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
                  refTrendingSongsBSheet={refTrendingSongsBSheet}
                  onSongPress={(item: SongResponseType) => openSongSheet(item)}
                />
              );
            })}
          </View>
        </ScrollView>
        <SongOptionsBottomSheet refRBSheet={refRBSheet} item={selectedSong} />
      </View>
    </LayoutScreen>
  );
};

export default HomeScreen;
