/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  Pressable,
  Linking,
} from 'react-native';
import LayoutScreen from '../../../common/LayoutScreen';
import { useUserStore } from '../../../zustand/userData';
import {
  formatDurationWithUnits,
  getArtistsName,
  getGreeting,
  mapZustandSongRespToTrackPlayer,
} from '../../../utils/Utility';
import BasicCarousel from 'rn-snap-carousel-sg';
import {
  defaultTrendingSongs,
  SONG_CATEGORIES,
  topTenTrendingSongsPrompt,
  TOTAL_ITEMS,
} from '../../../constants/constantValues';
import { getSongSuggestionsFromAI } from '../../../services/HuggingFaceService';
import { searchSongs } from '../../../services/searchService';
import { SongResponseType } from '../../../type/SearchSongByQueryType';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import DefaultSongsList from '../../../common/DefaultSongsList';
import { useMultipleSongCategories } from '../../../hooks/useMultipleSongCategories';
import { styles } from '../../../styles/HomeScreen.styles';
import { RBSheetRef } from '../../../type/commonType';
import FastImage from '@d11/react-native-fast-image';
import SongOptionsBottomSheet from '../../../common/SongOptionsBottomSheet';
import TrackPlayer, { Capability, Track } from 'react-native-track-player';
import { usePlayerStore } from '../../../zustand/playerStore';
import {
  addSongHistoryToFirebase,
  fetchFBSongHistory,
} from '../../../services/addSongHistoryToFirebaseService';
import { useQueueStore } from '../../../zustand/queueStore';
import { useHistoryStore } from '../../../zustand/historyStore';
import { getSongById } from '../../../services/songsService';
import { useSearchStore } from '../../../zustand/searchStore';

