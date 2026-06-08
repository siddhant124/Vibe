/* eslint-disable react-native/no-inline-styles */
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
import { HeartIcon, PlayIcon, XMarkIcon } from 'react-native-heroicons/outline';
import { HeartIcon as HeartIconSolid } from 'react-native-heroicons/solid';
import RBSheet from 'react-native-raw-bottom-sheet';
import { RBSheetRef } from '../type/commonType';
import FastImage from '@d11/react-native-fast-image';
import SongOptionsView from './SongOptionsView';
import AddToPlayListIcon from '../assets/vectorImages/AddToPlayListIcon';
import AddToQueueIcon from '../assets/vectorImages/AddToQueueIcon';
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
import { useHistoryStore } from '../zustand/historyStore';
import { PlayListState, usePlaylistStore } from '../zustand/playlistStore';
import { useQueueStore } from '../zustand/queueStore';
import { useSearchStore } from '../zustand/searchStore';
import { ToastType, useToast } from 'react-native-toast-notifications';
import Toast from 'react-native-toast-notifications';

const SongOptionsBottomSheet = ({
  refTrendingSongsBSheet,
  refRBSheet,
  item,
  handleAddToPlaylist,
  handlePlaySongClick,
}: {
  refTrendingSongsBSheet?: RefObject<RBSheetRef | null>;
  refRBSheet: RefObject<RBSheetRef | null>;
  item: SongResponseType | undefined;
  handleAddToPlaylist: (selectedSong: SongResponseType) => void;
  handlePlaySongClick?: () => void;
}) => {
  const [playlistName, setPlaylistName] = useState('');
  const [showPlaylistView, setShowPlaylistView] = useState(false);
  const [showCreatePlaylistScreen, setShowCreatePlaylistScreen] =
    useState(false);
  const slideAnim = useRef(new Animated.Value(1000));
  const createSlideAnim = useRef(new Animated.Value(1000));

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
      toValue: showPlaylistView ? 0 : 1000,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [showPlaylistView]);

  useEffect(() => {
    Animated.timing(createSlideAnim.current, {
      toValue: showCreatePlaylistScreen ? 0 : 1000,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [showCreatePlaylistScreen]);

  const handlePlaySong = useCallback(async () => {
    if (!item) {
      console.log('song not found');
      return;
    }
    const newCurrentTrack: Track = mapZustandSongRespToTrackPlayer([item])[0];
    clearSongQueue();
    setShouldAutoPlay(true);
    insertSongsInQueue(item);
    await TrackPlayer.reset();
    setActiveTrack(newCurrentTrack);
    await TrackPlayer.add(newCurrentTrack);
    await TrackPlayer.play();
    refRBSheet.current?.close();

    appendSongHistory([item], 0, null);
    await addSongHistoryToFirebase(item);
    handlePlaySongClick && handlePlaySongClick();
  }, [
    item,
    clearSongQueue,
    setShouldAutoPlay,
    insertSongsInQueue,
    setActiveTrack,
    appendSongHistory,
    refRBSheet,
    handlePlaySongClick,
  ]);

  const handleAddToPlaylistClick = useCallback(() => {
    setPlaylistName('');
    setShowCreatePlaylistScreen(false);
    setShowPlaylistView(true);
    createSlideAnim.current.setValue(1000);
  }, [createSlideAnim]);

  const handleBackFromPlaylistView = useCallback(() => {
    setPlaylistName('');
    setShowCreatePlaylistScreen(false);
    setShowPlaylistView(false);
    createSlideAnim.current.setValue(1000);
  }, [createSlideAnim]);

  const handleBackFromCreateScreen = useCallback(() => {
    setPlaylistName('');
    setShowCreatePlaylistScreen(false);
    Keyboard.dismiss();
  }, []);

  const handleAddToExistingPlaylist = useCallback(
    (playlistItem: PlayListState) => {
      if (playlistItem.totalSongs >= 100) {
        toastRef?.current?.show('Max 100 songs are allowed!', {
          type: 'warning',
        });
        return;
      }

      if (!item) return;

      const songExists = playlistItem.songList.some(
        songItem => item.id === songItem.id,
      );
      if (songExists) {
        toastRef?.current?.show(
          `Song already exist in "${playlistItem.playlistName}"`,
          { type: 'warning' },
        );
        return;
      }

      appendSongToPlaylist(playlistItem.id, item);
      toast.show(`Song added to "${playlistItem.playlistName}"`, {
        type: 'success',
        animationType: 'slide-in',
        duration: 2000,
      });
      setShowPlaylistView(false);
      refRBSheet.current?.close();
    },
    [item, appendSongToPlaylist, toast, refRBSheet],
  );

  const alreadyExists = useMemo(
    () =>
      playlists.some(
        p => p.playlistName.toLowerCase() === playlistName.toLowerCase(),
      ),
    [playlists, playlistName],
  );

  const handleCreatePlaylist = useCallback(() => {
    if (!item || playlistName.trim().length === 0) return;

    if (alreadyExists) {
      toastRef?.current?.show(`"${playlistName.trim()}" already exists!`, {
        type: 'danger',
        animationType: 'slide-in',
        duration: 2000,
      });
      return;
    }

    addPlaylist({
      id: generateUniqueId(),
      totalSongs: 1,
      playlistName: playlistName.trim(),
      songList: [item],
    });
    toast.show(`"${playlistName.trim()}" playlist created!`, {
      type: 'success',
    });
    setPlaylistName('');
    setShowCreatePlaylistScreen(false);
    setShowPlaylistView(false);
    refRBSheet.current?.close();
  }, [item, playlistName, addPlaylist, toast, refRBSheet, alreadyExists]);

  return (
    <RBSheet
      ref={refRBSheet}
      useNativeDriver={false}
      height={390}
      openDuration={250}
      closeDuration={200}
      closeOnPressMask={true}
      closeOnPressBack={true}
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        container: {
          backgroundColor: '#1a1a1a',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          overflow: 'visible',
        },
        draggableIcon: {
          backgroundColor: '#666',
          width: 40,
          height: 4,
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
          onPress={() => {
            refRBSheet.current?.close();
            setPlaylistName('');
            setShowCreatePlaylistScreen(false);
            setShowPlaylistView(false);
            slideAnim.current.setValue(1000);
            createSlideAnim.current.setValue(1000);
          }}
          style={styles.closeButton}
        >
          <XMarkIcon size={22} color={ColorList.white} />
        </TouchableOpacity>
      </View>

      {!showPlaylistView && (
        <View style={styles.floatingImageWrapper}>
          <FastImage
            source={{ uri: item?.image[2]?.url ?? item?.image[0]?.url }}
            resizeMode="cover"
            style={styles.floatingImage}
          />
        </View>
      )}

      {!showPlaylistView ? (
        <>
          <View style={styles.sheetHeaderContainer}>
            <Text numberOfLines={1} style={styles.sheetTitle}>
              {item?.name?.replaceAll?.('&quot;', '"') ?? 'Unknown Song'}
            </Text>

            <Text numberOfLines={2} style={styles.sheetSubtitle}>
              {`${item?.language} - ${item?.album.name} - ${
                item && getArtistsName(item.artists).replaceAll('&quot;', '"')
              }`}
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.optionsWrapper}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            <View style={styles.optionsColumn}>
              <SongOptionsView
                icon={<PlayIcon color={ColorList.white} />}
                title="Play"
                handleOnItemPressed={handlePlaySong}
              />

              <SongOptionsView
                icon={
                  false ? (
                    <HeartIconSolid color="red" />
                  ) : (
                    <HeartIcon color={ColorList.white} />
                  )
                }
                title={false ? 'Liked' : 'Like'}
                handleOnItemPressed={() => {}}
              />

              <SongOptionsView
                icon={<AddToPlayListIcon />}
                title="Add to Playlist"
                handleOnItemPressed={handleAddToPlaylistClick}
              />

              <SongOptionsView
                icon={
                  <View style={styles.queueIconWrapper}>
                    <AddToQueueIcon />
                  </View>
                }
                title="Play Next"
                handleOnItemPressed={() => console.log('call Play Next')}
              />

              <SongOptionsView
                icon={<AddToQueueIcon />}
                title="Add to Queue"
                handleOnItemPressed={async () => {
                  if (item) {
                    insertSongsInQueue(item);
                    await TrackPlayer.add(
                      mapZustandSongRespToTrackPlayer([item]),
                    );
                  }
                  refRBSheet.current?.close();
                }}
              />
            </View>
          </ScrollView>
        </>
      ) : (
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
