import { Track } from 'react-native-track-player';
import { ImageType, SongResponseType } from '../type/SearchSongByQueryType';
import { Share } from 'react-native';
import { AudioQuality, usePlayerStore } from '../zustand/playerStore';

export const formattedDate = new Date().toLocaleString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

export const decodeHtmlEntities = (text: string) =>
  (text ?? '')
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&apos;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');

export const generate6DigitFromUID = (uid: string): string => {
  let num = 0;
  for (let i = 0; i < uid.length; i++) {
    num += uid.charCodeAt(i);
  }
  return 'User-' + (10000000 + (num % 90000000)).toString();
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning, ';
  if (hour < 18) return 'Good Afternoon, ';
  return 'Good Evening, ';
};

export const formatDurationWithUnits = (totalSeconds: number) => {
  const safe = Math.max(0, Math.floor(totalSeconds || 0));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
};

export const formatCompactNumber = (count: number | null | undefined) => {
  if (count == null || Number.isNaN(count)) return '';
  if (count >= 1_000_000_000) {
    return `${(count / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  }
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return `${count}`;
};

export const getArtistsName = (artists: SongResponseType['artists']) =>
  artists?.primary?.map(a => decodeHtmlEntities(a.name)).join(', ') ||
  'Unknown Artist';

export const getSongArtworkUrl = (image?: ImageType[]) =>
  image?.[2]?.url ?? image?.[1]?.url ?? image?.[0]?.url ?? '';

export const getDownloadUrlForQuality = (
  downloadUrls: ImageType[] | undefined,
  preferredQuality: AudioQuality = '320kbps',
): string => {
  if (!downloadUrls || downloadUrls.length === 0) return '';
  const exact = downloadUrls.find(d => d.quality === preferredQuality);
  if (exact?.url) return exact.url;

  const fallbackOrder: AudioQuality[] = ['320kbps', '160kbps', '96kbps'];
  for (const quality of fallbackOrder) {
    const match = downloadUrls.find(d => d.quality === quality);
    if (match?.url) return match.url;
  }

  return downloadUrls[downloadUrls.length - 1]?.url ?? downloadUrls[0]?.url ?? '';
};

export const getArtistsImageUrl = (
  artists: SongResponseType['artists'],
):
  | { type: 'images'; urls: string[]; name: string[]; ids: string[] }
  | { type: 'text'; text: string } => {
  const primary = artists?.primary;

  if (!primary || primary.length === 0) {
    return { type: 'text', text: 'Unknown Artist' };
  }

  const allHaveUrl = primary.every(a => !!a.image?.[2]?.url || !!a.image?.[0]?.url);

  if (allHaveUrl) {
    return {
      type: 'images',
      urls: primary.map(a => a.image?.[2]?.url ?? a.image?.[0]?.url ?? ''),
      name: primary.map(a => decodeHtmlEntities(a.name)),
      ids: primary.map(a => a.id),
    };
  }

  return {
    type: 'text',
    text: primary.map(a => decodeHtmlEntities(a.name)).join(', '),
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
  qualityOverride?: AudioQuality,
) => {
  const quality = qualityOverride ?? usePlayerStore.getState().audioQuality;
  const formattedSongDetails: Track[] = songList.map(item => ({
    id: item.id,
    url: getDownloadUrlForQuality(item.downloadUrl, quality),
    title: decodeHtmlEntities(item.name),
    artistFromAPI: item.artists,
    artist: getArtistsName(item.artists),
    artwork: getSongArtworkUrl(item.image),
    duration: item.duration,
    albumId: item.album?.id ?? '',
    album: decodeHtmlEntities(item.album?.name ?? ''),
    language: item.language ?? '',
    year: item.year ?? '',
    playCount: item.playCount ?? null,
    explicitContent: item.explicitContent ?? false,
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
