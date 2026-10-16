import { ArtisDataType } from "./SearchSongByQueryType";

export interface ArtistSearchResponse {
  success: boolean;
  data: {
    total: number;
    start: number;
    results: ArtisDataType[];
  };
}