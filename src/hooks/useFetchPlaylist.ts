import { useEffect, useState } from 'react';
import { searchPlaylist } from '../services/searchService';
import { ArtisDataType } from '../type/SearchSongByQueryType';
import { Playlist } from '../type/PlaylistSearchRespType';

const useFetchPlaylist = (searchFor: string) => {
  const [playlistResponse, setPlaylistResponse] = useState<Playlist[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [totalSongs, setTotalSongs] = useState(-1);

  useEffect(() => {
    setPlaylistResponse([]);
  }, [searchFor]);

  const fetchPlaylist = (page: number = 1) => {
    setIsLoading(true);
    searchPlaylist(searchFor, page)
      .then(resp => {
        console.log('resp.data.results', JSON.stringify(resp));
        setTotalSongs(resp.data.total);
        setPlaylistResponse(prev => [...prev, ...(resp?.data.results ?? [])]);
      })
      .catch(err => {
        console.log('error: ', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return {
    playlistResponse,
    isLoading,
    totalSongs,
    fetchPlaylist,
  };
};

export default useFetchPlaylist;
