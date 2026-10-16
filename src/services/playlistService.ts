import api from '../axios/apiInterceptor';
import { GET_PLAYLIST_BY_ID_LINK } from '../axios/endpoints';

type QueryParams = Record<string, string | number | boolean>;

/**
 * @description Retrieve a playlist by providing either an ID or a direct link to the playlist on JioSaavn.
 * @id The unique ID of the playlist
 * @link A direct link to the album on JioSaavn
 * @page The page number of the songs to retrieve from the playlist
 * @limit Number of songs to retrieve per page
 * @example curl 'https://saafy-api.vercel.app/api/playlists?id=82914609&link=https%3A%2F%2Fwww.jiosaavn.com%2Ffeatured%2Fits-indie-english%2FAMoxtXyKHoU_&page=0&limit=10'
 */
export const getPlaylistByIdOrLink = async (
  id?: string,
  link?: string,
  page: number = 0,
  limit: number = 0,
) => {
  try {
    const params: QueryParams = {};
    if (id) params.id = id;
    if (link) params.link = link;

    const response = await api.get(GET_PLAYLIST_BY_ID_LINK, {
      params: {
        ...params,
        page,
        limit,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};
