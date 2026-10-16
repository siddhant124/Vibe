import { ArtistType, ImageType } from "./SearchSongByQueryType";

export interface AllAlbums {
  id: string;
  name: string;
  description: string;
  url: string;
  year: number;
  type: string;
  playCount: number | null;
  language: string;
  explicitContent: boolean;
  artists: ArtistType;
  image: ImageType[];
}

export interface AlbumSearchResponse {
  success: boolean;
  data: {
    total: number;
    start: number;
    results: AllAlbums[];
  };
}