import axios from 'axios';
import { SongResponseType } from '../type/SearchSongByQueryType';
import {
  YoutubeMediaFormat,
  YoutubeResolvedItem,
} from '../type/YoutubeImportType';

export const YT_SONG_ID_PREFIX = 'yt_';

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const URL_IN_TEXT_REGEX =
  /(?:https?:\/\/|(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)\/)[^\s]+/i;
const TRAILING_URL_PUNCTUATION_REGEX = /[.,)!?'"\]>]+$/;
const INNERTUBE_PLAYER_URL =
  'https://www.youtube.com/youtubei/v1/player?prettyPrint=false';
const PIPED_INSTANCES = [
  'https://pipedapi.kavin.rocks',
  'https://api.piped.private.coffee',
];

let cachedVisitorData: { value: string; fetchedAt: number } | null = null;
const VISITOR_DATA_TTL_MS = 10 * 60 * 1000;

type InnertubeFormat = {
  itag?: number;
  url?: string;
  mimeType?: string;
  bitrate?: number;
  qualityLabel?: string;
  audioQuality?: string;
};

type InnertubePlayerResponse = {
  playabilityStatus?: {
    status?: string;
    reason?: string;
  };
  videoDetails?: {
    videoId?: string;
    title?: string;
    author?: string;
    lengthSeconds?: string;
    thumbnail?: {
      thumbnails?: Array<{ url?: string; width?: number; height?: number }>;
    };
  };
  streamingData?: {
    formats?: InnertubeFormat[];
    adaptiveFormats?: InnertubeFormat[];
    hlsManifestUrl?: string;
  };
};

export const isYoutubeTrackId = (id?: string | null): boolean =>
  Boolean(id && id.startsWith(YT_SONG_ID_PREFIX));

export const toYoutubeTrackId = (videoId: string): string =>
  `${YT_SONG_ID_PREFIX}${videoId}`;

export const extractVideoIdFromTrackId = (trackId: string): string =>
  trackId.startsWith(YT_SONG_ID_PREFIX)
    ? trackId.slice(YT_SONG_ID_PREFIX.length)
    : trackId;

export const getYoutubeThumbnailUrl = (videoId: string): string =>
  `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

export const getCanonicalYoutubeUrl = (videoId: string): string =>
  `https://www.youtube.com/watch?v=${videoId}`;

const extractQueryParam = (queryString: string, key: string): string | null => {
  if (!queryString) return null;
  const params = queryString.split('&');
  for (const param of params) {
    const eqIndex = param.indexOf('=');
    if (eqIndex === -1) continue;
    const k = param.slice(0, eqIndex);
    const v = param.slice(eqIndex + 1);
    if (k === key) {
      try {
        return decodeURIComponent(v.replace(/\+/g, ' '));
      } catch {
        return v;
      }
    }
  }
  return null;
};

/**
 * Extracts an 11-character YouTube video ID from standard watch, short, shorts,
 * embed, live, attribution_link, or music.youtube.com URLs (including URLs embedded in pasted share text).
 */
