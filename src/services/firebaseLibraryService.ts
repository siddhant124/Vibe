import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  serverTimestamp,
  query,
  orderBy,
} from '@react-native-firebase/firestore';
import { useUserStore } from '../zustand/userData';
import { SongResponseType } from '../type/SearchSongByQueryType';
import {
  FollowedArtistItem,
  SavedAlbumItem,
} from '../zustand/libraryStore';

const db = getFirestore();

export const fbToggleLikedSong = async (
  song: SongResponseType,
  liked: boolean,
) => {
  try {
    const userId = useUserStore.getState().user?.userID;
    if (!userId) return;

    const songRef = doc(db, 'Users', userId, 'LikedSongs', song.id);
    if (liked) {
      await setDoc(songRef, { ...song, likedAt: serverTimestamp() });
    } else {
      await deleteDoc(songRef);
    }
  } catch (error) {
    console.warn('fbToggleLikedSong failed:', error);
  }
};

export const fbToggleLikedAlbum = async (
  album: SavedAlbumItem,
  liked: boolean,
) => {
  try {
    const userId = useUserStore.getState().user?.userID;
    if (!userId) return;

    const albumRef = doc(db, 'Users', userId, 'LikedAlbums', album.id);
    if (liked) {
      await setDoc(albumRef, { ...album, savedAt: Date.now() });
    } else {
      await deleteDoc(albumRef);
    }
  } catch (error) {
    console.warn('fbToggleLikedAlbum failed:', error);
  }
};

export const fbToggleFollowedArtist = async (
  artist: FollowedArtistItem,
  followed: boolean,
) => {
  try {
    const userId = useUserStore.getState().user?.userID;
    if (!userId) return;

    const artistRef = doc(db, 'Users', userId, 'FollowedArtists', artist.id);
    if (followed) {
      await setDoc(artistRef, { ...artist, followedAt: Date.now() });
    } else {
      await deleteDoc(artistRef);
    }
  } catch (error) {
    console.warn('fbToggleFollowedArtist failed:', error);
  }
};

export const fbFetchUserLibrary = async () => {
  try {
    const userId = useUserStore.getState().user?.userID;
    if (!userId) return null;

    const [songsSnap, albumsSnap, artistsSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, 'Users', userId, 'LikedSongs'),
          orderBy('likedAt', 'desc'),
        ),
      ),
      getDocs(collection(db, 'Users', userId, 'LikedAlbums')),
      getDocs(collection(db, 'Users', userId, 'FollowedArtists')),
    ]);

    return {
      likedSongs: songsSnap.docs.map(d => d.data() as SongResponseType),
      likedAlbums: albumsSnap.docs.map(d => d.data() as SavedAlbumItem),
      followedArtists: artistsSnap.docs.map(d => d.data() as FollowedArtistItem),
    };
  } catch (error) {
    console.warn('fbFetchUserLibrary failed:', error);
    return null;
  }
};
