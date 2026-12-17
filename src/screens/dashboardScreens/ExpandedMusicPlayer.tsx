/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  Dimensions,
  Easing,
  StyleSheet,
  BackHandler,
  Modal,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet from '@gorhom/bottom-sheet';
import FastImage from '@d11/react-native-fast-image';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';
import {
  ChevronLeftIcon,
  HeartIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import { HeartIcon as HeartIconSolid } from 'react-native-heroicons/solid';
import TextTicker from 'react-native-text-ticker';
import { styles } from '../../styles/ExpandedMusicPlayer.styles';
import {
  decodeHtmlEntities,
  formatCompactNumber,
  formatDurationWithUnits,
  getArtistsImageUrl,
} from '../../utils/Utility';
import ArtistLanguageBS from '../../common/ArtistLanguageBS';
import { RBSheetRef } from '../../type/commonType';
import SongsQueueBottomSheet from '../../common/SongsQueueBottomSheet';
import PlaybackControls from '../../common/PlaybackControls';
import { useQueueStore } from '../../zustand/queueStore';
import LikeShareDownloadComponent from '../../common/components/LikeShareDownloadComponent';
import { SongResponseType } from '../../type/SearchSongByQueryType';
import SongOptionsBottomSheet from '../../common/SongOptionsBottomSheet';
import { getSongById } from '../../services/songsService';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from 'react-native-size-matters';
import { useLibraryStore } from '../../zustand/libraryStore';
import { fbToggleLikedSong } from '../../services/firebaseLibraryService';
import {
  applyPlaybackRate,
  loadRadioSuggestionsForSong,
} from '../../utils/playerService.utils';
import { useToast } from 'react-native-toast-notifications';
import { NavigationContext } from '@react-navigation/native';
import { ScreenNames } from '../../common/ScreenNames';
import {
  extractVideoIdFromTrackId,
  isYoutubeTrackId,
  mapYoutubeItemToSongResponse,
} from '../../services/youtubeService';
import { useYoutubeImportStore } from '../../zustand/youtubeImportStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const isSmallDevice = SCREEN_WIDTH < 375;

export const spacing = {
  xs: isSmallDevice ? 4 : 6,
  sm: isSmallDevice ? 6 : 8,
  md: isSmallDevice ? 12 : 16,
  lg: isSmallDevice ? 16 : 20,
  xl: isSmallDevice ? 20 : 24,
  xxl: isSmallDevice ? 24 : 30,
};

export const sizes = {
  artworkWidth: SCREEN_WIDTH * (isSmallDevice ? 0.65 : 0.7),
  playButtonSize: isSmallDevice ? 60 : 65,
  iconSize: isSmallDevice ? 18 : 20,
  heartIconSize: isSmallDevice ? 20 : 22,
  controlIconSize: isSmallDevice ? 24 : 26,
};

const SLEEP_OPTIONS = [
  { label: 'Off', minutes: null as number | null },
  { label: '5 min', minutes: 5 },
  { label: '15 min', minutes: 15 },
  { label: '30 min', minutes: 30 },
  { label: '45 min', minutes: 45 },
  { label: '60 min', minutes: 60 },
  { label: 'End of current track', minutes: -1 },
];

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: '#16151B',
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    padding: moderateScale(20),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    gap: moderateScale(12),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: moderateScale(4),
  },
  title: {
    color: ColorList.white,
    fontSize: moderateScale(17),
    fontWeight: '800',
  },
  optionBtn: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionBtnActive: {
    backgroundColor: 'rgba(245, 201, 139, 0.16)',
    borderColor: 'rgba(245, 201, 139, 0.5)',
  },
  optionText: {
    color: ColorList.white,
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  optionTextActive: {
    color: '#F5C98B',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: moderateScale(8),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  infoLabel: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  infoValue: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '700',
    maxWidth: '65%',
    textAlign: 'right',
  },
  navBtn: {
    flex: 1,
    paddingVertical: moderateScale(11),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(245, 201, 139, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(245, 201, 139, 0.35)',
    alignItems: 'center',
  },
  navBtnText: {
    color: '#F5C98B',
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  qualityTag: {
    marginTop: moderateScale(4),
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(2),
    borderRadius: 999,
    backgroundColor: 'rgba(245, 201, 139, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(245, 201, 139, 0.3)',
  },
  qualityText: {
    color: '#F5C98B',
    fontSize: moderateScale(9),
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});

export const ExpandedMusicPlayer = () => {
  const navigation = useContext(NavigationContext);
  const toast = useToast();
  const collapse = usePlayerStore(s => s.collapse);
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const {
    activeTrack,
    audioQuality,
    playbackRate,
    sleepTimerEndAt,
    setSleepTimerEndAt,
  } = usePlayerStore();
  const { songsQueue } = useQueueStore();
  const likedSongs = useLibraryStore(s => s.likedSongs);
  const toggleLikeSong = useLibraryStore(s => s.toggleLikeSong);
  const youtubeImports = useYoutubeImportStore(s => s.imports);

  const queuePeekHeight = windowHeight * 0.11;
  const contentHeight = Math.max(
    0,
    windowHeight -
      insets.top -
      insets.bottom -
      moderateScale(58) -
      queuePeekHeight -
      spacing.sm * 2,
  );
  const artworkSize = Math.min(
    windowWidth * 0.7,
    contentHeight * 0.48,
    windowWidth - spacing.md * 2,
    340,
  );

  const artistBSref = useRef<RBSheetRef>(null);
  const songsBSRef = useRef<BottomSheet>(null);
  const playlistBSRef = useRef<RBSheetRef>(null);

  const [selectedArtistUrl, setSelectedArtistUrl] = useState('');
  const [selectedArtistName, setSelectedArtistName] = useState('');

  const songsBSIndexRef = useRef(0);
  const [currentSongForPl, setCurrentSongForPl] = useState<SongResponseType>();
  const [showSleepModal, setShowSleepModal] = useState(false);
  const [showSpeedModal, setShowSpeedModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [isLoadingRadio, setIsLoadingRadio] = useState(false);
  const [nowTick, setNowTick] = useState(Date.now());

  const activeSongFromQueue = useMemo(
    () => songsQueue.find(s => s.id === String(activeTrack?.id ?? '')),
    [songsQueue, activeTrack?.id],
  );

  const isLiked = useMemo(
    () =>
      activeTrack?.id
        ? likedSongs.some(s => s.id === String(activeTrack.id))
        : false,
    [likedSongs, activeTrack?.id],
  );

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (!sleepTimerEndAt || sleepTimerEndAt === -1) return;
    const timer = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [sleepTimerEndAt]);

  const sleepTimerLabel = useMemo(() => {
    if (!sleepTimerEndAt) return null;
    if (sleepTimerEndAt === -1) return 'Track end';
    const remainingSec = Math.max(
      0,
      Math.ceil((sleepTimerEndAt - nowTick) / 1000),
    );
    if (remainingSec <= 0) return null;
    const mins = Math.floor(remainingSec / 60);
    const secs = remainingSec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }, [sleepTimerEndAt, nowTick]);

  const handleCollapse = () => {
    Animated.timing(translateY, {
      toValue: SCREEN_HEIGHT,
      duration: 160,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      collapse();
    });
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (
          navigation &&
          typeof navigation.isFocused === 'function' &&
          !navigation.isFocused()
        ) {
          return false;
        }
        if (songsBSIndexRef.current > 0) {
          songsBSRef.current?.snapToIndex(0);
        } else {
          handleCollapse();
        }
        return true;
      },
    );

    return () => backHandler.remove();
  }, [navigation]);

  const artistData = activeTrack
    ? getArtistsImageUrl(activeTrack.artistFromAPI)
    : null;

  const activeYoutubeItem = useMemo(() => {
    const id = String(activeTrack?.id ?? '');
    if (!isYoutubeTrackId(id)) return undefined;
    const videoId = extractVideoIdFromTrackId(id);
    return youtubeImports.find(item => item.id === videoId);
  }, [activeTrack?.id, youtubeImports]);

  const resolveCurrentSongObject = async (): Promise<SongResponseType | undefined> => {
    if (activeSongFromQueue) return activeSongFromQueue;
    if (!activeTrack?.id) return undefined;
    const trackId = String(activeTrack.id);
    if (isYoutubeTrackId(trackId)) {
      return activeYoutubeItem
        ? mapYoutubeItemToSongResponse(activeYoutubeItem)
        : undefined;
    }
    try {
      const songDetails: SongResponseType[] = await getSongById(trackId);
      return songDetails?.[0];
    } catch {
      return undefined;
    }
  };

  const handleLikeToggle = async () => {
    const songObj = await resolveCurrentSongObject();
    if (!songObj) return;
    const nowLiked = toggleLikeSong(songObj);
    toast.show(
      nowLiked ? 'Added to Liked Songs' : 'Removed from Liked Songs',
      { type: nowLiked ? 'success' : 'normal' },
    );
    await fbToggleLikedSong(songObj, nowLiked);
  };

  const handleAddPlaylistClicked = async () => {
    const songObj = await resolveCurrentSongObject();
    if (!songObj) return;
    setCurrentSongForPl(songObj);
    playlistBSRef.current?.open();
  };

  const handleStartRadio = async () => {
    if (!activeTrack?.id || isLoadingRadio) return;
    setIsLoadingRadio(true);
    try {
      const added = await loadRadioSuggestionsForSong(
        String(activeTrack.id),
        8,
      );
      toast.show(
        added.length > 0
          ? `Added ${added.length} similar songs to queue`
          : 'No new suggestions found',
        { type: added.length > 0 ? 'success' : 'normal' },
      );
    } finally {
      setIsLoadingRadio(false);
    }
  };

  const handleSelectSleepOption = (minutes: number | null) => {
    if (minutes === null) {
      setSleepTimerEndAt(null);
      toast.show('Sleep timer off', { type: 'normal' });
    } else if (minutes === -1) {
      setSleepTimerEndAt(-1);
      toast.show('Will pause after this track', { type: 'success' });
    } else {
      setSleepTimerEndAt(Date.now() + minutes * 60 * 1000);
      toast.show(`Sleep timer set for ${minutes} min`, { type: 'success' });
    }
    setShowSleepModal(false);
  };

  const handleNavigateToAlbum = () => {
    const albumId = activeTrack?.albumId || activeSongFromQueue?.album?.id;
    if (!albumId || !navigation) return;
    setShowInfoModal(false);
    (navigation as any).navigate(ScreenNames.AlbumDetailsScreen, {
      albumId,
    });
  };

  const handleNavigateToArtist = (artistId?: string, name?: string, image?: string) => {
    const id = artistId || activeSongFromQueue?.artists?.primary?.[0]?.id;
    if (!id || !navigation) return false;
    setShowInfoModal(false);
    (navigation as any).navigate(ScreenNames.ArtistDetailsScreen, {
      artistId: id,
      artistName: name || activeSongFromQueue?.artists?.primary?.[0]?.name || '',
      artistImage: image || '',
    });
    return true;
  };

  const handleWatchYoutubeVideo = () => {
    if (!activeYoutubeItem || !navigation) return;
    collapse();
    (navigation as any).navigate(ScreenNames.YoutubeVideoPlayerScreen, {
      item: activeYoutubeItem,
    });
  };

  return (
    <View style={[StyleSheet.absoluteFill, { zIndex: 50, elevation: 50 }]}>
      <Animated.View
        style={[styles.container, { transform: [{ translateY }] }]}
      >
        {activeTrack?.artwork && (
          <FastImage
            source={{ uri: activeTrack.artwork }}
            resizeMode="cover"
            style={styles.backgroundArtwork}
            pointerEvents="none"
          />
        )}
        <LinearGradient
          colors={[
            'rgba(15,11,13,0.62)',
            'rgba(12,10,13,0.78)',
            '#080809',
          ]}
          locations={[0, 0.42, 1]}
          style={styles.backgroundGradient}
          pointerEvents="none"
        />

        <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
          <View style={styles.headerRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close player"
              onPress={() => handleCollapse()}
              style={({ pressed }) => [
                styles.headerAction,
                pressed && styles.headerActionPressed,
              ]}
            >
              <ChevronLeftIcon
                size={moderateScale(22)}
                color={ColorList.white}
              />
            </Pressable>
            <View style={styles.headerCopy}>
              <Text numberOfLines={1} style={styles.headerEyebrow}>
                NOW PLAYING
              </Text>
              <Pressable
                disabled={!activeTrack?.albumId && !activeSongFromQueue?.album?.id}
                onPress={handleNavigateToAlbum}
              >
                <Text style={styles.headerAlbum} numberOfLines={1}>
                  {decodeHtmlEntities(activeTrack?.album ?? 'Your library')}
                </Text>
              </Pressable>
              <View style={modalStyles.qualityTag}>
                <Text style={modalStyles.qualityText}>
                  {audioQuality.toUpperCase()}
                </Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={isLiked ? 'Unlike song' : 'Like song'}
              onPress={handleLikeToggle}
              style={({ pressed }) => [
                styles.headerAction,
                pressed && styles.headerActionPressed,
              ]}
            >
              {isLiked ? (
                <HeartIconSolid size={moderateScale(22)} color="#FF5C77" />
              ) : (
                <HeartIcon size={moderateScale(22)} color={ColorList.white} />
              )}
            </Pressable>
          </View>
        </View>

        <View
          style={[
            styles.content,
            {
              gap: Math.max(
                spacing.sm,
                Math.min(windowHeight * 0.02, spacing.xl),
              ),
              paddingBottom: queuePeekHeight + insets.bottom + spacing.sm,
            },
          ]}
        >
          <View style={styles.topSection}>
            <View
              style={[
                styles.artworkStage,
                { width: artworkSize, height: artworkSize },
              ]}
            >
              <FastImage
                source={{
                  uri: activeTrack?.artwork ?? '',
                }}
                resizeMode="cover"
                style={styles.artwork}
              />
            </View>

            <LikeShareDownloadComponent
              songName={activeTrack?.title ?? ''}
              songId={String(activeTrack?.id ?? '')}
              album={activeTrack?.album ?? ''}
              handleAddPlaylistClicked={handleAddPlaylistClicked}
              onOpenSleepTimer={() => setShowSleepModal(true)}
              sleepTimerLabel={sleepTimerLabel}
              onOpenSpeedModal={() => setShowSpeedModal(true)}
              playbackRate={playbackRate}
              onStartRadio={
                isYoutubeTrackId(String(activeTrack?.id ?? ''))
                  ? undefined
                  : handleStartRadio
              }
              isLoadingRadio={isLoadingRadio}
              onOpenSongInfo={() => setShowInfoModal(true)}
              onWatchVideo={
                activeYoutubeItem?.mp4Url ? handleWatchYoutubeVideo : undefined
              }
            />
          </View>

          <View style={styles.playerSection}>
            <View style={styles.meta}>
              <TextTicker
                scroll
                loop
                duration={15000}
                bounce={false}
                repeatSpacer={50}
                marqueeDelay={1000}
                style={styles.title}
              >
                {decodeHtmlEntities(activeTrack?.title ?? '')}
              </TextTicker>

              {artistData?.type === 'images' ? (
                <View style={styles.artistRow}>
                  {artistData.urls.map((uri, index) => {
                    const artistName = artistData.name[index];
                    const artistId = artistData.ids[index];
                    return (
                      <Pressable
                        key={`${uri}_${index}`}
                        style={({ pressed }) => [
                          styles.artistButton,
                          { transform: [{ scale: pressed ? 0.97 : 1 }] },
                        ]}
                        onPress={() => {
                          if (!handleNavigateToArtist(artistId, artistName, uri)) {
                            setSelectedArtistUrl(uri);
                            setSelectedArtistName(artistName);
                            setTimeout(() => {
                              artistBSref.current?.open();
                            }, 0);
                          }
                        }}
                      >
                        <FastImage
                          source={{ uri }}
                          style={styles.artistImage}
                        />
                      </Pressable>
                    );
                  })}
                </View>
              ) : (
                <Pressable
                  onPress={() => handleNavigateToArtist()}
                  disabled={!activeSongFromQueue?.artists?.primary?.[0]?.id}
                >
                  <Text numberOfLines={1} style={styles.subtitle}>
                    {decodeHtmlEntities(activeTrack?.artist ?? '')}
                  </Text>
                </Pressable>
              )}
            </View>

            <PlaybackControls />
          </View>
        </View>

        <SongsQueueBottomSheet
          songsList={songsQueue}
          songsQueueBSRef={songsBSRef}
          topInset={insets.top + moderateScale(72)}
          onIndexChange={index => {
            songsBSIndexRef.current = index;
          }}
        />
        <ArtistLanguageBS
          bsref={artistBSref}
          searchFor={`top ${selectedArtistName} Songs`}
          bottomSheettitle={selectedArtistName}
          isArtist={true}
          artistImageUrl={selectedArtistUrl}
        />

        <SongOptionsBottomSheet
          refRBSheet={playlistBSRef}
          item={currentSongForPl}
          showPlaylistDirectly={true}
        />

        {/* Sleep Timer Modal */}
        <Modal
          visible={showSleepModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowSleepModal(false)}
        >
          <Pressable
            style={modalStyles.overlay}
            onPress={() => setShowSleepModal(false)}
          >
            <Pressable style={modalStyles.card} onPress={() => {}}>
              <View style={modalStyles.header}>
                <Text style={modalStyles.title}>Sleep Timer</Text>
                <TouchableOpacity onPress={() => setShowSleepModal(false)}>
                  <XMarkIcon size={moderateScale(22)} color={ColorList.white} />
                </TouchableOpacity>
              </View>
              {SLEEP_OPTIONS.map(option => {
                const isSelected =
                  (option.minutes === null && !sleepTimerEndAt) ||
                  (option.minutes === -1 && sleepTimerEndAt === -1);
                return (
                  <Pressable
                    key={option.label}
                    onPress={() => handleSelectSleepOption(option.minutes)}
                    style={[
                      modalStyles.optionBtn,
                      isSelected && modalStyles.optionBtnActive,
                    ]}
                  >
                    <Text
                      style={[
                        modalStyles.optionText,
                        isSelected && modalStyles.optionTextActive,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </Pressable>
          </Pressable>
        </Modal>

        {/* Playback Speed Modal */}
        <Modal
          visible={showSpeedModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowSpeedModal(false)}
        >
          <Pressable
            style={modalStyles.overlay}
            onPress={() => setShowSpeedModal(false)}
          >
            <Pressable style={modalStyles.card} onPress={() => {}}>
              <View style={modalStyles.header}>
                <Text style={modalStyles.title}>Playback Speed</Text>
                <TouchableOpacity onPress={() => setShowSpeedModal(false)}>
                  <XMarkIcon size={moderateScale(22)} color={ColorList.white} />
                </TouchableOpacity>
              </View>
              {SPEED_OPTIONS.map(rate => {
                const isSelected = playbackRate === rate;
                return (
                  <Pressable
                    key={rate}
                    onPress={async () => {
                      await applyPlaybackRate(rate);
                      setShowSpeedModal(false);
                      toast.show(`Playback speed: ${rate}x`, { type: 'normal' });
                    }}
                    style={[
                      modalStyles.optionBtn,
                      isSelected && modalStyles.optionBtnActive,
                    ]}
                  >
                    <Text
                      style={[
                        modalStyles.optionText,
                        isSelected && modalStyles.optionTextActive,
                      ]}
                    >
                      {rate === 1 ? '1.0x (Normal)' : `${rate}x`}
                    </Text>
                  </Pressable>
                );
              })}
            </Pressable>
          </Pressable>
        </Modal>

        {/* Song Info Modal */}
        <Modal
          visible={showInfoModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowInfoModal(false)}
        >
          <Pressable
            style={modalStyles.overlay}
            onPress={() => setShowInfoModal(false)}
          >
            <Pressable style={modalStyles.card} onPress={() => {}}>
              <View style={modalStyles.header}>
                <Text style={modalStyles.title}>Track Details</Text>
                <TouchableOpacity onPress={() => setShowInfoModal(false)}>
                  <XMarkIcon size={moderateScale(22)} color={ColorList.white} />
                </TouchableOpacity>
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>Title</Text>
                <Text style={modalStyles.infoValue} numberOfLines={1}>
                  {decodeHtmlEntities(activeTrack?.title ?? '—')}
                </Text>
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>Artists</Text>
                <Text style={modalStyles.infoValue} numberOfLines={1}>
                  {decodeHtmlEntities(activeTrack?.artist ?? '—')}
                </Text>
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>Album</Text>
                <Text style={modalStyles.infoValue} numberOfLines={1}>
                  {decodeHtmlEntities(activeTrack?.album ?? '—')}
                </Text>
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>Duration</Text>
                <Text style={modalStyles.infoValue}>
                  {formatDurationWithUnits(
                    activeSongFromQueue?.duration ?? activeTrack?.duration ?? 0,
                  )}
                </Text>
              </View>
              {!!(activeSongFromQueue?.language || activeTrack?.language) && (
                <View style={modalStyles.infoRow}>
                  <Text style={modalStyles.infoLabel}>Language</Text>
                  <Text style={modalStyles.infoValue}>
                    {(
                      activeSongFromQueue?.language ||
                      activeTrack?.language ||
                      ''
                    ).toUpperCase()}
                  </Text>
                </View>
              )}
              {!!(activeSongFromQueue?.year || activeTrack?.year) && (
                <View style={modalStyles.infoRow}>
                  <Text style={modalStyles.infoLabel}>Year</Text>
                  <Text style={modalStyles.infoValue}>
                    {activeSongFromQueue?.year || activeTrack?.year}
                  </Text>
                </View>
              )}
              {(activeSongFromQueue?.playCount ?? activeTrack?.playCount) !=
                null && (
                <View style={modalStyles.infoRow}>
                  <Text style={modalStyles.infoLabel}>Total Plays</Text>
                  <Text style={modalStyles.infoValue}>
                    {formatCompactNumber(
                      activeSongFromQueue?.playCount ?? activeTrack?.playCount,
                    )}
                  </Text>
                </View>
              )}
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>Stream Quality</Text>
                <Text style={[modalStyles.infoValue, { color: '#F5C98B' }]}>
                  {audioQuality.toUpperCase()}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  gap: moderateScale(10),
                  marginTop: moderateScale(6),
                }}
              >
                {(activeTrack?.albumId || activeSongFromQueue?.album?.id) && (
                  <Pressable
                    onPress={handleNavigateToAlbum}
                    style={modalStyles.navBtn}
                  >
                    <Text style={modalStyles.navBtnText}>Open Album</Text>
                  </Pressable>
                )}
                {activeSongFromQueue?.artists?.primary?.[0]?.id && (
                  <Pressable
                    onPress={() => handleNavigateToArtist()}
                    style={modalStyles.navBtn}
                  >
                    <Text style={modalStyles.navBtnText}>Open Artist</Text>
                  </Pressable>
                )}
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      </Animated.View>
    </View>
  );
};
