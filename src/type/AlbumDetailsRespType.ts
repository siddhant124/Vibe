import { ArtistType, ImageType, SongResponseType } from "./SearchSongByQueryType";

export interface AlbumDetails {
  id: string;
  name: string;
  description: string;
  type: string;
  year: number;
  playCount: number | null;
  language: string;
  explicitContent: boolean;
  url: string;
  songCount: number;
  artists: ArtistType;
  image: ImageType[];
  songs: SongResponseType[];
}

export interface AlbumDetailsResponse {
  success: boolean;
  data: AlbumDetails;
}
