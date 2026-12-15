jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

jest.mock('../src/services/addSongHistoryToFirebaseService', () => ({
  addSongHistoryToFirebase: jest.fn(() => Promise.resolve()),
}));

jest.mock('react-native-track-player', () => ({
  __esModule: true,
  default: {
    setupPlayer: jest.fn(),
    updateOptions: jest.fn(),
    setRepeatMode: jest.fn(),
    setRate: jest.fn(),
    setPlayWhenReady: jest.fn(),
    getQueue: jest.fn(() => Promise.resolve([])),
    getActiveTrackIndex: jest.fn(() => Promise.resolve(0)),
    getProgress: jest.fn(() => Promise.resolve({ position: 0, duration: 200 })),
    skip: jest.fn(() => Promise.resolve()),
    play: jest.fn(() => Promise.resolve()),
  },
  RepeatMode: { Off: 1, Track: 2, Queue: 3 },
}));

import TrackPlayer from 'react-native-track-player';
import { useLibraryStore } from '../src/zustand/libraryStore';
import { useQueueStore } from '../src/zustand/queueStore';
import { usePlayerStore } from '../src/zustand/playerStore';
import { skipToNextTrack, skipToPreviousTrack } from '../src/utils/playerService.utils';
import {
  decodeHtmlEntities,
  formatCompactNumber,
  getDownloadUrlForQuality,
  getSongArtworkUrl,
  mapZustandSongRespToTrackPlayer,
} from '../src/utils/Utility';
import api from '../src/axios/apiInterceptor';
import { getNewReleaseSongs, getTrendingSongs } from '../src/services/searchService';
import { SongResponseType } from '../src/type/SearchSongByQueryType';

const makeSong = (id: string, name = `Song ${id}`): SongResponseType => ({
  id,
  name,
  type: 'song',
  year: '2026',
  releaseDate: '2026-10-01',
  duration: 210,
  label: 'T-Series',
  explicitContent: false,
  playCount: 1500000,
  language: 'hindi',
  hasLyrics: true,
  lyricsId: null,
  url: `https://example.com/${id}`,
  copyright: null,
  album: { id: `alb_${id}`, name: `Album &quot;${id}&quot;`, url: '' },
  artists: {
    primary: [
      {
        id: `art_${id}`,
        name: `Artist ${id}`,
        role: 'singer',
        image: [{ quality: '500x500', url: `https://img/${id}.jpg` }],
        type: 'artist',
        url: '',
      },
    ],
    featured: [],
    all: [],
  },
  image: [
    { quality: '50x50', url: `https://img/${id}_50.jpg` },
    { quality: '150x150', url: `https://img/${id}_150.jpg` },
    { quality: '500x500', url: `https://img/${id}_500.jpg` },
  ],
  downloadUrl: [
    { quality: '96kbps', url: `https://cdn/${id}_96.mp4` },
    { quality: '160kbps', url: `https://cdn/${id}_160.mp4` },
    { quality: '320kbps', url: `https://cdn/${id}_320.mp4` },
  ],
});

describe('Library Store', () => {
  beforeEach(() => {
    useLibraryStore.getState().clearLibrary();
  });

  test('toggles liked songs on and off', () => {
    const song = makeSong('1', 'Tum Hi Ho');
    expect(useLibraryStore.getState().toggleLikeSong(song)).toBe(true);
    expect(useLibraryStore.getState().isSongLiked('1')).toBe(true);
    expect(useLibraryStore.getState().likedSongs).toHaveLength(1);

    expect(useLibraryStore.getState().toggleLikeSong(song)).toBe(false);
    expect(useLibraryStore.getState().isSongLiked('1')).toBe(false);
    expect(useLibraryStore.getState().likedSongs).toHaveLength(0);
  });

  test('toggles saved albums and followed artists', () => {
    const album = {
      id: 'a1',
      name: 'Rockstar',
      artists: 'A. R. Rahman',
      image: [],
      year: 2011,
      songCount: 14,
    };
    const artist = {
      id: 'ar1',
      name: 'Arijit Singh',
      image: [],
      followerCount: 12000000,
    };

    expect(useLibraryStore.getState().toggleLikeAlbum(album)).toBe(true);
    expect(useLibraryStore.getState().isAlbumLiked('a1')).toBe(true);
    expect(useLibraryStore.getState().toggleFollowArtist(artist)).toBe(true);
    expect(useLibraryStore.getState().isArtistFollowed('ar1')).toBe(true);

    useLibraryStore.getState().toggleLikeAlbum(album);
    useLibraryStore.getState().toggleFollowArtist(artist);
    expect(useLibraryStore.getState().likedAlbums).toHaveLength(0);
    expect(useLibraryStore.getState().followedArtists).toHaveLength(0);
  });
});

