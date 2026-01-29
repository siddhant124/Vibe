/* eslint-disable react-hooks/exhaustive-deps */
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
  const [state, setState] = useState<SongCategoriesState>({});

  useEffect(() => {
    categories.forEach(async category => {
      const result = await searchSongs(category.query, 1, 10);

      setState(prev => ({
        ...prev,
        [category.key]: {
          isLoading: false,
          songs: result.data.results,
        },
      }));
    });
  }, []);

  return state;
};
