import { useState, useEffect } from 'react';
import { searchSongs } from '../services/searchService';
import { SongResponseType } from '../type/SearchSongByQueryType';

type CategoriesType = {
  key: string;
  title: string;
  query: string;
};

type SongCategoryState = {
  isLoading: boolean;
  songs: SongResponseType[];
  error?: string;
};

type SongCategoriesState = Record<string, SongCategoryState>;

export const useMultipleSongCategories = (categories: CategoriesType[]) => {
  const [state, setState] = useState<SongCategoriesState>(() =>
    categories.reduce((result, category) => {
      result[category.key] = { isLoading: true, songs: [] };
      return result;
    }, {} as SongCategoriesState),
  );

  useEffect(() => {
    let isActive = true;

    categories.forEach(async category => {
      try {
        const result = await searchSongs(category.query, 1, 10);
        if (!isActive) return;

        setState(previous => ({
          ...previous,
          [category.key]: {
            isLoading: false,
            songs: result.data.results,
          },
        }));
      } catch (error) {
        console.error(`Failed to load category "${category.title}":`, error);
        if (!isActive) return;

        setState(previous => ({
          ...previous,
          [category.key]: {
            isLoading: false,
            songs: [],
            error:
              error instanceof Error
                ? error.message
                : 'Failed to load category songs',
          },
        }));
      }
    });

    return () => {
      isActive = false;
    };
  }, [categories]);

  return state;
};
