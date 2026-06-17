import { SongResponseType } from '../type/SearchSongByQueryType';
import { formattedDate } from '../utils/Utility';
import { PlayListState, usePlaylistStore } from '../zustand/playlistStore';
import { useUserStore } from '../zustand/userData';
import firestore from '@react-native-firebase/firestore';

export const fbCreatePlaylist = async (playlistData: PlayListState) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const playlistRef = firestore()
    .collection('Users')
    .doc(userId)
    .collection('Playlists')
    .doc(playlistData.id);

  await playlistRef.set({
    id: playlistData.id,
    playlistName: playlistData.playlistName,
    totalSongs: playlistData.totalSongs,
    thumbnailImage: playlistData.songList?.[0]?.image?.[2]?.url ?? '',
    createdAt: formattedDate,
  });

  // Optional: save initial songs
  const batch = firestore().batch();

  playlistData.songList.forEach(song => {
    batch.set(playlistRef.collection('Songs').doc(song.id), song);
  });

  await batch.commit();
};

export const fbAddSongToPlaylist = async (
  playlistId: string,
  song: SongResponseType,
) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const playlists = usePlaylistStore.getState().playlists;
  const playlist = playlists.find(p => p.id === playlistId);

  const playlistRef = firestore()
    .collection('Users')
    .doc(userId)
    .collection('Playlists')
    .doc(playlistId);

  await playlistRef.collection('Songs').doc(song.id).set(song);

  const thumbnailImg =
    playlist?.totalSongs === 0
      ? song.image?.[2]?.url ?? ''
      : playlist?.thumbnailImage ?? '';

  await playlistRef.update({
    totalSongs: firestore.FieldValue.increment(1),
    thumbnailImage: thumbnailImg,
  });
};

export const fbRemoveSongsFromPlaylist = async (
  playlistId: string,
  songIds: string[],
) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const playlist = usePlaylistStore
    .getState()
    .playlists.find(p => p.id === playlistId);

  if (!playlist) return;

  const playlistRef = firestore()
    .collection('Users')
    .doc(userId)
    .collection('Playlists')
    .doc(playlistId);

  const batch = firestore().batch();

  // Delete songs from Firestore
  songIds.forEach(songId => {
    batch.delete(playlistRef.collection('Songs').doc(songId));
  });

  // Calculate remaining songs locally
  const updatedSongs = playlist.songList.filter(
    song => !songIds.includes(song.id),
  );

  const thumbnailImage =
    playlist.songList.length === 0 || playlist.totalSongs === 0
      ? ''
      : updatedSongs[0]?.image?.[2]?.url ?? '';

  // Update playlist metadata
  batch.update(playlistRef, {
    totalSongs: updatedSongs.length,
    thumbnailImage,
  });

  await batch.commit();
};

export const fbDeleteWholePlayList = async (playlistIds: string[]) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const playlistsRef = firestore()
    .collection('Users')
    .doc(userId)
    .collection('Playlists');

  for (const playlistId of playlistIds) {
    const batch = firestore().batch();
    const playlistRef = playlistsRef.doc(playlistId);
    const songsSnapshot = await playlistRef.collection('Songs').get();

    songsSnapshot.docs.forEach(songDoc => {
      batch.delete(songDoc.ref);
    });

    batch.delete(playlistRef);

    await batch.commit();
  }
};

export const fbFetchAllPlaylist = async (): Promise<PlayListState[]> => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return [];

  const snapshot = await firestore()
    .collection('Users')
    .doc(userId)
    .collection('Playlists')
    .get();

  return snapshot.docs.map(doc => ({
    id: doc.id,
    playlistName: doc.data().playlistName,
    totalSongs: doc.data().totalSongs,
    thumbnailImage: doc.data().thumbnailImage ?? '',
    songList: [],
    isHydrated: false,
  }));
};

export const fbFetchPlaylistSongs = async (
  playlistId: string,
): Promise<SongResponseType[]> => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return [];

  const snapshot = await firestore()
    .collection('Users')
    .doc(userId)
    .collection('Playlists')
    .doc(playlistId)
    .collection('Songs')
    .get();

  return snapshot.docs.map(doc => doc.data() as SongResponseType);
};
