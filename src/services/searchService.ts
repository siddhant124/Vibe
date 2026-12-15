import api from '../axios/apiInterceptor';
import {
  ALBUM_SEARCH,
  ARTIST_SEARCH,
  GET_NEW_RELEASE_SONGS,
  GET_TRENDING_SONGS,
  GLOBAL_SEARCH,
  PLAYLIST_SEARCH,
  SONG_SEARCH,
} from '../axios/endpoints';
import { GlobalSearchRespType } from '../type/GlobalSearchRespType';
import { PlaylistSearchResponse } from '../type/PlaylistSearchRespType';
import { AlbumSearchResponse } from '../type/SearchAlbumsRespType';
import { ArtistSearchResponse } from '../type/SearchArtistRespType';
import { SearchSongByQueryType } from '../type/SearchSongByQueryType';

/**
 * @description Search for songs, albums, artists, and playlists based on the provided query string.
 * @query Search query
 * @example https://saafy-api.vercel.app/api/search?query=Imagine%20Dragons
 */
export const globalSearch = async (query: string) => {
  try {
    const response = await api.get(GLOBAL_SEARCH, {
      params: {
        query,
      },
    });
    return response.data as GlobalSearchRespType;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Search for songs based on the provided query
 * @query Search query for song
 * @page The page number of the search results to retrieve default: "0"
 * @limit Number of search results per page default: "10"
 * @example https://saafy-api.vercel.app/api/search/songs?query=Believer&page=0&limit=10
 */
export const searchSongs = async (
  query: string,
  page: number = 1,
  limit: number = 10,
) => {
  try {
    const response = await api.get(SONG_SEARCH, {
      params: {
        query,
        page,
        limit,
      },
    });
    return response.data as SearchSongByQueryType;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Search for albums based on the provided query
 * @query Search query for album
 * @page The page number of the search results to retrieve default: "0"
 * @limit Number of search results per page default: "10"
 * @example curl 'https://saafy-api.vercel.app/api/search/albums?query=Evolve&page=0&limit=10'
 */
export const searchAllAlbums = async (
  query: string,
  page: number = 0,
  limit: number = 10,
) => {
  try {
    const response = await api.get(ALBUM_SEARCH, {
      params: {
        query,
        page,
        limit,
      },
    });

    return response.data as AlbumSearchResponse;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Search for artists based on the provided query
 * @query Search query for artists
 * @page The page number of the search results to retrieve default: "0"
 * @limit Number of search results per page default: "10"
 * @example curl 'https://saafy-api.vercel.app/api/search/artists?query=Adele&page=0&limit=10'
 */
export const searchArtist = async (
  query: string,
  page: number = 0,
  limit: number = 10,
) => {
  try {
    const response = await api.get(ARTIST_SEARCH, {
      params: {
        query,
        page,
        limit,
      },
    });
    return response.data as ArtistSearchResponse;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Search for playlist based on the provided query
 * @query Search query for playlist
 * @page The page number of the search results to retrieve default: "0"
 * @limit Number of search results per page default: "10"
 * @example curl 'https://saafy-api.vercel.app/api/search/playlists?query=Indie&page=0&limit=10'
 */
export const searchPlaylist = async (
  query: string,
  page: number = 0,
  limit: number = 10,
) => {
  try {
    const response = await api.get(PLAYLIST_SEARCH, {
      params: {
        query,
        page,
        limit,
      },
    });
    return response.data as PlaylistSearchResponse;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

export const getNewReleaseSongs = async (
  page: number = 0,
  limit: number = 10,
  languages?: string,
) => {
  try {
    const params: Record<string, string | number> = {
      page,
      limit,
    };
    if (languages) {
      params.languages = languages;
    }
    const response = await api.get(GET_NEW_RELEASE_SONGS, {
      params,
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

export const getTrendingSongs = async (
  languages?: string,
  limit: number = 10,
) => {
  try {
    const params: Record<string, string | number> = { limit };
    if (languages) {
      params.languages = languages;
    }
    const response = await api.get(GET_TRENDING_SONGS, { params });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch trending songs:', error);
    throw error;
  }
};

