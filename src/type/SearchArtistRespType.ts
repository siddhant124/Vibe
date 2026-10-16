import { ArtistDataType } from "./SearchSongByQueryType";

export interface ArtistSearchResponse {
  success: boolean;
  data: {
    total: number;
    start: number;
    results: ArtistDataType[];
  };
}