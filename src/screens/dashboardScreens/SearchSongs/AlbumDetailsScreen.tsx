import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
  ListRenderItem,
  useWindowDimensions,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import {
  ArrowPathRoundedSquareIcon,
  ChevronLeftIcon,
  HeartIcon,
  PlayIcon,
} from 'react-native-heroicons/solid';
import { HeartIcon as HeartOutlineIcon } from 'react-native-heroicons/outline';
import LayoutScreen from '../../../common/LayoutScreen';
import SongOptionsBottomSheet from '../../../common/SongOptionsBottomSheet';
import { ColorList } from '../../../constants/colors';
import { RBSheetRef } from '../../../type/commonType';
import { AlbumDetails } from '../../../type/AlbumDetailsRespType';
import { SongResponseType } from '../../../type/SearchSongByQueryType';
import { getAlbumByIdOrLink } from '../../../services/albumService';
import {
  decodeHtmlEntities,
  formatSeconds,
  formatDurationWithUnits,
  getArtistsName,
} from '../../../utils/Utility';
import { playSongsList } from '../../../utils/playerService.utils';
import { useLibraryStore } from '../../../zustand/libraryStore';
import { fbToggleLikedAlbum } from '../../../services/firebaseLibraryService';
import { useToast } from 'react-native-toast-notifications';
import { styles } from '../../../styles/AlbumDetailsScreen.styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type AlbumDetailsScreenParams = {
  params: { albumId: string };
};

const formatPlayCount = (playCount: number) => {
  const units = ['', 'K', 'M', 'B', 'T'];
  let unitIndex = 0;
  let value = playCount;

  while (value >= 999.95 && unitIndex < units.length - 1) {
    value /= 1000;
    unitIndex += 1;
  }

  const formattedValue = Number.isInteger(value)
    ? value.toString()
    : value.toFixed(1).replace(/\.0$/, '');

  return `${formattedValue}${units[unitIndex]} plays`;
};

