import { FlatList, Pressable, Text, View } from 'react-native';
import React, { useCallback, useRef, useState } from 'react';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { RBSheetRef } from '../../../../type/commonType';
import PlaylistSongsBottomSheet from '../../../../common/playlist/PlaylistSongsBottomSheet';
import PlaylistCard from './PlaylistCard';
import { styles } from './PlayListPage.styles';
import {
  mapZustandSongRespToTrackPlayer,
  shuffleArray,
} from '../../../../utils/Utility';
import TrackPlayer from 'react-native-track-player';
import { useQueueStore } from '../../../../zustand/queueStore';
import {
  PlayListState,
  usePlaylistStore,
} from '../../../../zustand/playlistStore';
import { ChevronLeftIcon, TrashIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../../../../constants/colors';
import {
  fbDeleteWholePlayList,
  fbFetchPlaylistSongs,
} from '../../../../services/firebasePlaylistService';

const PlayListPage = () => {
  const clearSongQueue = useQueueStore(state => state.clearSongQueue);
  const insertSongsInQueue = useQueueStore(state => state.insertSongsInQueue);
  const playlists = usePlaylistStore(state => state.playlists);
  const hydratePlaylistSongs = usePlaylistStore(
    state => state.hydratePlaylistSongs,
  );
  const removePlaylist = usePlaylistStore(state => state.removePlaylist);
  const [selectedPlaylist, setSelectedPlaylist] =
    useState<PlayListState | null>(null);

  const [enableDeletePlaylist, setEnableDeletePlaylist] = useState(false);
  const [deletePlaylistItems, setDeletePlaylistItems] = useState<string[]>([]);
  const playlistSongListBSRef = useRef<RBSheetRef>(null);

  const handlePlaylistSelect = async (playlist: PlayListState) => {
    if (!playlist.isHydrated) {
      const songs = await fbFetchPlaylistSongs(playlist.id);
      hydratePlaylistSongs(playlist.id, songs);
    }

    setSelectedPlaylist(playlist);
    playlistSongListBSRef.current?.open();
  };

  const playOrShuffelPlaylist = useCallback(
    async (shuffle: boolean, playlistData: PlayListState) => {
      let songs = playlistData.songList;

      if (!playlistData.isHydrated) {
        songs = await fbFetchPlaylistSongs(playlistData.id);
        hydratePlaylistSongs(playlistData.id, songs);
      }

      if (songs.length === 0) {
        return;
      }

      const songsToPlay = shuffle ? shuffleArray(songs) : songs;
      clearSongQueue();
      songsToPlay.forEach(insertSongsInQueue);

      await TrackPlayer.reset();
      await TrackPlayer.setQueue(mapZustandSongRespToTrackPlayer(songsToPlay));
      await TrackPlayer.play();
    },
    [clearSongQueue, insertSongsInQueue, hydratePlaylistSongs],
  );

  const handleCanclePress = useCallback(() => {
    setEnableDeletePlaylist(false);
    setDeletePlaylistItems([]);
  }, []);

  const handleAddItemsToDelete = useCallback(
    (playlistId: string) => {
      const checked = deletePlaylistItems.some(item => playlistId === item);
      setDeletePlaylistItems(prev =>
        checked ? prev.filter(i => i !== playlistId) : [...prev, playlistId],
      );
    },
    [deletePlaylistItems],
  );

  const handlePlaylistLongPess = useCallback(
    (playlistId: string) => {
      setEnableDeletePlaylist(true);
      handleAddItemsToDelete(playlistId);
    },
    [handleAddItemsToDelete],
  );

  const handleDeletePlaylists = async () => {
    removePlaylist(deletePlaylistItems);
    await fbDeleteWholePlayList(deletePlaylistItems);
    setEnableDeletePlaylist(false);
    setDeletePlaylistItems([]);
  };

  if (playlists.length === 0) return <NoSongFoundView title="Vibe hai" />;

  return (
    <View
      style={{
        flex: 1,
        marginTop: 16,
      }}
    >
      {enableDeletePlaylist && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: 10,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              gap: 8,
            }}
          >
            <ChevronLeftIcon
              color={ColorList.white}
              onPress={handleCanclePress}
            />

            <Text
              style={{
                color: ColorList.white,
                fontSize: 18,
                fontWeight: '700',
              }}
            >
              {'(' + `${deletePlaylistItems.length}` + ')'}
            </Text>
          </View>

          {deletePlaylistItems.length > 0 && (
            <Pressable
              onPress={handleDeletePlaylists}
              style={({ pressed }) => [
                { transform: [{ scale: pressed ? 0.97 : 1 }] },
              ]}
            >
              <TrashIcon color="#FFF" />
            </Pressable>
          )}
        </View>
      )}

      <FlatList
        data={playlists}
        renderItem={({ item }) => (
          <PlaylistCard
            key={item.id}
            playlist={item}
            onSelect={() => handlePlaylistSelect(item)}
            onShuffle={() => playOrShuffelPlaylist(true, item)}
            onPlay={() => playOrShuffelPlaylist(false, item)}
            enableDeletePlaylist={enableDeletePlaylist}
            deletePlaylistItems={deletePlaylistItems}
            handleAddItemsToDelete={() => handleAddItemsToDelete(item.id)}
            handlePlaylistLongPess={() => handlePlaylistLongPess(item.id)}
          />
        )}
        showsVerticalScrollIndicator={false}
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
      />

      <PlaylistSongsBottomSheet
        playlistSongListBSRef={playlistSongListBSRef}
        playListData={selectedPlaylist}
      />
    </View>
  );
};

export default PlayListPage;
