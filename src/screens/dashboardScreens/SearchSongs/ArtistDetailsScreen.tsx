import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import {
  ArrowPathRoundedSquareIcon,
  CheckBadgeIcon,
  ChevronLeftIcon,
  EllipsisVerticalIcon,
  HeartIcon,
  PlayIcon,
} from 'react-native-heroicons/solid';
import { HeartIcon as HeartOutlineIcon } from 'react-native-heroicons/outline';
import LayoutScreen from '../../../common/LayoutScreen';
import SongOptionsBottomSheet from '../../../common/SongOptionsBottomSheet';
import { ColorList } from '../../../constants/colors';
import { getArtistById } from '../../../services/artistService';
import { ArtistDetails } from '../../../type/ArtistDetailsRespType';
import { SongResponseType } from '../../../type/SearchSongByQueryType';
import { AllAlbums } from '../../../type/SearchAlbumsRespType';
import { RBSheetRef } from '../../../type/commonType';
import {
  decodeHtmlEntities,
  formatCompactNumber,
  formatSeconds,
  getArtistsName,
  getSongArtworkUrl,
} from '../../../utils/Utility';
import { playSongsList } from '../../../utils/playerService.utils';
import { useLibraryStore } from '../../../zustand/libraryStore';
import { fbToggleFollowedArtist } from '../../../services/firebaseLibraryService';
import { ScreenNames } from '../../../common/ScreenNames';
import { useToast } from 'react-native-toast-notifications';