describe('Queue & Player Stores', () => {
  beforeEach(() => {
    useQueueStore.getState().clearSongQueue();
    usePlayerStore.getState().clearAllData();
  });

  test('inserts play-next song immediately after active song', () => {
    const s1 = makeSong('1');
    const s2 = makeSong('2');
    const s3 = makeSong('3');

    useQueueStore.getState().setSongsQueue([s1, s2]);
    useQueueStore.getState().insertPlayNext(s3, '1');

    expect(useQueueStore.getState().songsQueue.map(s => s.id)).toEqual([
      '1',
      '3',
      '2',
    ]);
  });

  test('moves and removes tracks in queue', () => {
    const songs = [makeSong('1'), makeSong('2'), makeSong('3')];
    useQueueStore.getState().setSongsQueue(songs);

    useQueueStore.getState().moveSongInQueue(2, 0);
    expect(useQueueStore.getState().songsQueue.map(s => s.id)).toEqual([
      '3',
      '1',
      '2',
    ]);

    useQueueStore.getState().removeSongFromQueue(1);
    expect(useQueueStore.getState().songsQueue.map(s => s.id)).toEqual([
      '3',
      '2',
    ]);
  });

  test('shuffle preserves active track first and unshuffle restores original order', () => {
    const songs = [makeSong('1'), makeSong('2'), makeSong('3'), makeSong('4')];
    useQueueStore.getState().setSongsQueue(songs);

    const shuffled = useQueueStore.getState().shuffleQueue('2');
    expect(shuffled[0].id).toBe('2');
    expect(shuffled).toHaveLength(4);

    const restored = useQueueStore.getState().unshuffleQueue();
    expect(restored.map(s => s.id)).toEqual(['1', '2', '3', '4']);
  });

  test('player store tracks quality, speed, repeat, autoplay, and sleep timer', () => {
    const store = usePlayerStore.getState();
    store.setAudioQuality('160kbps');
    store.setPlaybackRate(1.25);
    store.setRepeatMode('track');
    store.setAutoplayRadio(false);
    store.setSleepTimerEndAt(123456);

    const updated = usePlayerStore.getState();
    expect(updated.audioQuality).toBe('160kbps');
    expect(updated.playbackRate).toBe(1.25);
    expect(updated.repeatMode).toBe('track');
    expect(updated.autoplayRadio).toBe(false);
    expect(updated.sleepTimerEndAt).toBe(123456);
  });

  test('skipToNextTrack and skipToPreviousTrack advance deterministically without resetting queue', async () => {
    const tracks = [
      { id: '1', url: 'u1', title: 'One', artist: 'A' },
      { id: '2', url: 'u2', title: 'Two', artist: 'B' },
      { id: '3', url: 'u3', title: 'Three', artist: 'C' },
    ];
    useQueueStore.getState().setSongsQueue([makeSong('1'), makeSong('2'), makeSong('3')]);
    usePlayerStore.getState().setActiveTrackAndId(tracks[0]);

    (TrackPlayer.getQueue as jest.Mock).mockResolvedValue(tracks);
    (TrackPlayer.getActiveTrackIndex as jest.Mock)
      .mockResolvedValueOnce(0)
      .mockResolvedValueOnce(1)
      .mockResolvedValueOnce(2);

    await skipToNextTrack();
    expect(TrackPlayer.skip).toHaveBeenCalledWith(1);
    expect(usePlayerStore.getState().activeTrack?.id).toBe('2');
    expect(usePlayerStore.getState().loadedTrackId).toBe('2');

    await skipToNextTrack();
    expect(TrackPlayer.skip).toHaveBeenCalledWith(2);
    expect(usePlayerStore.getState().activeTrack?.id).toBe('3');

    await skipToPreviousTrack();
    expect(TrackPlayer.skip).toHaveBeenCalledWith(1);
    expect(usePlayerStore.getState().activeTrack?.id).toBe('2');
  });
});

describe('Utility & Search Service', () => {
  test('selects preferred audio quality with safe fallback', () => {
    const song = makeSong('99');
    expect(getDownloadUrlForQuality(song.downloadUrl, '160kbps')).toBe(
      'https://cdn/99_160.mp4',
    );
    expect(getDownloadUrlForQuality(song.downloadUrl, '320kbps')).toBe(
      'https://cdn/99_320.mp4',
    );
    expect(getDownloadUrlForQuality([], '320kbps')).toBe('');
  });

  test('maps song to TrackPlayer track using preferred quality and decoded metadata', () => {
    const song = makeSong('5', 'Arijit &amp; Friends');
    const [track] = mapZustandSongRespToTrackPlayer([song], '96kbps');

    expect(track.url).toBe('https://cdn/5_96.mp4');
    expect(track.title).toBe('Arijit & Friends');
    expect(track.album).toBe('Album "5"');
    expect(track.artwork).toBe('https://img/5_500.jpg');
  });

  test('formats compact numbers and HTML entities cleanly', () => {
    expect(formatCompactNumber(1500000)).toBe('1.5M');
    expect(formatCompactNumber(950)).toBe('950');
    expect(decodeHtmlEntities('Love &amp; &#39;Vibe&#39;')).toBe("Love & 'Vibe'");
    expect(getSongArtworkUrl([{ quality: '50x50', url: 'only50.jpg' }])).toBe(
      'only50.jpg',
    );
  });

  test('searchService calls /api/trending and /api/new-releases with language filters', async () => {
    const spy = jest.spyOn(api, 'get').mockResolvedValue({
      data: { success: true, data: [] },
    } as any);

    await getTrendingSongs('hindi', 10);
    expect(spy).toHaveBeenCalledWith('/api/trending', {
      params: { limit: 10, languages: 'hindi' },
    });

    await getNewReleaseSongs(1, 12, 'punjabi');
    expect(spy).toHaveBeenCalledWith('/api/new-releases', {
      params: { page: 1, limit: 12, languages: 'punjabi' },
    });

    spy.mockRestore();
  });
});
