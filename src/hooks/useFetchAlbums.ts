import { useEffect, useState } from 'react';
import { searchAllAlbums } from '../services/searchService';
import { AllAlbums } from '../type/SearchAlbumsRespType';

const useFetchAlbums = (searchFor: string) => {
  const [albumResponse, setAlbumResponse] = useState<AllAlbums[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [totalSongs, setTotalSongs] = useState(-1);

  useEffect(() => {
    setAlbumResponse([]);
  }, [searchFor]);

  const fetchAlbums = (page: number = 1) => {
    setIsLoading(true);
    searchAllAlbums(searchFor, page)
      .then(resp => {
        console.log('resp.data.results', JSON.stringify(resp));
        setTotalSongs(resp.data.total);
        setAlbumResponse(prev => [...prev, ...(resp?.data.results ?? [])]);
      })
      .catch(err => {
        console.log('error: ', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return {
    albumResponse,
    isLoading,
    totalSongs,
    fetchAlbums,
  };
};

export default useFetchAlbums;
