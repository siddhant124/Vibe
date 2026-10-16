import { ImageType } from "./SearchSongByQueryType";

export interface Playlist {
  id: string;
  name: string;
  type: string;
  image: ImageType[];
  url: string;
  songCount: number;
  language: string;
  explicitContent: boolean;
}

export interface PlaylistSearchResponse {
  success: boolean;
  data: {
    total: number;
    start: number;
    results: Playlist[];
  };
}