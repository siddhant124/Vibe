export type SearchSongByQueryType = {
  success: boolean;
  data: {
    total: number;
    start: number;
    results: SongResponseType[];
  };
};

export type SongResponseType = {
  id: string;
  name: string;
  type: string;
  year: string | null;
  releaseDate: string | null;
  duration: number;
  label: string;
  explicitContent: boolean;
  playCount: null;
  language: string;
  hasLyrics: boolean;
  lyricsId: string | null;
  url: string;
  copyright: string | null;
  album: AlbumType;
  artists: ArtistType;
  image: ImageType[];
  downloadUrl: ImageType[];
};

export type AlbumType = {
  id: string;
  name: string;
  url: string;
};

export type ImageType = {
  quality: string;
  url: string;
};

export type ArtistType = {
  primary: ArtisDataType[];
  featured: ArtisDataType[];
  all: ArtisDataType[];
};

export type ArtisDataType = {
  id: string;
  name: string;
  role: string;
  image: ImageType[];
  type: string;
  url: string;
};
