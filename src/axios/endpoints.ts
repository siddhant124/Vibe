import { Platform } from 'react-native';

// export const BASE_URL = 'https://saavn.sumit.co';
export const BASE_URL = 'https://jiosaavn-api-orcin-chi.vercel.app';
// export const BASE_URL = 'http://localhost:3000';
// export const BASE_URL = 'http://192.168.1.38:3000';
const IS_EMULATOR = true;

// export const BASE_URL = __DEV__
//   ? Platform.select({
//       ios: 'http://localhost:3000',
//       android: IS_EMULATOR
//         ? 'http://192.168.1.35:3000'
//         : 'http://192.168.1.35:3000',
//     })
//   : 'https://jiosaavn-api-orcin-chi.vercel.app/';

export const HUGGING_FACE_API =
  'https://router.huggingface.co/v1/chat/completions';

/**
 * @searchService
 */
export const GLOBAL_SEARCH = '/api/search';
export const SONG_SEARCH = '/api/search/songs';
export const ALBUM_SEARCH = '/api/search/albums';
export const ARTIST_SEARCH = '/api/search/artists';
export const PLAYLIST_SEARCH = '/api/search/playlists';

/**
 * @SongService
 */
export const GET_SONG = '/api/songs';

/**
 * @AlbumService
 */
export const GET_ALBUM_BY_ID_LINK = '/api/albums';

/**
 * @ArtistService
 */
export const GET_ARTIST = '/api/artists';

/**
 * @PlaylistService
 */
export const GET_PLAYLIST_BY_ID_LINK = '/api/playlists';

/**
 * @GetNewReleaseSongs
 */
export const GET_NEW_RELEASE_SONGS = '/api/new-releases';

/**
 * @GetTrendingSongs
 */
export const GET_TRENDING_SONGS = '/api/trending';