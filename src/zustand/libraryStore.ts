import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ImageType, SongResponseType } from '../type/SearchSongByQueryType';

export type SavedAlbumItem = {
  id: string;
  name: string;
  artists: string;
  image: ImageType[];
  year?: number | string | null;
  songCount?: number | null;
  language?: string;
  savedAt?: number;
};

export type FollowedArtistItem = {
  id: string;
  name: string;
  image: ImageType[];
  role?: string;
  followerCount?: number | null;
  isVerified?: boolean | null;
  followedAt?: number;
};

type LibraryStoreState = {
  likedSongs: SongResponseType[];
  likedAlbums: SavedAlbumItem[];
  followedArtists: FollowedArtistItem[];
  toggleLikeSong: (song: SongResponseType) => boolean;
  isSongLiked: (songId?: string | null) => boolean;
  toggleLikeAlbum: (album: SavedAlbumItem) => boolean;
  isAlbumLiked: (albumId?: string | null) => boolean;
  toggleFollowArtist: (artist: FollowedArtistItem) => boolean;
  isArtistFollowed: (artistId?: string | null) => boolean;
  hydrateLibrary: (data: {
    likedSongs?: SongResponseType[];
    likedAlbums?: SavedAlbumItem[];
    followedArtists?: FollowedArtistItem[];
  }) => void;
  clearLibrary: () => void;
};

export const useLibraryStore = create<LibraryStoreState>()(
  persist(
    (set, get) => ({
      likedSongs: [],
      likedAlbums: [],
      followedArtists: [],

      toggleLikeSong: song => {
        const exists = get().likedSongs.some(s => s.id === song.id);
        set(state => ({
          likedSongs: exists
            ? state.likedSongs.filter(s => s.id !== song.id)
            : [song, ...state.likedSongs],
        }));
        return !exists;
      },

      isSongLiked: songId => {
        if (!songId) return false;
        return get().likedSongs.some(s => s.id === songId);
      },

      toggleLikeAlbum: album => {
        const exists = get().likedAlbums.some(a => a.id === album.id);
        set(state => ({
          likedAlbums: exists
            ? state.likedAlbums.filter(a => a.id !== album.id)
            : [{ ...album, savedAt: Date.now() }, ...state.likedAlbums],
        }));
        return !exists;
      },

      isAlbumLiked: albumId => {
        if (!albumId) return false;
        return get().likedAlbums.some(a => a.id === albumId);
      },

      toggleFollowArtist: artist => {
        const exists = get().followedArtists.some(a => a.id === artist.id);
        set(state => ({
          followedArtists: exists
            ? state.followedArtists.filter(a => a.id !== artist.id)
            : [{ ...artist, followedAt: Date.now() }, ...state.followedArtists],
        }));
        return !exists;
      },

      isArtistFollowed: artistId => {
        if (!artistId) return false;
        return get().followedArtists.some(a => a.id === artistId);
      },

      hydrateLibrary: data =>
        set(state => ({
          likedSongs: data.likedSongs ?? state.likedSongs,
          likedAlbums: data.likedAlbums ?? state.likedAlbums,
          followedArtists: data.followedArtists ?? state.followedArtists,
        })),

      clearLibrary: () =>
        set({
          likedSongs: [],
          likedAlbums: [],
          followedArtists: [],
        }),
    }),
    {
      name: 'library-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
