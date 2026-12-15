import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import {
  ArrowPathRoundedSquareIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  EllipsisVerticalIcon,
  PlayIcon,
} from 'react-native-heroicons/solid';
import { BookmarkIcon as BookmarkOutlineIcon } from 'react-native-heroicons/outline';
import LayoutScreen from '../../../common/LayoutScreen';
import SongOptionsBottomSheet from '../../../common/SongOptionsBottomSheet';
import { ColorList } from '../../../constants/colors';
import { getPlaylistByIdOrLink } from '../../../services/playlistService';
import { PlaylistDetails } from '../../../type/PlaylistDetailsRespType';
import { SongResponseType } from '../../../type/SearchSongByQueryType';
import { RBSheetRef } from '../../../type/commonType';
import {
  decodeHtmlEntities,
  formatDurationWithUnits,
  formatSeconds,
  generateUniqueId,
  getArtistsName,
  getSongArtworkUrl,
} from '../../../utils/Utility';
import { playSongsList } from '../../../utils/playerService.utils';
import { PlayListState, usePlaylistStore } from '../../../zustand/playlistStore';
import { fbCreatePlaylist } from '../../../services/firebasePlaylistService';
import { useToast } from 'react-native-toast-notifications';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: ColorList.black,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: ColorList.bg,
    paddingHorizontal: moderateScale(28),
  },
  banner: {
    position: 'relative',
    overflow: 'hidden',
    paddingBottom: moderateScale(16),
    backgroundColor: '#171316',
    borderBottomLeftRadius: moderateScale(24),
    borderBottomRightRadius: moderateScale(24),
  },
  topBar: {
    height: moderateScale(46),
    paddingHorizontal: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBtn: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(13),
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: moderateScale(10),
    fontWeight: '700',
    letterSpacing: moderateScale(1.8),
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(14),
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(8),
  },
  cover: {
    width: moderateScale(118),
    height: moderateScale(118),
    borderRadius: moderateScale(18),
    backgroundColor: '#242226',
  },
  heroText: {
    flex: 1,
    gap: moderateScale(5),
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(3),
    borderRadius: 999,
    backgroundColor: 'rgba(245,201,139,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(245,201,139,0.24)',
  },
  badgeText: {
    color: '#F5C98B',
    fontSize: moderateScale(8.5),
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    color: ColorList.white,
    fontSize: moderateScale(17),
    fontWeight: '800',
    lineHeight: moderateScale(22),
  },
  subtitle: {
    color: '#C7C0C2',
    fontSize: moderateScale(11),
  },
  actionsRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
    paddingHorizontal: moderateScale(16),
    marginTop: moderateScale(14),
  },
  playBtn: {
    flex: 1.2,
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: '#F5C98B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
  },
  playBtnText: {
    color: '#17120E',
    fontSize: moderateScale(12.5),
    fontWeight: '800',
  },
  shuffleBtn: {
    flex: 1,
    height: moderateScale(40),
    borderRadius: moderateScale(14),
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
  },
  shuffleBtnText: {
    color: ColorList.white,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  songRow: {
    minHeight: moderateScale(64),
    paddingHorizontal: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(11),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  songArt: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(10),
    backgroundColor: '#29292F',
  },
  songInfo: {
    flex: 1,
    gap: moderateScale(3),
  },
  songTitle: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '600',
  },
  songArtist: {
    color: '#AAA6A7',
    fontSize: moderateScale(11),
  },
  songDuration: {
    color: '#AAA6A7',
    fontSize: moderateScale(10),
  },
  trackSectionTitle: {
    marginTop: moderateScale(14),
    marginBottom: moderateScale(6),
    paddingHorizontal: moderateScale(16),
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
  retryBtn: {
    marginTop: moderateScale(14),
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
    borderRadius: 999,
    backgroundColor: '#F5C98B',
  },
  retryText: {
    color: '#17120E',
    fontWeight: '800',
  },
});

