import api from '../axios/apiInterceptor';
import { GET_SONG } from '../axios/endpoints';

/**
 * @description Retrieve songs by a comma-separated list of IDs or by a direct link to the song on JioSaavn.
 * @ids Comma-separated list of song IDs
 * @link A direct link to the song on JioSaavn
 * @example curl 'https://saafy-api.vercel.app/api/songs?ids=3IoDK8qI%2C4IoDK8qI%2C5IoDK8qI&link=https%3A%2F%2Fwww.jiosaavn.com%2Fsong%2Fhoudini%2FOgwhbhtDRwM'
 */
export const getSongByIdOrLink = async (ids?: string[], link?: string) => {
  try {
    const params: Record<string, string> = {};

    if (ids?.length) {
      params.ids = ids.join(',');
    }

    if (link) {
      params.link = link;
    }

    const response = await api.get(GET_SONG, { params });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Retrieve a song by its ID. Optionally, include lyrics in the response.
 * @id ID of the song to retrieve
 * @example curl https://saafy-api.vercel.app/api/songs/3IoDK8qI
 */
export const getSongById = async (id: string) => {
  try {
    const response = await api.get(`${GET_SONG}/${id}`);
    return response?.data?.data ?? [];
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

/**
 * @description Retrieve song suggestions based on the given song ID. This can be used to get similar songs to the one provided for infinite playback.
 * @id ID of the song to retrieve suggestions for
 * @limit Limit the number of suggestions to retrieve
 * @example curl https://saafy-api.vercel.app/api/songs/3IoDK8qI/suggestions
 */
export const getSongSuggestions = async (id: string, limit: number = 10) => {
  try {
    const response = await api.get(`${GET_SONG}/${id}/suggestions`, {
      params: {
        limit,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};
