import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SongResponseType } from '../type/SearchSongByQueryType';

export type PlayListState = {
  id: string;
  totalSongs: number;
  playlistName: string;
  thumbnailImage: string;
  songList: SongResponseType[];
  isHydrated: boolean;
};

type PlaylistStore = {
  playlists: PlayListState[];
  setPlaylists: (playlists: PlayListState[]) => void;
  hydratePlaylistSongs: (playlistId: string, songs: SongResponseType[]) => void;
  addPlaylist: (playlist: PlayListState) => void;
  removeSongsFromPlaylist: (
    playlistId: string,
    selectedSongsIds: string[],
  ) => void;
  removePlaylist: (id: string[]) => void;
  appendSongToPlaylist: (playlistId: string, song: SongResponseType) => void;
  clearPlaylistData: () => void;
};

export const usePlaylistStore = create<PlaylistStore>()(
  persist(
    set => ({
      playlists: [],

      setPlaylists: playlists => set({ playlists }),

      hydratePlaylistSongs: (playlistId, songs) =>
        set(state => ({
          playlists: state.playlists.map(p =>
            p.id === playlistId
              ? {
                  ...p,
                  songList: songs,
                  isHydrated: true,
                }
              : p,
          ),
        })),

      addPlaylist: playlist =>
        set(state => ({ playlists: [...state.playlists, playlist] })),

      removePlaylist: (ids: string[]) =>
        set(state => {
          const idsSet = new Set(ids);
          return { playlists: state.playlists.filter(p => !idsSet.has(p.id)) };
        }),

      removeSongsFromPlaylist: (playlistId, selectedSongsIds) =>
        set(state => {
          const idsSet = new Set(selectedSongsIds);

          return {
            playlists: state.playlists.map(playlist => {
              if (playlist.id !== playlistId) {
                return playlist;
              }

              const updatedSongs = playlist.songList.filter(
                song => !idsSet.has(song.id),
              );

              return {
                ...playlist,

                songList: updatedSongs,

                totalSongs: updatedSongs.length,
              };
            }),
          };
        }),

      appendSongToPlaylist: (playlistId, song) =>
        set(state => ({
          playlists: state.playlists.map(p => {
            const alreadyExists = p.songList.some(s => s.id === song.id);
            if (alreadyExists) return p;
            return p.id === playlistId
              ? {
                  ...p,
                  songList: [...p.songList, song],
                  totalSongs: p.totalSongs + 1,
                  isHydrated: true,
                }
              : p;
          }),
        })),

      clearPlaylistData: () => set({ playlists: [] }),
    }),
    {
      name: 'playlist-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ playlists: state.playlists }),
    },
  ),
);
