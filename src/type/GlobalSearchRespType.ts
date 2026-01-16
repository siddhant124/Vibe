import { ImageType } from './SearchSongByQueryType';

export type GlobalSearchRespType = {
  success: boolean;
  data: {
    albums: {
      results: GlobalSearchAlbumType[];
      position: number;
    };
    songs: {
      results: GlobalSearchSongType[];
      position: number;
    };
    artists: {
      results: GlobalSearchArtistType[];
      position: number;
    };
    playlists: {
      results: GlobalSearchPlaylistType[];
      position: number;
    };
    topQuery: {
      results: GlobalSearchTopSongsType[];
      position: number;
    };
  };
};

export type GlobalSearchAlbumType = {
  id: string;
  title: string;
  image: ImageType[];
  artist: string;
  url: string;
  type: string;
  description: string;
  year: string;
  language: string;
  songIds: string;
};

export type GlobalSearchSongType = {
  id: string;
  title: string;
  image: ImageType[];
  album: string;
  url: string;
  type: string;
  description: string;
  primaryArtists: string;
  singers: string;
  language: string;
};

export type GlobalSearchArtistType = {
  id: string;
  title: string;
  image: ImageType[];
  type: string;
  description: string;
  position: number;
};

export type GlobalSearchPlaylistType = {
  id: string;
  title: string;
  image: ImageType[];
  url: string;
  language: string;
  type: string;
  description: string;
};

export type GlobalSearchTopSongsType = {
  id: string;
  title: string;
  image: ImageType[];
  album: string;
  url: string;
  type: string;
  description: string;
  primaryArtists: string;
  singers: string;
  language: string;
};