const AlbumDetailsScreen = ({ navigation, route }: { navigation: any; route: any }) => {

  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { height: windowHeight } = useWindowDimensions();
  const bannerHeight = windowHeight * 0.4;
  const { albumId } = route.params as AlbumDetailsScreenParams['params'];
  const [album, setAlbum] = useState<AlbumDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const songOptionsRef = useRef<RBSheetRef>(null);

  const likedAlbums = useLibraryStore(state => state.likedAlbums);
  const toggleLikeAlbum = useLibraryStore(state => state.toggleLikeAlbum);
  const isAlbumSaved = likedAlbums.some(a => a.id === albumId);

  const fetchAlbumDetails = async (isCurrentRequest: boolean) => {
    setIsLoading(true);
    setAlbum(null);
    setLoadError(null);
    try {
      const response = await getAlbumByIdOrLink(albumId);
      if (isCurrentRequest) {
        setAlbum(response.data);
      }
    } catch (error) {
      console.error('Error fetching album details:', error);
      if (isCurrentRequest) {
        setLoadError('We couldn’t load this album. Check your connection and try again.');
      }
    } finally {
      if (isCurrentRequest) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    let isCurrentRequest = true;

    fetchAlbumDetails(isCurrentRequest);
    return () => {
      isCurrentRequest = false;
    };
  }, [albumId, retryKey]);

  const playAlbum = async (shouldShuffle = false) => {
    if (!album?.songs.length) return;

    try {
      setPlaybackError(null);
      await playSongsList(album.songs, 0, shouldShuffle);
    } catch (error) {
      console.error('Failed to play album:', error);
      setPlaybackError('Could not start playback. Please try again.');
    }
  };

  const handleToggleSaveAlbum = async () => {
    if (!album) return;
    const artists =
      album.artists?.primary?.map(artist => decodeHtmlEntities(artist.name)).join(', ') ||
      album.artists?.all?.map(artist => decodeHtmlEntities(artist.name)).join(', ') ||
      'Various artists';
    const albumSummary = {
      id: album.id,
      name: decodeHtmlEntities(album.name),
      artists,
      image: album.image,
      year: album.year,
      songCount: album.songCount,
      language: album.language,
    };
    const saved = toggleLikeAlbum(albumSummary);
    toast.show(
      saved ? 'Album saved to Library' : 'Album removed from Library',
      { type: saved ? 'success' : 'normal' },
    );
    await fbToggleLikedAlbum(albumSummary, saved);
  };

  const openSongOptions = (song: SongResponseType) => {
    setSelectedSong(song);
    songOptionsRef.current?.open();
  };

  const renderSong: ListRenderItem<SongResponseType> = ({ item, index }) => {
    const imageUri = item.image?.[2]?.url ?? item.image?.[0]?.url;
    const artistName = getArtistsName(item.artists);

    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Song ${index + 1}: ${decodeHtmlEntities(item.name)} by ${artistName}${item.playCount != null ? `, ${formatPlayCount(item.playCount)}` : ''}`}
        onPress={() => openSongOptions(item)}
        style={({ pressed }) => [
          styles.songRow,
          pressed && styles.songRowPressed,
        ]}
      >
        {imageUri ? (
          <FastImage
            source={{ uri: imageUri }}
            resizeMode="cover"
            style={styles.songArtwork}
          />
        ) : (
          <View style={[styles.songArtwork, styles.songArtworkPlaceholder]}>
            <PlayIcon size={16} color="#A7A7B0" />
          </View>
        )}
        <View style={styles.songInfo}>
          <Text numberOfLines={1} style={styles.songTitle}>
            {decodeHtmlEntities(item.name)}
          </Text>
          <Text numberOfLines={1} style={styles.songArtist}>
            {artistName}
          </Text>
          {item.playCount != null && (
            <Text numberOfLines={1} style={styles.songPlayCount}>
              {formatPlayCount(item.playCount)}
            </Text>
          )}
        </View>
        {item.explicitContent && (
          <View style={styles.explicitBadge}>
            <Text style={styles.explicitText}>E</Text>
          </View>
        )}
        <Text style={styles.songDuration}>{formatSeconds(item.duration)}</Text>
      </Pressable>
    );
  };

  const renderBanner = () => {
    if (!album) return null;
    const cover = album.image?.[2]?.url ?? album.image?.[0]?.url;
    const artists =
      album.artists?.primary?.map(artist => artist.name).join(', ') ||
      album.artists?.all?.map(artist => artist.name).join(', ') ||
      'Various artists';
    const totalDuration = album.songs.reduce(
      (total, song) => total + song.duration,
      0,
    );
    return (
      <View
        style={[
          styles.banner,
          { height: bannerHeight, paddingTop: insets.top },
        ]}
      >
        {cover && (
          <FastImage
            source={{ uri: cover }}
            resizeMode="cover"
            style={styles.heroBackdrop}
            pointerEvents="none"
          />
        )}
        <LinearGradient
          colors={[
            'rgba(13,12,15,0.40)',
            'rgba(13,12,15,0.88)',
            '#0B0B0B',
          ]}
          locations={[0, 0.65, 1]}
          style={styles.heroOverlay}
          pointerEvents="none"
        />
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={navigation.goBack}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.controlPressed,
            ]}
          >
            <ChevronLeftIcon size={22} color={ColorList.white} />
          </Pressable>
          <Text style={styles.topBarTitle}>ALBUM</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isAlbumSaved ? 'Remove saved album' : 'Save album'}
            onPress={handleToggleSaveAlbum}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.controlPressed,
            ]}
          >
            {isAlbumSaved ? (
              <HeartIcon size={20} color="#FF5C77" />
            ) : (
              <HeartOutlineIcon size={20} color={ColorList.white} />
            )}
          </Pressable>
        </View>
        <View style={styles.bannerContent}>
          <View style={styles.heroContent}>
            <View style={styles.coverShadow}>
              {cover ? (
                <FastImage
                  source={{ uri: cover }}
                  resizeMode="cover"
                  style={styles.cover}
                />
              ) : (
                <View style={[styles.cover, styles.coverPlaceholder]}>
                  <PlayIcon size={42} color="#A7A7B0" />
                </View>
              )}
            </View>
            <View style={styles.heroText}>
              <View style={styles.albumTypeBadge}>
                <Text style={styles.albumTypeText}>
                  {album.type || 'ALBUM'}
                </Text>
              </View>
              <Text style={styles.albumTitle} numberOfLines={2}>
                {decodeHtmlEntities(album.name)}
              </Text>
              <Text style={styles.albumArtists} numberOfLines={1}>
                {artists}
              </Text>
              <Text style={styles.albumMetadata} numberOfLines={1}>
                {[album.year, `${album.songCount} tracks`, formatDurationWithUnits(totalDuration)]
                  .filter(Boolean)
                  .join('  ·  ')}
              </Text>
              {!!album.language && (
                <View style={styles.albumBadgeRow}>
                  <Text style={styles.albumLanguage}>
                    {album.language.toUpperCase()}
                  </Text>
                  {album.explicitContent && (
                    <View style={styles.explicitBadge}>
                      <Text style={styles.explicitText}>E</Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          </View>
          <View style={styles.actionRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Play album"
              disabled={!album.songs.length}
              onPress={() => playAlbum()}
              style={({ pressed }) => [
                styles.playButton,
                pressed && styles.controlPressed,
                !album.songs.length && styles.disabledButton,
              ]}
            >
              <PlayIcon size={20} color="#101010" />
              <Text style={styles.playButtonText}>Play</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Shuffle album"
              disabled={!album.songs.length}
              onPress={() => playAlbum(true)}
              style={({ pressed }) => [
                styles.shuffleButton,
                pressed && styles.controlPressed,
                !album.songs.length && styles.disabledButton,
              ]}
            >
              <ArrowPathRoundedSquareIcon size={20} color="#F5C98B" />
              <Text style={styles.shuffleButtonText}>Shuffle</Text>
            </Pressable>
          </View>
          {!!playbackError && (
            <Text accessibilityRole="alert" style={styles.playbackError}>
              {playbackError}
            </Text>
          )}
          {!!album.description && (
            <Text style={styles.albumDescription} numberOfLines={1}>
              {decodeHtmlEntities(album.description)}
            </Text>
          )}
        </View>
      </View>
    );
  };

  const renderTrackHeader = () => {
    if (!album) return null;

    return (
      <View style={styles.trackSectionHeader}>
        <Text style={styles.trackSectionTitle}>Tracklist</Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <LayoutScreen>
        <View style={{ ...styles.screen, justifyContent: 'center' }}>
          <LinearGradient
            colors={['#24170F', '#120F12', '#0B0B0B']}
            locations={[0, 0.42, 1]}
            style={[
              styles.heroGlow,
              styles.heroGlowFullScreen,
              {
                top: -insets.top,
                height: '110%',
              },
            ]}
            pointerEvents="none"
          />
          <ActivityIndicator size="large" color="#F5C98B" />
        </View>
      </LayoutScreen>
    );
  }

  if (loadError || !album) {
    return (
      <LayoutScreen>
        <View style={styles.screen}>
          <LinearGradient
            colors={['#24170F', '#120F12', '#0B0B0B']}
            locations={[0, 0.42, 1]}
            style={[
              styles.heroGlow,
              styles.heroGlowFullScreen,
              {
                top: -insets.top,
                height: '110%',
              },
            ]}
            pointerEvents="none"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={navigation.goBack}
            style={({ pressed }) => [
              styles.backButton,
              styles.errorBackButton,
              pressed && styles.controlPressed,
            ]}
          >
            <ChevronLeftIcon size={22} color={ColorList.white} />
          </Pressable>
          <View style={styles.errorContent}>
            <Text style={styles.errorTitle}>
              {loadError ? 'Album unavailable' : 'Album not found'}
            </Text>
            <Text style={styles.errorMessage}>
              {loadError ?? 'This album could not be found.'}
            </Text>
            {!!loadError && (
              <Pressable
                accessibilityRole="button"
                onPress={() => setRetryKey(value => value + 1)}
                style={({ pressed }) => [
                  styles.retryButton,
                  pressed && styles.controlPressed,
                ]}
              >
                <Text style={styles.retryButtonText}>Try again</Text>
              </Pressable>
            )}
          </View>
        </View>
      </LayoutScreen>
    );
  }

  return (
    <LayoutScreen edges={['right']}>
      <View style={styles.screen}>
        <LinearGradient
          colors={['#24170F', '#120F12', '#0B0B0B']}
          locations={[0, 0.42, 1]}
          style={[
            styles.heroGlow,
            styles.heroGlowFullScreen,
            {
              top: -insets.top,
              height: '110%',
            },
          ]}
          pointerEvents="none"
        />
        {renderBanner()}
        <FlatList
          style={styles.trackList}
          data={album.songs}
          keyExtractor={(item, index) => `${item.id}_${index}`}
          renderItem={renderSong}
          ListHeaderComponent={renderTrackHeader}
          ListEmptyComponent={
            <Text style={styles.emptyTracks}>
              No tracks are available for this album.
            </Text>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={7}
        />
        <SongOptionsBottomSheet
          refRBSheet={songOptionsRef}
          item={selectedSong}
        />
      </View>
    </LayoutScreen>
  );
};

export default AlbumDetailsScreen;