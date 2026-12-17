jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

import axios from 'axios';
import {
  extractVideoIdFromTrackId,
  extractYouTubeVideoId,
  isStreamUrlExpired,
  isYoutubeTrackId,
  mapYoutubeItemToSongResponse,
  resolveYouTubeMedia,
  toYoutubeTrackId,
} from '../src/services/youtubeService';
import { useYoutubeImportStore } from '../src/zustand/youtubeImportStore';
import { YoutubeResolvedItem } from '../src/type/YoutubeImportType';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('YouTube URL extraction & helpers', () => {
  test('extracts ID from standard, short, shorts, music, embed, and share text URLs', () => {
    expect(
      extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?si=abc123'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('https://www.youtube.com/shorts/dQw4w9WgXcQ'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('https://music.youtube.com/watch?v=dQw4w9WgXcQ&list=RD1'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('https://www.youtube.com/live/dQw4w9WgXcQ?feature=share'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('https://m.youtube.com/watch?v=dQw4w9WgXcQ&amp;t=12s'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId(
        'https://www.youtube.com/attribution_link?a=123&u=%2Fwatch%3Fv%3DdQw4w9WgXcQ%26feature%3Dshare',
      ),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('Check out this song (https://youtu.be/dQw4w9WgXcQ!)'),
    ).toBe('dQw4w9WgXcQ');
    expect(
      extractYouTubeVideoId('youtu.be/dQw4w9WgXcQ?si=xyz'),
    ).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeVideoId('dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  test('returns null for non-YouTube or invalid URLs', () => {
    expect(extractYouTubeVideoId('')).toBeNull();
    expect(extractYouTubeVideoId('https://vimeo.com/123456')).toBeNull();
    expect(extractYouTubeVideoId('https://youtube.com/watch?v=short')).toBeNull();
  });

  test('detects stream URL expiration accurately', () => {
    const futureSec = Math.floor(Date.now() / 1000) + 3600;
    const pastSec = Math.floor(Date.now() / 1000) - 60;
    expect(isStreamUrlExpired(`https://cdn.example/videoplayback?expire=${futureSec}`)).toBe(false);
    expect(isStreamUrlExpired(`https://cdn.example/videoplayback?expire=${pastSec}`)).toBe(true);
    expect(isStreamUrlExpired('')).toBe(true);
    expect(isStreamUrlExpired('https://cdn.example/direct.mp3')).toBe(false);
  });

  test('track ID helpers and SongResponseType mapping preserve MP3 playback fields', () => {
    const item: YoutubeResolvedItem = {
      id: 'dQw4w9WgXcQ',
      sourceUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Never Gonna Give You Up',
      author: 'Rick Astley',
      thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      duration: 213,
      mp3Url: 'https://cdn.example/audio.m4a',
      mp4Url: 'https://cdn.example/video.mp4',
      importedAt: 1700000000000,
      preferredFormat: 'mp3',
    };

    const trackId = toYoutubeTrackId(item.id);
    expect(isYoutubeTrackId(trackId)).toBe(true);
    expect(extractVideoIdFromTrackId(trackId)).toBe('dQw4w9WgXcQ');

    const mapped = mapYoutubeItemToSongResponse(item);
    expect(mapped.id).toBe('yt_dQw4w9WgXcQ');
    expect(mapped.name).toBe('Never Gonna Give You Up');
    expect(mapped.downloadUrl[0].url).toBe('https://cdn.example/audio.m4a');
    expect(mapped.artists.primary[0].name).toBe('Rick Astley');
  });
});