const HomeScreen = () => {
  const refRBSheet = useRef<RBSheetRef>(null);

  const hasFetchedSongHistoryFromFb = useRef(false);

  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const hasLoadedInitialTrack = useRef(false);
  const [playerReady, setPlayerReady] = useState(false);

  const { activeTrack } = usePlayerStore();
  const { songsQueue } = useQueueStore();

  const clearSongQueue = useQueueStore(state => state.clearSongQueue);
  const insertSongsInQueue = useQueueStore(state => state.insertSongsInQueue);
  const setActiveTrack = usePlayerStore(state => state.setActiveTrack);
  const setShouldAutoPlay = useSearchStore(state => state.setShouldAutoPlay);
  const appendSongHistory = useHistoryStore(state => state.appendSongHistory);

  const { user } = useUserStore();
  const refTrendingSongsBSheet = useRef<RBSheetRef>(null);

  const [topTrending, setTopTrending] = useState<string[]>([]);
  const [bannerSongs, setBannerSongs] = useState<(SongResponseType | null)[]>(
    Array(TOTAL_ITEMS).fill(null),
  );

  const songSections = useMultipleSongCategories(SONG_CATEGORIES);

  /**
   * Step 1: Fetch song names from AI
   */
  useEffect(() => {
    setupPlayerOnce();
    fetchTrending();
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
  }, [user?.userID]);

  const setupPlayerOnce = async () => {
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
        progressUpdateEventInterval: 1, // update progress every 1 second
      });
      setPlayerReady(true);
      console.log('TrackPlayer ready');
    } catch (e) {
      console.error('TrackPlayer setup failed', e);
    }
  };

  useEffect(() => {
    if (!playerReady) return;
    if (hasLoadedInitialTrack.current) return;

    hasLoadedInitialTrack.current = true;
    setTrackQueueList();
  }, [playerReady]);

  const setTrackQueueList = async () => {
    try {
      if (songsQueue && songsQueue.length > 0) {
        await TrackPlayer.setQueue(mapZustandSongRespToTrackPlayer(songsQueue));
        // Now safe to skip to the right track
        if (activeTrack) {
          const index = songsQueue.findIndex(
            item => item.id === activeTrack.id,
          );
          if (index !== -1) {
            await TrackPlayer.skip(index);
            // Don't auto-play on restore, let user press play
          }
        }
      }
    } catch (error) {
      console.error('Failed to set track queue', error);
    }
  };

  const fetchTrending = async () => {
    try {
      const data = await getSongSuggestionsFromAI(topTenTrendingSongsPrompt);
      const parsed = data.choices[0].message.content.startsWith('[')
        ? JSON.parse(data.choices[0].message.content)
        : defaultTrendingSongs;

      setTopTrending(parsed.slice(0, TOTAL_ITEMS));
    } catch (err) {
      console.log('Trending fetch error:', err);
      setTopTrending(defaultTrendingSongs.slice(0, TOTAL_ITEMS));
    }
  };

  /**
   * Step 2: Fetch each song independently
   * Replace shimmer one-by-one
   */

  useEffect(() => {
    if (!topTrending.length) return;

    let isCancelled = false;

    fetchSequentially(isCancelled);

    return () => {
      isCancelled = true;
    };
  }, [topTrending]);

  useEffect(() => {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    Linking.getInitialURL().then(url => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const fetchSequentially = async (isCancelled: boolean) => {
    for (let index = 0; index < topTrending.length; index++) {
      const songName = topTrending[index];

      try {
        const resp = await searchSongs(songName, 1, 1);
        if (isCancelled) return;

        const song = resp?.data?.results?.[0];
        if (!song) continue;

        setBannerSongs(prev => {
          const updated = [...prev];
          updated[index] = song;
          return updated;
        });
      } catch (err) {
        console.log(`Song fetch failed: ${songName}`, err);
      }
    }
  };

  const handleDeepLink = async (url: string) => {
    refRBSheet.current?.close();
    const match = url.match(/songId\/([^/?]+)/);
    if (!match || !match[1]) {
      return;
    }
    const songId = match[1];
    try {
      if (!songId) {
        console.log('song not found');
        return;
      }
      const deepLinkSong: SongResponseType[] = await getSongById(songId);
      const newCurrentTrack: Track =
        mapZustandSongRespToTrackPlayer(deepLinkSong)[0];
      clearSongQueue();
      setShouldAutoPlay(true);
      insertSongsInQueue(deepLinkSong[0]);
      await TrackPlayer.reset();
      setActiveTrack(newCurrentTrack);
      await TrackPlayer.add(newCurrentTrack);
      await TrackPlayer.play();
      appendSongHistory([deepLinkSong[0]], 0, null);
      await addSongHistoryToFirebase(deepLinkSong[0]);
    } catch (error) {
      console.log('Deep link handling failed', error);
    }
  };

  /**
   * Render each carousel item (shimmer OR data)
   */
  const renderItem = useCallback((item: SongResponseType | null) => {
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
        onPress={() => {
          setSelectedSong(item);
          setTimeout(() => {
            refRBSheet.current?.open();
          }, 0);
        }}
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
  }, []);

  return (
    <LayoutScreen>
      <View style={styles.container}>
        {/* Greeting */}
        <View style={styles.greeting}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={styles.greetingSub}>{`${getGreeting()}`}</Text>
            <FastImage
              source={require('../../../assets/images/app_icon.png')}
              style={{
                width: 30,
                height: 30,
                opacity: 0.7,
              }}
            />
          </View>
          <Text style={styles.greetingMain}>
            {user?.displayName?.split(' ')[0] || 'Viber'}
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingBottom: 20,
          }}
        >
          {/* Carousel */}
          <BasicCarousel
            autoScroll={selectedSong ? false : true}
            data={bannerSongs}
            renderItem={renderItem}
          />

          <View
            style={{
              marginTop: 25,
              gap: 25,
            }}
          >
            {SONG_CATEGORIES.map(cat => (
              <DefaultSongsList
                key={cat.key}
                title={cat.title}
                query={cat.query}
                bollywoodHits={songSections[cat.key]?.songs}
                isLoading={!songSections[cat.key]}
                refTrendingSongsBSheet={refTrendingSongsBSheet}
                onSongPress={(item: SongResponseType) => {
                  setSelectedSong(item);
                  setTimeout(() => {
                    refRBSheet.current?.open();
                  }, 0);
                }}
              />
            ))}
          </View>
        </ScrollView>
        <SongOptionsBottomSheet
          refRBSheet={refRBSheet}
          item={selectedSong}
        />
      </View>
    </LayoutScreen>
  );
};

export default HomeScreen;