export const extractYouTubeVideoId = (rawInput: string): string | null => {
  const trimmed = (rawInput ?? '').replace(/&amp;/gi, '&').trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  const matchedUrl = (trimmed.match(URL_IN_TEXT_REGEX)?.[0] ?? trimmed).replace(
    TRAILING_URL_PUNCTUATION_REGEX,
    '',
  );
  const normalizedUrl = /^https?:\/\//i.test(matchedUrl)
    ? matchedUrl
    : `https://${matchedUrl}`;

  try {
    const urlWithoutHash = normalizedUrl.split('#')[0];
    const [baseAndPath, queryString = ''] = urlWithoutHash.split('?');
    const hostMatch = baseAndPath.match(/^https?:\/\/([^/]+)(\/.*)?$/i);
    if (!hostMatch) return null;

    const host = hostMatch[1].toLowerCase().replace(/^www\./, '');
    const path = hostMatch[2] ?? '';

    const isYoutubeDomain =
      host === 'youtu.be' ||
      host === 'youtube.com' ||
      host.endsWith('.youtube.com') ||
      host === 'youtube-nocookie.com' ||
      host.endsWith('.youtube-nocookie.com');

    if (!isYoutubeDomain) return null;

    if (host === 'youtu.be') {
      const candidate = path.replace(/^\/+/, '').split('/')[0];
      return YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
    }

    const segments = path.replace(/^\/+/, '').split('/').filter(Boolean);

    if (segments[0] === 'attribution_link') {
      const innerPath = extractQueryParam(queryString, 'u');
      if (innerPath) {
        const innerId = extractYouTubeVideoId(
          `https://www.youtube.com${innerPath.startsWith('/') ? '' : '/'}${innerPath}`,
        );
        if (innerId) return innerId;
      }
    }

    for (const key of ['v', 'vi']) {
      const val = extractQueryParam(queryString, key);
      if (val && YOUTUBE_ID_REGEX.test(val)) {
        return val;
      }
    }

    if (
      segments.length >= 2 &&
      ['shorts', 'embed', 'live', 'v', 'e', 'watch'].includes(segments[0]) &&
      YOUTUBE_ID_REGEX.test(segments[1])
    ) {
      return segments[1];
    }
  } catch {
    return null;
  }

  return null;
};

/**
 * Checks whether a signed YouTube media URL has expired or is within 2 minutes of expiry.
 */
export const isStreamUrlExpired = (streamUrl?: string | null): boolean => {
  if (!streamUrl) return true;
  const match = streamUrl.match(/[?&]expire=(\d+)/);
  if (!match) return false;
  const expireEpochSec = Number(match[1]);
  if (!Number.isFinite(expireEpochSec)) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  return expireEpochSec - nowSec < 120;
};

export const fetchYouTubeOEmbed = async (
  videoId: string,
): Promise<{ title?: string; author?: string; thumbnail?: string }> => {
  try {
    const resp = await axios.get('https://www.youtube.com/oembed', {
      params: {
        url: getCanonicalYoutubeUrl(videoId),
        format: 'json',
      },
      timeout: 6000,
    });
    return {
      title: resp.data?.title,
      author: resp.data?.author_name,
      thumbnail: resp.data?.thumbnail_url,
    };
  } catch {
    return {};
  }
};

const pickBestProgressiveMp4 = (
  formats: InnertubeFormat[] = [],
): InnertubeFormat | undefined => {
  const mp4WithUrl = formats.filter(
    f =>
      Boolean(f.url) &&
      (f.mimeType?.includes('video/mp4') || f.itag === 22 || f.itag === 18),
  );
  if (!mp4WithUrl.length) {
    return formats.find(f => Boolean(f.url));
  }
  return [...mp4WithUrl].sort((a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0))[0];
};

const pickBestAdaptiveMp4 = (
  adaptiveFormats: InnertubeFormat[] = [],
): InnertubeFormat | undefined => {
  const mp4Videos = adaptiveFormats.filter(
    f => Boolean(f.url) && f.mimeType?.includes('video/mp4'),
  );
  if (!mp4Videos.length) return undefined;

  // Prefer H.264 (avc1) for universal iOS/Android hardware decoder compatibility
  const h264 = mp4Videos.filter(f => f.mimeType?.includes('avc1'));
  const codecPool = h264.length ? h264 : mp4Videos;

  // Cap preference at 1080p so 4K/HDR streams don't overwhelm mobile playback
  const mobileFriendly = codecPool.filter(f => {
    const heightMatch = f.qualityLabel?.match(/(\d{3,4})p/);
    const height = heightMatch ? Number(heightMatch[1]) : 0;
    return height === 0 || height <= 1080;
  });
  const pool = mobileFriendly.length ? mobileFriendly : codecPool;

  return [...pool].sort((a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0))[0];
};

const pickBestAudioFormat = (
  adaptiveFormats: InnertubeFormat[] = [],
  progressiveFormats: InnertubeFormat[] = [],
): InnertubeFormat | undefined => {
  const directAudio = adaptiveFormats.filter(
    f => Boolean(f.url) && f.mimeType?.startsWith('audio/'),
  );
  const m4aOrMp3 = directAudio.filter(
    f =>
      f.mimeType?.includes('audio/mp4') ||
      f.mimeType?.includes('audio/mpeg') ||
      f.itag === 140 ||
      f.itag === 141,
  );
  const pool = m4aOrMp3.length ? m4aOrMp3 : directAudio;
  if (pool.length) {
    return [...pool].sort((a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0))[0];
  }
  return pickBestProgressiveMp4(progressiveFormats);
};