const GUTTER = moderateScale(16);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: ColorList.bg,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: ColorList.bg,
    paddingHorizontal: moderateScale(28),
  },
  heroContainer: {
    flexShrink: 0,
    paddingBottom: moderateScale(16),
    overflow: 'hidden',
    borderBottomLeftRadius: moderateScale(24),
    borderBottomRightRadius: moderateScale(24),
    backgroundColor: '#151216',
  },
  heroBackdrop: {
    ...StyleSheet.absoluteFill,
    opacity: 0.35,
  },
  topBar: {
    height: moderateScale(48),
    paddingHorizontal: GUTTER,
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
  topLabel: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: moderateScale(10),
    fontWeight: '800',
    letterSpacing: moderateScale(1.6),
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: GUTTER,
    marginTop: moderateScale(8),
    gap: moderateScale(14),
  },
  avatarFrame: {
    width: moderateScale(94),
    height: moderateScale(94),
    borderRadius: 999,
    padding: moderateScale(3),
    borderWidth: 2,
    borderColor: 'rgba(245, 201, 139, 0.7)',
    backgroundColor: '#1F1B1D',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
  heroMeta: {
    flex: 1,
    gap: moderateScale(5),
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  artistName: {
    color: ColorList.white,
    fontSize: moderateScale(21),
    fontWeight: '800',
    flexShrink: 1,
  },
  fansText: {
    color: '#CFC7C4',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  langPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(3),
    borderRadius: 999,
    backgroundColor: 'rgba(245,201,139,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(245,201,139,0.3)',
  },
  langText: {
    color: '#F5C98B',
    fontSize: moderateScale(9),
    fontWeight: '800',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
    paddingHorizontal: GUTTER,
    marginTop: moderateScale(14),
  },
  playBtn: {
    flex: 1.2,
    height: moderateScale(42),
    borderRadius: moderateScale(14),
    backgroundColor: '#F5C98B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
  },
  playBtnText: {
    color: '#17120E',
    fontSize: moderateScale(13),
    fontWeight: '800',
  },
  secondaryBtn: {
    flex: 1,
    height: moderateScale(42),
    borderRadius: moderateScale(14),
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
  },
  secondaryBtnActive: {
    backgroundColor: 'rgba(245, 201, 139, 0.16)',
    borderColor: 'rgba(245, 201, 139, 0.45)',
  },
  secondaryBtnText: {
    color: ColorList.white,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  followingText: {
    color: '#F5C98B',
  },
  scrollList: {
    flex: 1,
  },
  sectionHeaderWrap: {
    paddingHorizontal: GUTTER,
    paddingTop: moderateScale(18),
    paddingBottom: moderateScale(8),
  },
  section: {
    marginTop: moderateScale(22),
  },
  sectionTitle: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '800',
    paddingHorizontal: GUTTER,
    marginBottom: moderateScale(10),
  },
  sectionTitleNoMargin: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
  songRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateScale(9),
    paddingHorizontal: GUTTER,
    gap: moderateScale(12),
  },
  songRowPressed: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  rankText: {
    width: moderateScale(18),
    color: '#8E888B',
    fontSize: moderateScale(12),
    fontWeight: '700',
    textAlign: 'center',
  },
  songArt: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(10),
    backgroundColor: '#242226',
  },
  songInfo: {
    flex: 1,
    gap: moderateScale(3),
  },
  songTitle: {
    color: ColorList.white,
    fontSize: moderateScale(14),
    fontWeight: '700',
  },
  songMeta: {
    color: '#A59E9B',
    fontSize: moderateScale(11),
  },
  songDuration: {
    color: '#9C9694',
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  horizontalList: {
    paddingHorizontal: GUTTER,
    gap: moderateScale(12),
  },
  albumCard: {
    width: moderateScale(132),
    gap: moderateScale(6),
  },
  albumArt: {
    width: moderateScale(132),
    height: moderateScale(132),
    borderRadius: moderateScale(16),
    backgroundColor: '#232024',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  albumName: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  albumYear: {
    color: '#958E8B',
    fontSize: moderateScale(11),
  },
  simCard: {
    width: moderateScale(96),
    alignItems: 'center',
    gap: moderateScale(6),
  },
  simArt: {
    width: moderateScale(84),
    height: moderateScale(84),
    borderRadius: 999,
    backgroundColor: '#232024',
    borderWidth: 1,
    borderColor: 'rgba(245,201,139,0.28)',
  },
  simName: {
    color: ColorList.white,
    fontSize: moderateScale(12),
    fontWeight: '600',
    textAlign: 'center',
  },
  bioCard: {
    marginHorizontal: GUTTER,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  bioText: {
    color: '#CFC7C4',
    fontSize: moderateScale(12.5),
    lineHeight: moderateScale(19),
  },
  errorTitle: {
    color: ColorList.white,
    fontSize: moderateScale(19),
    fontWeight: '800',
    marginBottom: moderateScale(8),
  },
  errorSub: {
    color: '#A7A1A4',
    fontSize: moderateScale(13),
    textAlign: 'center',
    marginBottom: moderateScale(18),
  },
  errorActions: {
    flexDirection: 'row',
    gap: moderateScale(12),
  },
  retryBtn: {
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
    borderRadius: 999,
    backgroundColor: '#F5C98B',
  },
  backBtnAlt: {
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  retryText: {
    color: '#17120E',
    fontWeight: '800',
    fontSize: moderateScale(13),
  },
  backBtnAltText: {
    color: ColorList.white,
  },
});

const ArtistDetailsScreen = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { artistId, artistName, artistImage } = route.params as {
    artistId: string;
    artistName?: string;
    artistImage?: string;
  };

  const [artist, setArtist] = useState<ArtistDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const songOptionsRef = useRef<RBSheetRef>(null);

  const followedArtists = useLibraryStore(s => s.followedArtists);
  const toggleFollowArtist = useLibraryStore(s => s.toggleFollowArtist);
  const isFollowed = useMemo(
    () => followedArtists.some(a => a.id === artistId),
    [followedArtists, artistId],
  );

  const loadArtist = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await getArtistById(artistId, 0, 20, 15);
      if (resp?.success && resp?.data) {
        setArtist(resp.data);
      } else {
        setError('Could not load artist details.');
      }
    } catch {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [artistId]);

  useEffect(() => {
    loadArtist();
  }, [loadArtist]);

  const displayName = decodeHtmlEntities(artist?.name ?? artistName ?? 'Artist');
  const displayImage = getSongArtworkUrl(artist?.image) || artistImage || '';
  const topSongs = useMemo(() => artist?.topSongs ?? [], [artist?.topSongs]);
  const topAlbums = useMemo(() => artist?.topAlbums ?? [], [artist?.topAlbums]);
  const similarArtists = useMemo(
    () => artist?.similarArtists ?? [],
    [artist?.similarArtists],
  );

  const handleToggleFollow = async () => {
    const artistSummary = {
      id: artist?.id ?? artistId,
      name: displayName,
      image:
        artist?.image ??
        (displayImage ? [{ quality: '500x500', url: displayImage }] : []),
      role: artist?.dominantType ?? 'Artist',
      followerCount: artist?.followerCount ?? null,
      isVerified: artist?.isVerified ?? false,
    };
    const nowFollowed = toggleFollowArtist(artistSummary);
    toast.show(
      nowFollowed ? `Following ${displayName}` : `Unfollowed ${displayName}`,
      { type: nowFollowed ? 'success' : 'normal' },
    );
    await fbToggleFollowedArtist(artistSummary, nowFollowed);
  };

  const renderSongItem: ListRenderItem<SongResponseType> = useCallback(
    ({ item: song, index: idx }) => (
      <Pressable
        onPress={() => playSongsList(topSongs, idx, false)}
        style={({ pressed }) => [
          styles.songRow,
          pressed && styles.songRowPressed,
        ]}
      >
        <Text style={styles.rankText}>{idx + 1}</Text>
        <FastImage
          source={{ uri: getSongArtworkUrl(song.image) }}
          style={styles.songArt}
        />
        <View style={styles.songInfo}>
          <Text numberOfLines={1} style={styles.songTitle}>
            {decodeHtmlEntities(song.name)}
          </Text>
          <Text numberOfLines={1} style={styles.songMeta}>
            {song.playCount != null
              ? `${formatCompactNumber(song.playCount)} plays`
              : getArtistsName(song.artists)}
          </Text>
        </View>
        <Text style={styles.songDuration}>{formatSeconds(song.duration)}</Text>
        <Pressable
          hitSlop={8}
          onPress={() => {
            setSelectedSong(song);
            songOptionsRef.current?.open();
          }}
        >
          <EllipsisVerticalIcon size={moderateScale(18)} color="#A59E9B" />
        </Pressable>
      </Pressable>
    ),
    [topSongs],
  );

  if (isLoading) {
    return (
      <LayoutScreen>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#F5C98B" />
        </View>
      </LayoutScreen>
    );
  }

  if (error || !artist) {
    return (
      <LayoutScreen>
        <View style={styles.centered}>
          <Text style={styles.errorTitle}>Artist Unavailable</Text>
          <Text style={styles.errorSub}>
            {error ?? 'Could not find this artist.'}
          </Text>
          <View style={styles.errorActions}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={[styles.retryBtn, styles.backBtnAlt]}
            >
              <Text style={[styles.retryText, styles.backBtnAltText]}>Back</Text>
            </Pressable>
            <Pressable onPress={loadArtist} style={styles.retryBtn}>
              <Text style={styles.retryText}>Retry</Text>
            </Pressable>
          </View>
        </View>
      </LayoutScreen>
    );
  }

  const bioSummary = artist.bio?.find(b => b?.text)?.text;

  const renderFooter = () => (
    <>
      {topAlbums.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Albums</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={topAlbums}
            keyExtractor={(album: AllAlbums) => album.id}
            contentContainerStyle={styles.horizontalList}
            initialNumToRender={4}
            maxToRenderPerBatch={4}
            windowSize={3}
            renderItem={({ item: album }) => (
              <Pressable
                onPress={() =>
                  navigation.push(ScreenNames.AlbumDetailsScreen, {
                    albumId: album.id,
                  })
                }
                style={styles.albumCard}
              >
                <FastImage
                  source={{ uri: getSongArtworkUrl(album.image) }}
                  style={styles.albumArt}
                />
                <Text numberOfLines={1} style={styles.albumName}>
                  {decodeHtmlEntities(album.name)}
                </Text>
                <Text style={styles.albumYear}>
                  {[album.year, album.language?.toUpperCase()]
                    .filter(Boolean)
                    .join(' · ')}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )}

      {similarArtists.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fans Also Like</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={similarArtists}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.horizontalList}
            initialNumToRender={5}
            maxToRenderPerBatch={5}
            windowSize={3}
            renderItem={({ item }) => (
              <Pressable
                onPress={() =>
                  navigation.push(ScreenNames.ArtistDetailsScreen, {
                    artistId: item.id,
                    artistName: decodeHtmlEntities(item.name),
                    artistImage: getSongArtworkUrl(item.image),
                  })
                }
                style={styles.simCard}
              >
                <FastImage
                  source={{ uri: getSongArtworkUrl(item.image) }}
                  style={styles.simArt}
                />
                <Text numberOfLines={2} style={styles.simName}>
                  {decodeHtmlEntities(item.name)}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )}

      {!!bioSummary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.bioCard}>
            <Text style={styles.bioText}>{decodeHtmlEntities(bioSummary)}</Text>
          </View>
        </View>
      )}
    </>
  );

  return (
    <LayoutScreen edges={['right']}>
      <View style={styles.screen}>
        {/* Static Hero up to Play / Shuffle / Follow */}
        <View
          style={[
            styles.heroContainer,
            { paddingTop: insets.top + moderateScale(6) },
          ]}
        >
          {!!displayImage && (
            <FastImage
              source={{ uri: displayImage }}
              style={styles.heroBackdrop}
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
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.iconBtn}
            >
              <ChevronLeftIcon
                size={moderateScale(20)}
                color={ColorList.white}
              />
            </Pressable>
            <Text style={styles.topLabel}>ARTIST</Text>
            <Pressable onPress={handleToggleFollow} style={styles.iconBtn}>
              {isFollowed ? (
                <HeartIcon size={moderateScale(20)} color="#FF5C77" />
              ) : (
                <HeartOutlineIcon
                  size={moderateScale(20)}
                  color={ColorList.white}
                />
              )}
            </Pressable>
          </View>

          <View style={styles.profileRow}>
            <View style={styles.avatarFrame}>
              <FastImage
                source={{ uri: displayImage }}
                style={styles.avatarImg}
                resizeMode="cover"
              />
            </View>
            <View style={styles.heroMeta}>
              <View style={styles.nameRow}>
                <Text style={styles.artistName} numberOfLines={2}>
                  {displayName}
                </Text>
                {artist.isVerified && (
                  <CheckBadgeIcon size={moderateScale(20)} color="#7EE7FA" />
                )}
              </View>
              {artist.followerCount != null && (
                <Text style={styles.fansText}>
                  {formatCompactNumber(artist.followerCount)} listeners
                </Text>
              )}
              {!!artist.dominantLanguage && (
                <View style={styles.langPill}>
                  <Text style={styles.langText}>{artist.dominantLanguage}</Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              disabled={!topSongs.length}
              onPress={() => playSongsList(topSongs, 0, false)}
              style={styles.playBtn}
            >
              <PlayIcon size={moderateScale(18)} color="#17120E" />
              <Text style={styles.playBtnText}>Play</Text>
            </Pressable>
            <Pressable
              disabled={!topSongs.length}
              onPress={() => playSongsList(topSongs, 0, true)}
              style={styles.secondaryBtn}
            >
              <ArrowPathRoundedSquareIcon
                size={moderateScale(18)}
                color="#F5C98B"
              />
              <Text style={styles.secondaryBtnText}>Shuffle</Text>
            </Pressable>
            <Pressable
              onPress={handleToggleFollow}
              style={[
                styles.secondaryBtn,
                isFollowed && styles.secondaryBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.secondaryBtnText,
                  isFollowed && styles.followingText,
                ]}
              >
                {isFollowed ? 'Following' : 'Follow'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Scrollable Content Below Hero */}
        <FlatList
          style={styles.scrollList}
          data={topSongs}
          keyExtractor={(item, index) => `${item.id}_${index}`}
          renderItem={renderSongItem}
          ListHeaderComponent={
            topSongs.length > 0 ? (
              <View style={styles.sectionHeaderWrap}>
                <Text style={styles.sectionTitleNoMargin}>Top Songs</Text>
              </View>
            ) : undefined
          }
          ListFooterComponent={renderFooter}
          contentContainerStyle={{
            paddingBottom: insets.bottom + moderateScale(40),
          }}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          maxToRenderPerBatch={8}
          windowSize={5}
          removeClippedSubviews
        />

        <SongOptionsBottomSheet refRBSheet={songOptionsRef} item={selectedSong} />
      </View>
    </LayoutScreen>
  );
};

export default ArtistDetailsScreen;
