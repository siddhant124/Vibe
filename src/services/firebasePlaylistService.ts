import { SongResponseType } from '../type/SearchSongByQueryType';
import { formattedDate } from '../utils/Utility';
import { PlayListState, usePlaylistStore } from '../zustand/playlistStore';
import { useUserStore } from '../zustand/userData';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  updateDoc,
  getDocs,
  writeBatch,
  increment,
  serverTimestamp,
  query,
  orderBy,
  limit,
} from '@react-native-firebase/firestore';

const db = getFirestore();

export const fbCreatePlaylist = async (playlistData: PlayListState) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const playlistRef = doc(db, 'Users', userId, 'Playlists', playlistData.id);

  // Create playlist document
  await setDoc(playlistRef, {
    id: playlistData.id,
    playlistName: playlistData.playlistName,
    totalSongs: playlistData.totalSongs,
    thumbnailImage: playlistData.songList?.[0]?.image?.[2]?.url ?? '',
    createdAt: formattedDate,
  });

  // Save songs in batch
  const batch = writeBatch(db);

  playlistData.songList.forEach(song => {
    const songRef = doc(
      db,
      'Users',
      userId,
      'Playlists',
      playlistData.id,
      'Songs',
      song.id,
    );

    batch.set(songRef, {
      ...song,
      addedAt: serverTimestamp(),
    });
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

  const playlistRef = doc(db, 'Users', userId, 'Playlists', playlistId);

  const songRef = doc(
    db,
    'Users',
    userId,
    'Playlists',
    playlistId,
    'Songs',
    song.id,
  );

  await setDoc(songRef, {
    ...song,
    addedAt: serverTimestamp(),
  });

  const thumbnailImg =
    playlist?.totalSongs === 0
      ? song.image?.[2]?.url ?? ''
      : playlist?.thumbnailImage ?? '';

  await updateDoc(playlistRef, {
    totalSongs: increment(1),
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

  const playlistRef = doc(db, 'Users', userId, 'Playlists', playlistId);

  const batch = writeBatch(db);

  // Delete selected songs
  songIds.forEach(songId => {
    const songRef = doc(
      db,
      'Users',
      userId,
      'Playlists',
      playlistId,
      'Songs',
      songId,
    );

    batch.delete(songRef);
  });

  // Update metadata
  const updatedSongs = playlist.songList.filter(
    song => !songIds.includes(song.id),
  );

  const thumbnailImage =
    updatedSongs.length === 0 ? '' : updatedSongs[0]?.image?.[2]?.url ?? '';

  batch.update(playlistRef, {
    totalSongs: updatedSongs.length,
    thumbnailImage,
  });

  await batch.commit();
};

export const fbDeleteWholePlayList = async (playlistIds: string[]) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  for (const playlistId of playlistIds) {
    const batch = writeBatch(db);

    const songsCollectionRef = collection(
      db,
      'Users',
      userId,
      'Playlists',
      playlistId,
      'Songs',
    );

    const songsSnapshot = await getDocs(songsCollectionRef);

    songsSnapshot.docs.forEach(songDoc => {
      batch.delete(songDoc.ref);
    });

    const playlistRef = doc(db, 'Users', userId, 'Playlists', playlistId);

    batch.delete(playlistRef);

    await batch.commit();
  }
};

export const fbFetchAllPlaylist = async (): Promise<PlayListState[]> => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return [];

  const playlistsRef = collection(db, 'Users', userId, 'Playlists');

  const snapshot = await getDocs(playlistsRef);

  return snapshot.docs.map(docSnap => ({
    id: docSnap.id,
    playlistName: docSnap.data().playlistName,
    totalSongs: docSnap.data().totalSongs,
    thumbnailImage: docSnap.data().thumbnailImage ?? '',
    songList: [],
    isHydrated: false,
  }));
};

export const fbFetchPlaylistSongs = async (
  playlistId: string,
): Promise<SongResponseType[]> => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return [];

  const songsRef = collection(
    db,
    'Users',
    userId,
    'Playlists',
    playlistId,
    'Songs',
  );

  const firstSnapshot = await getDocs(query(songsRef, limit(1)));

  const hasAddedAt =
    !firstSnapshot.empty && firstSnapshot.docs[0].data().addedAt != null;

  const snapshot = hasAddedAt
    ? await getDocs(query(songsRef, orderBy('addedAt', 'asc')))
    : await getDocs(songsRef);

  return snapshot.docs.map(doc => doc.data() as SongResponseType);
};