const pickBestThumbnail = (
  videoId: string,
  thumbnails?: Array<{ url?: string; width?: number }>,
): string => {
  if (thumbnails?.length) {
    const sorted = [...thumbnails]
      .filter(t => Boolean(t.url))
      .sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
    if (sorted[0]?.url) return sorted[0].url;
  }
  return getYoutubeThumbnailUrl(videoId);
};

const formatBitrateLabel = (bitrate?: number, fallback = 'Audio'): string => {
  if (!bitrate || bitrate <= 0) return fallback;
  const kbps = Math.round(bitrate / 1000);
  return `MP3 / Audio · ${kbps}kbps`;
};

type InnertubeClientConfig = {
  clientId: string;
  context: {
    client: Record<string, string | number>;
  };
  userAgent: string;
};

const INNERTUBE_CLIENTS: InnertubeClientConfig[] = [
  {
    clientId: '3',
    context: {
      client: {
        clientName: 'ANDROID',
        clientVersion: '20.10.38',
        androidSdkVersion: 35,
        osName: 'Android',
        osVersion: '15',
        hl: 'en',
        gl: 'US',
      },
    },
    userAgent:
      'com.google.android.youtube/20.10.38 (Linux; U; Android 15; en_US; Pixel 9) gzip',
  },
  {
    clientId: '5',
    context: {
      client: {
        clientName: 'IOS',
        clientVersion: '20.10.4',
        deviceMake: 'Apple',
        deviceModel: 'iPhone16,2',
        osName: 'iPhone',
        osVersion: '18.3.2.22D82',
        hl: 'en',
        gl: 'US',
      },
    },
    userAgent:
      'com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X)',
  },
  {
    clientId: '28',
    context: {
      client: {
        clientName: 'ANDROID_VR',
        clientVersion: '1.60.19',
        deviceMake: 'Oculus',
        deviceModel: 'Quest 3',
        androidSdkVersion: 32,
        osName: 'Android',
        osVersion: '12L',
        hl: 'en',
        gl: 'US',
      },
    },
    userAgent:
      'com.google.android.apps.youtube.vr.oculus/1.60.19 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip',
  },
];

const fetchYoutubeVisitorData = async (): Promise<string | null> => {
  if (
    cachedVisitorData &&
    Date.now() - cachedVisitorData.fetchedAt < VISITOR_DATA_TTL_MS
  ) {
    return cachedVisitorData.value;
  }
  try {
    const resp = await axios.get<string>('https://www.youtube.com/sw.js_data', {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
      },
      responseType: 'text',
      timeout: 5000,
    });
    const text = typeof resp.data === 'string' ? resp.data : '';
    const match = text.match(/"(Cg[a-zA-Z0-9%_-]{10,})"/);
    if (match?.[1]) {
      cachedVisitorData = { value: match[1], fetchedAt: Date.now() };
      return match[1];
    }
  } catch {
    // Ignore visitorData fetch failures; proceed without it
  }
  return null;
};

