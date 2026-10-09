import {
  defaultTrendingSongs,
  TOTAL_ITEMS,
} from '../../../constants/constantValues';
import { SongResponseType } from '../../../type/SearchSongByQueryType';

export const parseTrendingSongsResponse = (content?: string) => {
  if (!content || !content.trim().startsWith('[')) {
    return defaultTrendingSongs.slice(0, TOTAL_ITEMS);
  }

  try {
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) {
      return defaultTrendingSongs.slice(0, TOTAL_ITEMS);
    }

    return parsed
      .filter((entry): entry is string => typeof entry === 'string')
      .slice(0, TOTAL_ITEMS);
  } catch {
    return defaultTrendingSongs.slice(0, TOTAL_ITEMS);
  }
};

export const mergeBannerSongResults = (
  previous: (SongResponseType | null)[],
  results: Array<{ index: number; song: SongResponseType | null }>,
) => {
  const updated = [...previous];

  results.forEach(({ index, song }) => {
    if (song) {
      updated[index] = song;
    }
  });

  return updated;
};