describe('YouTube resolver & store', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useYoutubeImportStore.getState().clearImports();
    useYoutubeImportStore.getState().setPreferredFormat('mp3');
    useYoutubeImportStore.getState().setCustomResolverUrl('');
  });

  test('resolves MP3 and MP4 streams from Innertube response', async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: {
        title: 'Test Track',
        author_name: 'Test Channel',
        thumbnail_url: 'https://i.ytimg.com/vi/abc123def45/hqdefault.jpg',
      },
    });
    mockedAxios.post.mockResolvedValueOnce({
      data: {
        videoDetails: {
          videoId: 'abc123def45',
          title: 'Test Track',
          author: 'Test Channel',
          lengthSeconds: '185',
        },
        streamingData: {
          formats: [
            {
              itag: 22,
              mimeType: 'video/mp4; codecs="avc1.64001F, mp4a.40.2"',
              bitrate: 1200000,
              qualityLabel: '720p',
              url: 'https://cdn.example/video720.mp4',
            },
          ],
          adaptiveFormats: [
            {
              itag: 140,
              mimeType: 'audio/mp4; codecs="mp4a.40.2"',
              bitrate: 128000,
              url: 'https://cdn.example/audio128.m4a',
            },
          ],
        },
      },
    });

    const resolved = await resolveYouTubeMedia('https://youtu.be/abc123def45');
    expect(resolved.id).toBe('abc123def45');
    expect(resolved.mp3Url).toBe('https://cdn.example/audio128.m4a');
    expect(resolved.mp4Url).toBe('https://cdn.example/video720.mp4');
    expect(resolved.mp4RequiresAudioTrack).toBe(false);
    expect(resolved.duration).toBe(185);
    expect(resolved.preferredFormat).toBe('mp3');
  });

  test('falls back to H.264 adaptive MP4 and marks mp4RequiresAudioTrack when progressive formats are absent', async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: {
        title: 'Adaptive Track',
        author_name: 'Music Channel',
      },
    });
    mockedAxios.post.mockResolvedValueOnce({
      data: {
        videoDetails: {
          videoId: 'kJQP7kiw5Fk',
          title: 'Adaptive Track',
          author: 'Music Channel',
          lengthSeconds: '281',
        },
        streamingData: {
          formats: [],
          adaptiveFormats: [
            {
              itag: 401,
              mimeType: 'video/mp4; codecs="av01.0.12M.08"',
              bitrate: 12000000,
              qualityLabel: '2160p',
              url: 'https://cdn.example/video4k_av1.mp4',
            },
            {
              itag: 136,
              mimeType: 'video/mp4; codecs="avc1.4D401F"',
              bitrate: 2300000,
              qualityLabel: '720p',
              url: 'https://cdn.example/video720_h264.mp4',
            },
            {
              itag: 140,
              mimeType: 'audio/mp4; codecs="mp4a.40.2"',
              bitrate: 130000,
              url: 'https://cdn.example/audio130.m4a',
            },
          ],
        },
      },
    });

    const resolved = await resolveYouTubeMedia(
      'https://music.youtube.com/watch?v=kJQP7kiw5Fk',
    );
    expect(resolved.mp3Url).toBe('https://cdn.example/audio130.m4a');
    expect(resolved.mp4Url).toBe('https://cdn.example/video720_h264.mp4');
    expect(resolved.mp4RequiresAudioTrack).toBe(true);
    expect(resolved.mp4QualityLabel).toBe('MP4 · 720p');
  });

  test('falls back to second Innertube client if first fails and uses HLS when progressive is absent', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: {} });
    mockedAxios.post
      .mockRejectedValueOnce(new Error('HTTP 400'))
      .mockResolvedValueOnce({
        data: {
          videoDetails: {
            videoId: 'xyz987uvw65',
            title: 'HLS Video',
            author: 'Creator',
            lengthSeconds: '90',
          },
          streamingData: {
            formats: [],
            hlsManifestUrl: 'https://manifest.googlevideo.com/hls/playlist.m3u8',
            adaptiveFormats: [
              {
                itag: 140,
                mimeType: 'audio/mp4; codecs="mp4a.40.2"',
                bitrate: 128000,
                url: 'https://cdn.example/audio128.m4a',
              },
            ],
          },
        },
      });

    const resolved = await resolveYouTubeMedia(
      'https://www.youtube.com/shorts/xyz987uvw65',
    );
    expect(resolved.mp3Url).toBe('https://cdn.example/audio128.m4a');
    expect(resolved.mp4Url).toBe(
      'https://manifest.googlevideo.com/hls/playlist.m3u8',
    );
    expect(resolved.mp4RequiresAudioTrack).toBe(false);
    expect(resolved.mp4QualityLabel).toBe('MP4 / HLS Stream');
  });

  test('store persists format preference and deduplicates imports by ID', () => {
    const store = useYoutubeImportStore.getState();
    expect(store.preferredFormat).toBe('mp3');

    store.setPreferredFormat('mp4');
    expect(useYoutubeImportStore.getState().preferredFormat).toBe('mp4');

    const base: YoutubeResolvedItem = {
      id: 'abc123def45',
      sourceUrl: 'https://www.youtube.com/watch?v=abc123def45',
      title: 'Song A',
      author: 'Artist A',
      thumbnail: 'https://i.ytimg.com/vi/abc123def45/hqdefault.jpg',
      duration: 120,
      mp3Url: 'https://cdn.example/a.mp3',
      mp4Url: 'https://cdn.example/a.mp4',
      importedAt: 1,
      preferredFormat: 'mp3',
    };

    store.addOrUpdateImport(base);
    store.addOrUpdateImport({ ...base, title: 'Song A Updated', importedAt: 2 });

    expect(useYoutubeImportStore.getState().imports).toHaveLength(1);
    expect(useYoutubeImportStore.getState().imports[0].title).toBe(
      'Song A Updated',
    );
  });
});