const requestInnertubePlayer = async (
  videoId: string,
  clientCfg: InnertubeClientConfig,
  preferredFormat: YoutubeMediaFormat,
  visitorData?: string | null,
): Promise<{ item: YoutubeResolvedItem | null; reason?: string }> => {
  const clientPayload = visitorData
    ? { ...clientCfg.context.client, visitorData }
    : clientCfg.context.client;

  const resp = await axios.post<InnertubePlayerResponse>(
    INNERTUBE_PLAYER_URL,
    {
      videoId,
      context: { client: clientPayload },
      contentCheckOk: true,
      racyCheckOk: true,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': clientCfg.userAgent,
        'X-YouTube-Client-Name': clientCfg.clientId,
        'X-YouTube-Client-Version': String(clientCfg.context.client.clientVersion),
      },
      timeout: 9000,
    },
  );

  const data = resp.data;
  const progressiveFormats = data?.streamingData?.formats ?? [];
  const adaptiveFormats = data?.streamingData?.adaptiveFormats ?? [];
  const hlsManifestUrl = data?.streamingData?.hlsManifestUrl ?? '';

  const bestProgressiveMp4 = pickBestProgressiveMp4(progressiveFormats);
  const bestAdaptiveMp4 =
    !bestProgressiveMp4?.url && !hlsManifestUrl
      ? pickBestAdaptiveMp4(adaptiveFormats)
      : undefined;
  const bestAudio = pickBestAudioFormat(adaptiveFormats, progressiveFormats);

  const mp4Url =
    bestProgressiveMp4?.url || hlsManifestUrl || bestAdaptiveMp4?.url || '';
  const mp3Url = bestAudio?.url || mp4Url;

  if (!mp3Url && !mp4Url) {
    return { item: null, reason: data?.playabilityStatus?.reason };
  }

  const mp4RequiresAudioTrack = Boolean(
    !bestProgressiveMp4?.url &&
      !hlsManifestUrl &&
      bestAdaptiveMp4?.url &&
      bestAudio?.url &&
      bestAdaptiveMp4.url !== bestAudio.url,
  );

  const details = data?.videoDetails;
  return {
    item: {
      id: videoId,
      sourceUrl: getCanonicalYoutubeUrl(videoId),
      title: details?.title || `YouTube Video (${videoId})`,
      author: details?.author || 'YouTube',
      thumbnail: pickBestThumbnail(videoId, details?.thumbnail?.thumbnails),
      duration: Number(details?.lengthSeconds ?? 0) || 0,
      mp3Url,
      mp4Url,
      mp4RequiresAudioTrack,
      mp3QualityLabel: formatBitrateLabel(bestAudio?.bitrate, 'Audio Stream'),
      mp4QualityLabel: bestProgressiveMp4?.qualityLabel
        ? `MP4 · ${bestProgressiveMp4.qualityLabel}`
        : hlsManifestUrl
          ? 'MP4 / HLS Stream'
          : bestAdaptiveMp4?.qualityLabel
            ? `MP4 · ${bestAdaptiveMp4.qualityLabel}`
            : 'MP4 Video',
      resolverSource: 'innertube',
      importedAt: Date.now(),
      preferredFormat,
    },
  };
};

const resolveViaInnertube = async (
  videoId: string,
  preferredFormat: YoutubeMediaFormat,
): Promise<{ item: YoutubeResolvedItem | null; reason?: string }> => {
  let lastReason: string | undefined;

  for (const clientCfg of INNERTUBE_CLIENTS) {
    try {
      const result = await requestInnertubePlayer(
        videoId,
        clientCfg,
        preferredFormat,
      );
      if (result.item) return result;
      if (result.reason) lastReason = result.reason;
    } catch {
      continue;
    }
  }

  // Retry primary mobile clients once with a fresh visitorData token if needed
  const visitorData = await fetchYoutubeVisitorData();
  if (visitorData) {
    for (const clientCfg of INNERTUBE_CLIENTS.slice(0, 2)) {
      try {
        const result = await requestInnertubePlayer(
          videoId,
          clientCfg,
          preferredFormat,
          visitorData,
        );
        if (result.item) return result;
        if (result.reason) lastReason = result.reason;
      } catch {
        continue;
      }
    }
  }

  return { item: null, reason: lastReason };
};