const PlaylistDetailsScreen = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const toast = useToast();
  const { playlistId, playlistName, playlistImage } = route.params as {
    playlistId: string;
    playlistName?: string;
    playlistImage?: string;
  };

  const [playlist, setPlaylist] = useState<PlaylistDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const songOptionsRef = useRef<RBSheetRef>(null);

  const playlists = usePlaylistStore(s => s.playlists);
  const addPlaylist = usePlaylistStore(s => s.addPlaylist);

  const displayName = decodeHtmlEntities(
    playlist?.name ?? playlistName ?? 'Playlist',
  );
  const isSaved = useMemo(
    () =>
      playlists.some(
        p => p.playlistName.trim().toLowerCase() === displayName.trim().toLowerCase(),
      ),
    [playlists, displayName],
  );

  const loadPlaylist = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await getPlaylistByIdOrLink(playlistId, undefined, 0, 50);
      if (resp?.success && resp?.data) {
        setPlaylist(resp.data);
      } else {
        setError('Could not load playlist.');
      }
    } catch {
      setError('Failed to connect to server.');
    } finally {
      setIsLoading(false);
    }
  }, [playlistId]);

  useEffect(() => {
    loadPlaylist();
  }, [loadPlaylist]);

  const songs = playlist?.songs ?? [];
  const coverUri = getSongArtworkUrl(playlist?.image) || playlistImage || '';
  const totalDuration = songs.reduce((acc, s) => acc + (s.duration || 0), 0);

  const handleSaveToLibrary = async () => {
    if (isSaved) {
      toast.show(`"${displayName}" is already in your playlists`, {
        type: 'normal',
      });
      return;
    }
    if (!songs.length) return;

    const newPlaylist: PlayListState = {
      id: generateUniqueId(),
      playlistName: displayName,
      totalSongs: songs.length,
      thumbnailImage: coverUri,
      songList: songs,
      isHydrated: true,
    };

    addPlaylist(newPlaylist);
    toast.show(`Saved "${displayName}" to Library`, { type: 'success' });
    await fbCreatePlaylist(newPlaylist);
  };

  if (isLoading) {
    return (
      <LayoutScreen>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#F5C98B" />
        </View>
      </LayoutScreen>
    );
  }

  if (error || !playlist) {
    return (
      <LayoutScreen>
        <View style={styles.centered}>
          <Text style={{ color: ColorList.white, fontSize: 18, fontWeight: '800' }}>
            Playlist Unavailable
          </Text>
          <Text style={{ color: '#AAA', marginTop: 8 }}>{error}</Text>
          <Pressable onPress={loadPlaylist} style={styles.retryBtn}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      </LayoutScreen>
    );
  }

  return (
    <LayoutScreen edges={['right']}>
      <View style={styles.screen}>
        <View
          style={[
            styles.banner,
            { minHeight: windowHeight * 0.34, paddingTop: insets.top },
          ]}
        >
          {!!coverUri && (
            <FastImage
              source={{ uri: coverUri }}
              style={[StyleSheet.absoluteFill, { opacity: 0.4 }] as any}
              resizeMode="cover"
              pointerEvents="none"
            />
          )}
          <LinearGradient
            colors={['rgba(13,12,15,0.45)', 'rgba(13,12,15,0.88)', '#0B0B0B']}
            locations={[0, 0.65, 1]}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />

          <View style={styles.topBar}>
            <Pressable onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <ChevronLeftIcon size={moderateScale(20)} color={ColorList.white} />
            </Pressable>
            <Text style={styles.topTitle}>PLAYLIST</Text>
            <Pressable onPress={handleSaveToLibrary} style={styles.iconBtn}>
              {isSaved ? (
                <BookmarkIcon size={moderateScale(19)} color="#F5C98B" />
              ) : (
                <BookmarkOutlineIcon
                  size={moderateScale(19)}
                  color={ColorList.white}
                />
              )}
            </Pressable>
          </View>

          <View style={styles.heroContent}>
            <FastImage source={{ uri: coverUri }} style={styles.cover} />
            <View style={styles.heroText}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {(playlist.language || 'CURATED').toUpperCase()}
                </Text>
              </View>
              <Text style={styles.title} numberOfLines={2}>
                {displayName}
              </Text>
              <Text style={styles.subtitle} numberOfLines={2}>
                {[
                  `${songs.length} tracks`,
                  totalDuration > 0 ? formatDurationWithUnits(totalDuration) : '',
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              disabled={!songs.length}
              onPress={() => playSongsList(songs, 0, false)}
              style={styles.playBtn}
            >
              <PlayIcon size={moderateScale(18)} color="#17120E" />
              <Text style={styles.playBtnText}>Play</Text>
            </Pressable>
            <Pressable
              disabled={!songs.length}
              onPress={() => playSongsList(songs, 0, true)}
              style={styles.shuffleBtn}
            >
              <ArrowPathRoundedSquareIcon
                size={moderateScale(18)}
                color="#F5C98B"
              />
              <Text style={styles.shuffleBtnText}>Shuffle</Text>
            </Pressable>
            <Pressable onPress={handleSaveToLibrary} style={styles.shuffleBtn}>
              <Text
                style={[
                  styles.shuffleBtnText,
                  isSaved && { color: '#F5C98B' },
                ]}
              >
                {isSaved ? 'Saved' : 'Save'}
              </Text>
            </Pressable>
          </View>
        </View>

        <FlatList
          data={songs}
          keyExtractor={(item, index) => `${item.id}_${index}`}
          ListHeaderComponent={
            <Text style={styles.trackSectionTitle}>Tracks</Text>
          }
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          renderItem={({ item, index }) => (
            <Pressable
              onPress={() => playSongsList(songs, index, false)}
              style={styles.songRow}
            >
              <FastImage
                source={{ uri: getSongArtworkUrl(item.image) }}
                style={styles.songArt}
              />
              <View style={styles.songInfo}>
                <Text numberOfLines={1} style={styles.songTitle}>
                  {decodeHtmlEntities(item.name)}
                </Text>
                <Text numberOfLines={1} style={styles.songArtist}>
                  {getArtistsName(item.artists)}
                </Text>
              </View>
              <Text style={styles.songDuration}>
                {formatSeconds(item.duration)}
              </Text>
              <Pressable
                hitSlop={8}
                onPress={() => {
                  setSelectedSong(item);
                  songOptionsRef.current?.open();
                }}
              >
                <EllipsisVerticalIcon
                  size={moderateScale(18)}
                  color="#AAA6A7"
                />
              </Pressable>
            </Pressable>
          )}
        />

        <SongOptionsBottomSheet refRBSheet={songOptionsRef} item={selectedSong} />
      </View>
    </LayoutScreen>
  );
};

export default PlaylistDetailsScreen;
