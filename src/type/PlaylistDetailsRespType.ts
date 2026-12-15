import { ArtistDataType, ImageType, SongResponseType } from './SearchSongByQueryType';

export interface PlaylistDetails {
  id: string;
  name: string;
  description: string | null;
  type: string;
  year: number | null;
  playCount: number | null;
  language: string;
  explicitContent: boolean;
  url: string;
  songCount: number | null;
  artists: ArtistDataType[];
  image: ImageType[];
  songs: SongResponseType[];
}

export interface PlaylistDetailsResponse {
  success: boolean;
  data: PlaylistDetails;
}