const resolveViaPiped = async (
  videoId: string,
  preferredFormat: YoutubeMediaFormat,
): Promise<YoutubeResolvedItem | null> => {
  for (const instance of PIPED_INSTANCES) {
    try {
      const resp = await axios.get(`${instance}/streams/${videoId}`, {
        timeout: 9000,
      });
      const data = resp.data;
      const audioStreams: Array<{
        url?: string;
        mimeType?: string;
        bitrate?: number;
      }> = data?.audioStreams ?? [];
      const videoStreams: Array<{
        url?: string;
        mimeType?: string;
        videoOnly?: boolean;
        quality?: string;
        bitrate?: number;
      }> = data?.videoStreams ?? [];

      const bestAudio = [...audioStreams]
        .filter(s => Boolean(s.url))
        .sort((a, b) => {
          const aScore = a.mimeType?.includes('mp4') ? 1 : 0;
          const bScore = b.mimeType?.includes('mp4') ? 1 : 0;
          if (aScore !== bScore) return bScore - aScore;
          return (b.bitrate ?? 0) - (a.bitrate ?? 0);
        })[0];

      const bestMp4 = [...videoStreams]
        .filter(
          s =>
            Boolean(s.url) &&
            !s.videoOnly &&
            (s.mimeType?.includes('mp4') ?? true),
        )
        .sort((a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0))[0];

      const mp4Url = bestMp4?.url || data?.hls || '';
      const mp3Url = bestAudio?.url || mp4Url;
      if (!mp3Url && !mp4Url) continue;

      return {
        id: videoId,
        sourceUrl: getCanonicalYoutubeUrl(videoId),
        title: data?.title || `YouTube Video (${videoId})`,
        author: data?.uploader || 'YouTube',
        thumbnail: data?.thumbnailUrl || getYoutubeThumbnailUrl(videoId),
        duration: Number(data?.duration ?? 0) || 0,
        mp3Url,
        mp4Url,
        mp3QualityLabel: formatBitrateLabel(bestAudio?.bitrate, 'Audio Stream'),
        mp4QualityLabel: bestMp4?.quality
          ? `MP4 · ${bestMp4.quality}`
          : data?.hls
            ? 'MP4 / HLS Stream'
            : 'MP4 Video',
        resolverSource: 'piped',
        importedAt: Date.now(),
        preferredFormat,
      };
    } catch {
      continue;
    }
  }
  return null;
};

const resolveViaCustomEndpoint = async (
  endpointUrl: string,
  videoId: string,
  preferredFormat: YoutubeMediaFormat,
): Promise<YoutubeResolvedItem | null> => {
  const cleanEndpoint = endpointUrl.trim().replace(/\/+$/, '');
  if (!cleanEndpoint) return null;

  const sourceUrl = getCanonicalYoutubeUrl(videoId);

  // Try standard GET /?url=... first (yt-dlp / custom backend style)
  try {
    const resp = await axios.get(cleanEndpoint, {
      params: { url: sourceUrl, videoId },
      timeout: 12000,
    });
    const d = resp.data?.data ?? resp.data;
    const mp3Url = d?.mp3Url || d?.audioUrl || d?.url || '';
    const mp4Url = d?.mp4Url || d?.videoUrl || '';
    if (mp3Url || mp4Url) {
      return {
        id: videoId,
        sourceUrl,
        title: d?.title || `YouTube Video (${videoId})`,
        author: d?.author || d?.uploader || 'YouTube',
        thumbnail: d?.thumbnail || getYoutubeThumbnailUrl(videoId),
        duration: Number(d?.duration ?? 0) || 0,
        mp3Url: mp3Url || mp4Url,
        mp4Url: mp4Url || mp3Url,
        mp3QualityLabel: d?.mp3Quality || 'MP3 Audio',
        mp4QualityLabel: d?.mp4Quality || 'MP4 Video',
        resolverSource: 'custom',
        importedAt: Date.now(),
        preferredFormat,
      };
    }
  } catch {
    // Fallback to Cobalt POST style
  }

  try {
    const [audioResp, videoResp] = await Promise.all([
      axios.post(
        cleanEndpoint,
        { url: sourceUrl, downloadMode: 'audio', audioFormat: 'mp3' },
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          timeout: 12000,
        },
      ),
      axios
        .post(
          cleanEndpoint,
          { url: sourceUrl, videoQuality: '720' },
          {
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            timeout: 12000,
          },
        )
        .catch(() => null),
    ]);

    const mp3Url = audioResp?.data?.url ?? '';
    const mp4Url = videoResp?.data?.url ?? '';
    if (mp3Url || mp4Url) {
      return {
        id: videoId,
        sourceUrl,
        title: `YouTube Video (${videoId})`,
        author: 'YouTube',
        thumbnail: getYoutubeThumbnailUrl(videoId),
        duration: 0,
        mp3Url: mp3Url || mp4Url,
        mp4Url: mp4Url || mp3Url,
        mp3QualityLabel: 'MP3 Audio',
        mp4QualityLabel: 'MP4 Video',
        resolverSource: 'custom',
        importedAt: Date.now(),
        preferredFormat,
      };
    }
  } catch {
    return null;
  }

  return null;
};

