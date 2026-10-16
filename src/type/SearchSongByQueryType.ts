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
  playCount: number | null;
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
  primary: ArtistDataType[];
  featured: ArtistDataType[];
  all: ArtistDataType[];
};

export type ArtistDataType = {
  id: string;
  name: string;
  role: string;
  image: ImageType[];
  type: string;
  url: string;
};
