import { ImageType, SongResponseType } from './SearchSongByQueryType';
import { AllAlbums } from './SearchAlbumsRespType';

export interface ArtistBioSection {
  text: string | null;
  title: string | null;
  sequence: number | null;
}

export interface ArtistDetails {
  id: string;
  name: string;
  url: string;
  type: string;
  image: ImageType[];
  followerCount: number | null;
  fanCount: string | null;
  isVerified: boolean | null;
  dominantLanguage: string | null;
  dominantType: string | null;
  bio: ArtistBioSection[] | null;
  dob: string | null;
  isRadioPresent: boolean | null;
  availableLanguages: string[];
  topSongs: SongResponseType[];
  topAlbums: AllAlbums[];
  singles: SongResponseType[];
  similarArtists?: Array<{
    id: string;
    name: string;
    url?: string;
    image: ImageType[];
    languages?: Record<string, string>;
    type?: string;
  }>;
}

export interface ArtistDetailsResponse {
  success: boolean;
  data: ArtistDetails;
}
