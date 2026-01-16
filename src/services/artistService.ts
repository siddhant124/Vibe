import api from '../axios/apiInterceptor';
import { GET_ARTIST } from '../axios/endpoints';

type QueryParams = Record<string, string | number | boolean>;

/**
 * @description Retrieve artists by ID or by a direct artist link.
 * @id Artist ID
 * @link A direct link to the artist on JioSaavn
 * @page page number
 * @songCount Number of songs to fetch
 * @albumCount Number of albums to fetch
 * @sortBy Sort By ['popularity' | 'latest' | 'alphabetical']
 * @sortOrder Sort Order ['asc' | 'desc']
 * @example curl 'https://saafy-api.vercel.app/api/albums?id=23241654&link=https%3A%2F%2Fwww.jiosaavn.com%2Falbum%2Ffuture-nostalgia%2FITIyo-GDr7A_'
 */
export const getArtistByIdOrLink = async (
  id?: string,
  link?: string,
  page: number = 0,
  songCount: number = 10,
  albumCount: number = 10,
  sortBy: 'popularity' | 'latest' | 'alphabetical' = 'popularity',
  sortOrder: 'asc' | 'desc' = 'desc',
) => {
  try {
    const params: QueryParams = {};
    if (id) params.id = id;
    if (link) params.link = link;
    const response = await api.get(GET_ARTIST, {
      params: {
        ...params,
        page,
        songCount,
        albumCount,
        sortBy,
        sortOrder,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Retrieve artist by ID
 * @id ID of the artist to retrieve
 * @page The page number of the results to retrieve
 * @songCount The number of songs to retrieve for the artist
 * @albumCount The number of albums to retrieve for the artist
 * @sortBy The field to sort the results by ['popularity' | 'latest' | 'alphabetical']
 * @sortOrder The order to sort the results by ['asc' | 'desc']
 * @example curl 'https://saafy-api.vercel.app/api/artists/1274170?page=0&songCount=10&albumCount=10&sortBy=popularity&sortOrder=desc'
 */
export const getArtistById = async (
  id: string,
  page: number = 0,
  songCount: number = 10,
  albumCount: number = 10,
  sortBy: 'popularity' | 'latest' | 'alphabetical' = 'popularity',
  sortOrder: 'asc' | 'desc' = 'desc',
) => {
  try {
    const response = await api.get(`${GET_ARTIST}/${id}`, {
      params: {
        page,
        songCount,
        albumCount,
        sortBy,
        sortOrder,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Retrieve a list of songs for a given artist by their ID, with optional sorting and pagination.
 * @id ID of the artist to retrieve the songs for
 * @page The page number of the results to retrieve
 * @sortBy The criterion to sort the albums by ['popularity' | 'latest' | 'alphabetical']
 * @sortOrder The order to sort the results by ['asc' | 'desc']
 * @example curl 'https://saafy-api.vercel.app/api/artists/1274170/songs?page=0&sortBy=popularity&sortOrder=desc'
 */
export const getArtistSongs = async (
  id: string,
  page: number = 0,
  sortBy: 'popularity' | 'latest' | 'alphabetical' = 'popularity',
  sortOrder: 'asc' | 'desc' = 'desc',
) => {
  try {
    const response = await api.get(`${GET_ARTIST}/${id}/songs`, {
      params: {
        page,
        sortBy,
        sortOrder,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Retrieve a list of albums for a given artist by their ID, with optional sorting and pagination.
 * @id ID of the artist to retrieve the albums for
 * @page The page number of the results to retrieve
 * @sortBy The criterion to sort the albums by ['popularity' | 'latest' | 'alphabetical']
 * @sortOrder The order to sort the results by ['asc' | 'desc']
 * @example curl 'https://saafy-api.vercel.app/api/artists/1274170/albums?page=0&sortBy=popularity&sortOrder=desc'
 */
export const getArtistAlbums = async (
  id: string,
  page: number = 0,
  sortBy: 'popularity' | 'latest' | 'alphabetical' = 'popularity',
  sortOrder: 'asc' | 'desc' = 'desc',
) => {
  try {
    const response = await api.get(`${GET_ARTIST}/${id}/albums`, {
      params: {
        page,
        sortBy,
        sortOrder,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};
