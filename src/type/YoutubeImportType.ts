export type YoutubeMediaFormat = 'mp3' | 'mp4';

export type YoutubeResolvedItem = {
  id: string;
  sourceUrl: string;
  title: string;
  author: string;
  thumbnail: string;
  duration: number;
  mp3Url: string;
  mp4Url: string;
  mp4RequiresAudioTrack?: boolean;
  mp3QualityLabel?: string;
  mp4QualityLabel?: string;
  resolverSource?: 'custom' | 'innertube' | 'piped';
  importedAt: number;
  preferredFormat: YoutubeMediaFormat;
};
