import { moderateScale } from "react-native-size-matters";
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  Animated,
  Platform,
  Keyboard,
} from 'react-native';
import React, {
  RefObject,
  useRef,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { XMarkIcon } from 'react-native-heroicons/outline';
import RBSheet from 'react-native-raw-bottom-sheet';
import { RBSheetRef } from '../type/commonType';
import FastImage from '@d11/react-native-fast-image';
import SongOptionsView from './SongOptionsView';
import { SongResponseType } from '../type/SearchSongByQueryType';
import {
  generateUniqueId,
  getArtistsName,
  mapZustandSongRespToTrackPlayer,
} from '../utils/Utility';
import { ColorList } from '../constants/colors';
import { usePlayerStore } from '../zustand/playerStore';
import TrackPlayer, { Track } from 'react-native-track-player';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';
import PlaylistSelectionView from './SongOptionsBottomSheet/PlaylistSelectionView';
import CreatePlaylistScreen from './SongOptionsBottomSheet/CreatePlaylistScreen';
import { styles } from '../styles/SongOptionsBottomSheet.styles';
import { buildSongOptions } from './SongOptionsBottomSheet/songOptions';
import { useHistoryStore } from '../zustand/historyStore';
import { PlayListState, usePlaylistStore } from '../zustand/playlistStore';
import { useQueueStore } from '../zustand/queueStore';
import { useSearchStore } from '../zustand/searchStore';
import { ToastType, useToast } from 'react-native-toast-notifications';
import Toast from 'react-native-toast-notifications';
import {
  fbAddSongToPlaylist,
  fbCreatePlaylist,
  fbFetchPlaylistSongs,
} from '../services/firebasePlaylistService';

const SongOptionsBottomSheet = ({
  refRBSheet,
  item,
  handlePlaySongClick,
  showPlaylistDirectly = false,
}: {
  refRBSheet: RefObject<RBSheetRef | null>;
  item: SongResponseType | undefined;
  handlePlaySongClick?: () => void;
  showPlaylistDirectly?: boolean;
}) => {
  const [playlistName, setPlaylistName] = useState('');
  const [isAddingToPlaylist, setIsAddingToPlaylist] = useState(false);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState('');
  const [viewMode, setViewMode] = useState<'options' | 'playlist'>(
    showPlaylistDirectly ? 'playlist' : 'options',
  );
  const [isLiked, setIsLiked] = useState(false);
  const [showCreatePlaylistScreen, setShowCreatePlaylistScreen] =
    useState(false);
  const slideAnim = useRef(new Animated.Value(1000));
  const createSlideAnim = useRef(new Animated.Value(1000));

  const hydratePlaylistSongs = usePlaylistStore(
    state => state.hydratePlaylistSongs,
  );
  const insertSongsInQueue = useQueueStore(state => state.insertSongsInQueue);
  const clearSongQueue = useQueueStore(state => state.clearSongQueue);
  const setActiveTrack = usePlayerStore(state => state.setActiveTrack);
  const setShouldAutoPlay = useSearchStore(state => state.setShouldAutoPlay);
  const appendSongHistory = useHistoryStore(state => state.appendSongHistory);
  const playlists = usePlaylistStore(state => state.playlists);
  const appendSongToPlaylist = usePlaylistStore(
    state => state.appendSongToPlaylist,
  );
  const addPlaylist = usePlaylistStore(state => state.addPlaylist);

  const toast = useToast();
  const toastRef = useRef<ToastType>(null);

  useEffect(() => {
    Animated.timing(slideAnim.current, {
      toValue: viewMode === 'playlist' ? 0 : 1000,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [viewMode]);

  useEffect(() => {
    Animated.timing(createSlideAnim.current, {
      toValue: showCreatePlaylistScreen ? 0 : 1000,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [showCreatePlaylistScreen]);

  const resetBottomSheet = useCallback(() => {
    setPlaylistName('');
    setShowCreatePlaylistScreen(false);
    setViewMode(showPlaylistDirectly ? 'playlist' : 'options');
    slideAnim.current.setValue(showPlaylistDirectly ? 0 : 1000);
    createSlideAnim.current.setValue(1000);
  }, [showPlaylistDirectly]);

  const closeSheet = useCallback(() => {
    refRBSheet.current?.close();
  }, []);

  const handlePlaySong = useCallback(async () => {
    closeSheet();

    if (!item) {
      console.log('song not found');
      toast.show('Song not found!!', {
        type: 'danger',
      });
      return;
    }
    const newCurrentTrack: Track = mapZustandSongRespToTrackPlayer([item])[0];
    console.log("song playing ID: ", item)
    console.log("song playing ID current trcxk: ", newCurrentTrack)
    clearSongQueue();
    setShouldAutoPlay(true);
    insertSongsInQueue(item);
    await TrackPlayer.reset();
    setActiveTrack(newCurrentTrack);
    await TrackPlayer.add(newCurrentTrack);
    await TrackPlayer.play();

    appendSongHistory([item], 0, null);
    await addSongHistoryToFirebase(item);
    handlePlaySongClick?.();
  }, [
    item,
    clearSongQueue,
    setShouldAutoPlay,
    insertSongsInQueue,
    setActiveTrack,
    appendSongHistory,
    handlePlaySongClick,
  ]);

  const handleAddToPlaylistClick = useCallback(() => {
    setViewMode('playlist');
  }, []);

  const handleBackFromPlaylistView = useCallback(() => {
    if (showPlaylistDirectly) {
      closeSheet();
      return;
    }

    slideAnim.current.setValue(1000);
    setViewMode('options');
  }, [showPlaylistDirectly]);

  const handleBackFromCreateScreen = useCallback(() => {
    setPlaylistName('');
    setShowCreatePlaylistScreen(false);
    Keyboard.dismiss();
  }, []);

  const handleAddToExistingPlaylist = useCallback(
    async (playlistItem: PlayListState) => {
      try {
        setIsAddingToPlaylist(true);
        let songs = playlistItem.songList;

        if (!playlistItem.isHydrated) {
          setSelectedPlaylistId(playlistItem.id);
          setIsAddingToPlaylist(true);
          songs = await fbFetchPlaylistSongs(playlistItem.id);
          hydratePlaylistSongs(playlistItem.id, songs);
        }

        if (songs.length >= 100) {
          toastRef.current?.show('Max 100 songs are allowed!', {
            type: 'warning',
          });
          return;
        }

        if (!item) return;

        const songExists = songs.some(songItem => songItem.id === item.id);

        if (songExists) {
          toastRef.current?.show(
            `Song already exists in "${playlistItem.playlistName}"`,
            { type: 'warning' },
          );
          return;
        }

        closeSheet();
        await fbAddSongToPlaylist(playlistItem.id, item);
        appendSongToPlaylist(playlistItem.id, item);
        toast.show(`Song added to "${playlistItem.playlistName}"`, {
          type: 'success',
        });
      } catch (error) {
        console.error(error);

        toast.show('Failed to add song', {
          type: 'danger',
        });
      } finally {
        setIsAddingToPlaylist(false);
        setSelectedPlaylistId('');
      }
    },
    [item, appendSongToPlaylist, hydratePlaylistSongs, closeSheet, toast],
  );
  const normalizedName = playlistName.trim().toLowerCase();

  const alreadyExists = useMemo(
    () =>
      playlists.some(
        p => p.playlistName.trim().toLowerCase() === normalizedName,
      ),
    [playlists, normalizedName],
  );
  const handleCreatePlaylist = useCallback(async () => {
    if (!item || playlistName.trim().length === 0) return;

    if (alreadyExists) {
      toastRef?.current?.show(`"${playlistName.trim()}" already exists!`, {
        type: 'danger',
        animationType: 'slide-in',
        duration: 2000,
      });
      return;
    }
    closeSheet();

    const newPlaylistData: PlayListState = {
      id: generateUniqueId(),
      totalSongs: 1,
      playlistName: playlistName.trim(),
      songList: [item],
      isHydrated: true,
      thumbnailImage: item.image[2].url,
    };

    addPlaylist(newPlaylistData);
    toast.show(`"${playlistName.trim()}" playlist created!`, {
      type: 'success',
    });

    await fbCreatePlaylist(newPlaylistData);
  }, [item, playlistName, addPlaylist, toast, alreadyExists]);

  const handleLikeSong = useCallback(() => {
    setIsLiked(prev => !prev);
  }, []);

  const handleAddToQueue = useCallback(async () => {
    closeSheet();

    if (!item) return;

    insertSongsInQueue(item);
    await TrackPlayer.add(mapZustandSongRespToTrackPlayer([item]));
  }, [closeSheet, insertSongsInQueue, item]);

  const songOptions = useMemo(
    () =>
      buildSongOptions({
        item,
        isLiked,
        onPlay: handlePlaySong,
        onLike: handleLikeSong,
        onAddToPlaylist: handleAddToPlaylistClick,
        onAddToQueue: handleAddToQueue,
      }),
    [
      item,
      isLiked,
      handlePlaySong,
      handleLikeSong,
      handleAddToPlaylistClick,
      handleAddToQueue,
    ],
  );
  const songTitle = useMemo(
    () => item?.name?.replaceAll?.('&quot;', '"') ?? 'Unknown Song',
    [item],
  );
  return (
    <RBSheet
      ref={refRBSheet}
      useNativeDriver={false}
      height={moderateScale(420)}
      openDuration={250}
      closeDuration={200}
      closeOnPressMask={true}
      closeOnPressBack={true}
      onOpen={resetBottomSheet}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        container: {
          backgroundColor: '#1a1a1a',
          borderTopLeftRadius: moderateScale(20),
          borderTopRightRadius: moderateScale(20),
          overflow: 'visible',
        },
        draggableIcon: {
          backgroundColor: '#666',
          width: moderateScale(40),
          height: moderateScale(4),
        },
      }}
      customModalProps={{
        animationType: 'fade',
        statusBarTranslucent: true,
      }}
      customAvoidingViewProps={{
        enabled: true,
        behavior: Platform.OS === 'ios' ? 'padding' : 'height',
      }}
    >
      <View style={styles.closeButtonWrapper}>
        <TouchableOpacity
          activeOpacity={0.67}
          onPress={closeSheet}
          style={styles.closeButton}
        >
          <XMarkIcon size={moderateScale(22)} color={ColorList.white} />
        </TouchableOpacity>
      </View>

      {viewMode === 'playlist' ? (
        <Animated.View
          style={[
            styles.playlistScreenContainer,
            { transform: [{ translateX: slideAnim.current }] },
          ]}
        >
          <PlaylistSelectionView
            playlists={playlists}
            onBack={handleBackFromPlaylistView}
            onCreatePress={() => setShowCreatePlaylistScreen(true)}
            onSelectPlaylist={handleAddToExistingPlaylist}
            isLoading={isAddingToPlaylist}
            selectedPlaylistId={selectedPlaylistId}
          />

          <CreatePlaylistScreen
            playlistName={playlistName}
            setPlaylistName={setPlaylistName}
            createSlideAnim={createSlideAnim.current}
            onBack={handleBackFromCreateScreen}
            onCreate={handleCreatePlaylist}
            disabled={playlistName.trim().length < 3}
          />
        </Animated.View>
      ) : (
        <View style={styles.optionsSheetContent}>
          <View style={styles.floatingImageWrapper}>
            <FastImage
              source={{ uri: item?.image?.[2]?.url ?? item?.image?.[0]?.url }}
              resizeMode="cover"
              style={styles.floatingImage}
            />
          </View>
          <View style={styles.songIdentity}>
            <View style={styles.songIdentityText}>
              <Text style={styles.sheetEyebrow}>SONG OPTIONS</Text>
              <Text numberOfLines={1} style={styles.sheetTitle}>
                {songTitle}
              </Text>
              <Text numberOfLines={1} style={styles.sheetSubtitle}>
                {item
                  ? getArtistsName(item.artists).replaceAll('&quot;', '"')
                  : ''}
              </Text>
              <Text numberOfLines={1} style={styles.sheetAlbum}>
                {item?.album?.name?.replaceAll('&quot;', '"') ?? ''}
              </Text>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.optionsWrapper}
            contentContainerStyle={styles.optionsScrollContent}
          >
            <View style={styles.optionsGrid}>
              {songOptions.map(option => (
                <SongOptionsView
                  key={option.id}
                  icon={option.icon}
                  title={option.title}
                  handleOnItemPressed={option.onPress}
                />
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      <Toast
        animationType="slide-in"
        duration={1500}
        style={{ borderRadius: 999 }}
        ref={toastRef as any}
      />
    </RBSheet>
  );
};

export default SongOptionsBottomSheet;