/**
 * Resolves a pasted YouTube URL or video ID into playable MP3 (audio) and MP4 (video) streams.
 */
export const resolveYouTubeMedia = async (
  input: string,
  options?: {
    customResolverUrl?: string;
    preferredFormat?: YoutubeMediaFormat;
  },
): Promise<YoutubeResolvedItem> => {
  const videoId = extractYouTubeVideoId(input);
  if (!videoId) {
    throw new Error(
      'Please paste a valid YouTube link (youtube.com, youtu.be, shorts, or music.youtube.com).',
    );
  }

  const preferredFormat = options?.preferredFormat ?? 'mp3';
  const oEmbedPromise = fetchYouTubeOEmbed(videoId);

  let resolved: YoutubeResolvedItem | null = null;
  let innertubeReason: string | undefined;

  if (options?.customResolverUrl?.trim()) {
    resolved = await resolveViaCustomEndpoint(
      options.customResolverUrl,
      videoId,
      preferredFormat,
    );
  }

  if (!resolved) {
    const innertubeResult = await resolveViaInnertube(videoId, preferredFormat);
    resolved = innertubeResult.item;
    innertubeReason = innertubeResult.reason;
  }

  if (!resolved) {
    resolved = await resolveViaPiped(videoId, preferredFormat);
  }

  if (!resolved) {
    const detail = innertubeReason ? ` (${innertubeReason})` : '';
    throw new Error(
      `Could not extract playable MP3/MP4 streams for this video${detail}. Try another link or configure a custom extractor URL in Settings.`,
    );
  }

  const oEmbed = await oEmbedPromise;
  return {
    ...resolved,
    title:
      resolved.title && !resolved.title.startsWith('YouTube Video (')
        ? resolved.title
        : oEmbed.title || resolved.title,
    author:
      resolved.author && resolved.author !== 'YouTube'
        ? resolved.author
        : oEmbed.author || resolved.author,
    thumbnail:
      resolved.thumbnail || oEmbed.thumbnail || getYoutubeThumbnailUrl(videoId),
  };
};

/**
 * Maps a resolved YouTube item to SongResponseType so Vibe's TrackPlayer,
 * ExpandedMusicPlayer, CollapsedMusicPlayer, Queue, and History work seamlessly.
 */
export const mapYoutubeItemToSongResponse = (
  item: YoutubeResolvedItem,
): SongResponseType => {
  const audioStreamUrl = item.mp3Url || item.mp4Url;
  const thumb = item.thumbnail || getYoutubeThumbnailUrl(item.id);
  const trackId = toYoutubeTrackId(item.id);

  return {
    id: trackId,
    name: item.title,
    type: 'youtube',
    year: null,
    releaseDate: null,
    duration: item.duration || 0,
    label: 'YouTube Import',
    explicitContent: false,
    playCount: null,
    language: 'YouTube',
    hasLyrics: false,
    lyricsId: null,
    url: item.sourceUrl,
    copyright: null,
    album: {
      id: '',
      name: 'YouTube Import (MP3)',
      url: item.sourceUrl,
    },
    artists: {
      primary: [
        {
          id: '',
          name: item.author || 'YouTube',
          role: 'Channel',
          image: [{ quality: '500x500', url: thumb }],
          type: 'artist',
          url: item.sourceUrl,
        },
      ],
      featured: [],
      all: [],
    },
    image: [
      { quality: '50x50', url: thumb },
      { quality: '150x150', url: thumb },
      { quality: '500x500', url: thumb },
    ],
    downloadUrl: [
      { quality: '96kbps', url: audioStreamUrl },
      { quality: '160kbps', url: audioStreamUrl },
      { quality: '320kbps', url: audioStreamUrl },
    ],
  };
};
