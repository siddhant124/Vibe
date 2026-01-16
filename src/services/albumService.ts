import api from '../axios/apiInterceptor';
import { GET_ALBUM_BY_ID_LINK } from '../axios/endpoints';

/**
 * @description Retrieve an album by providing either an ID or a direct link to the album on JioSaavn.
 * @id The unique ID of the album
 * @link A direct link to the album on JioSaavn
 * @example curl 'https://saafy-api.vercel.app/api/albums?id=23241654&link=https%3A%2F%2Fwww.jiosaavn.com%2Falbum%2Ffuture-nostalgia%2FITIyo-GDr7A_'
 */
export const getAlbumByIdOrLink = async (ids?: string, link?: string) => {
  try {
    const params: Record<string, string> = {};

    if (ids) {
      params.ids = ids;
    }

    if (link) {
      params.link = link;
    }

    const response = await api.get(GET_ALBUM_BY_ID_LINK, { params });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};
