import { Track } from 'react-native-track-player';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { Share } from 'react-native';

const date = new Date();

export const formattedDate = date.toLocaleString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

export const decodeHtmlEntities = (text: string) =>
  text
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");

export const generate6DigitFromUID = (uid: string): string => {
  // Simple hash: get numeric value from UID slice
  let num = 0;
  for (let i = 0; i < uid.length; i++) {
    num += uid.charCodeAt(i);
  }
  return 'User-' + (10000000 + (num % 90000000)).toString(); // ensures 6-digit format
};

export const getGreeting = () => {
  const hour = date.getHours();
  if (hour < 12) return 'Good Morning, ';
  if (hour < 18) return 'Good Afternoon, ';
  return 'Good Evening, ';
};

// for time we will get formatted time with sec, min and hr units
export const formatDurationWithUnits = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
};

// getting artist names from api response in comma sepetared
export const getArtistsName = (artists: SongResponseType['artists']) =>
  artists?.primary?.map(a => a.name).join(', ') || 'Unknown Artist';

export const getArtistsImageUrl = (
  artists: SongResponseType['artists'],
):
  | { type: 'images'; urls: string[]; name: string[] }
  | { type: 'text'; text: string } => {
  const primary = artists?.primary;

  if (!primary || primary.length === 0) {
    return { type: 'text', text: 'Unknown Artist' };
  }

  const allHaveUrl = primary.every(a => !!a.image?.[2]?.url);

  if (allHaveUrl) {
    return {
      type: 'images',
      urls: primary.map(a => a.image![2]!.url),
      name: primary.map(a => a.name),
    };
  }

  return {
    type: 'text',
    text: primary.map(a => a.name).join(', '),
  };
};

export const formatSeconds = (secs: number) => {
  if (!secs || isNaN(secs)) return '0:00';
  const minutes = Math.floor(secs / 60);
  const seconds = Math.floor(secs % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

export const mapZustandSongRespToTrackPlayer = (
  songList: SongResponseType[],
) => {
  const formattedSongDetails: Track[] = songList.map(item => ({
    id: item.id,
    url: item.downloadUrl[4].url,
    title: item.name,
    artistFromAPI: item.artists,
    artist: getArtistsName(item.artists),
    artwork: item.image[2].url,
    duration: item.duration,
    albumId: item.album.id,
    album: item.album.name,
  }));

  return formattedSongDetails;
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const generateUniqueId = () => {
  return Date.now().toString();
};

export const handleshareSongClick = async (
  songName: string,
  album: string,
  songId: string,
) => {
  try {
    const result = await Share.share(
      {
        message: `Listen *${songName}* from *${album}* — this one's worth your time. Explore ad-free High quality music only on Vibe:\nhttps://vibe-one-lake.vercel.app/songId/${songId}`,
        url: `https://vibe-one-lake.vercel.app/songId/${songId}`,
      },
      {
        dialogTitle: 'Share',
      },
    );

    if (result.action === Share.sharedAction) {
      console.log('Shared successfully');
    } else if (result.action === Share.dismissedAction) {
      console.log('Share dismissed');
    }
  } catch (error) {
    console.error(error);
  }
};
