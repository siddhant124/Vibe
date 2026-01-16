import { useEffect, useState } from 'react';
import { searchSongs } from '../services/searchService';
import { SongResponseType } from '../type/SearchSongByQueryType';

const useFetchSongs = (searchFor: string) => {
  const [songResponse, setSongResponse] = useState<SongResponseType[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [totalSongs, setTotalSongs] = useState(-1);
  // const [page, setPage] = useState(pageNumber);

  useEffect(() => {
    setSongResponse([]);
    // setPage(1);
  }, [searchFor]);

  const fetchSongs = (page: number = 1) => {
    setIsLoading(true);
    searchSongs(searchFor, page)
      .then(resp => {
        setTotalSongs(resp.data.total);
        setSongResponse(prev => [...prev, ...(resp?.data.results ?? [])]);
      })
      .catch(err => {
        console.log('error: ', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return {
    songResponse,
    isLoading,
    totalSongs,
    fetchSongs,
  };
};

export default useFetchSongs;
