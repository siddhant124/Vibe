import { useEffect, useState } from 'react';
import { searchAllAlbums, searchArtist } from '../services/searchService';
import { AllAlbums } from '../type/SearchAlbumsRespType';
import { ArtisDataType } from '../type/SearchSongByQueryType';

const useFetchArtist = (searchFor: string) => {
  const [artistResponse, setArtistResponse] = useState<ArtisDataType[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [totalSongs, setTotalSongs] = useState(-1);

  useEffect(() => {
    setArtistResponse([]);
  }, [searchFor]);

  const fetchArtist = (page: number = 1) => {
    setIsLoading(true);
    searchArtist(searchFor, page)
      .then(resp => {
        console.log('resp.data.results', JSON.stringify(resp));
        setTotalSongs(resp.data.total);
        setArtistResponse(prev => [...prev, ...(resp?.data.results ?? [])]);
      })
      .catch(err => {
        console.log('error: ', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return {
    artistResponse,
    isLoading,
    totalSongs,
    fetchArtist,
  };
};

export default useFetchArtist;
