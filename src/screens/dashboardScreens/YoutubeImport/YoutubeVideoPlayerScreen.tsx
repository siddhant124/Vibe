import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Video, {
  OnLoadData,
  OnProgressData,
  OnVideoErrorData,
  ResizeMode,
  VideoRef,
} from 'react-native-video';
import Slider from '@react-native-community/slider';
import TrackPlayer from 'react-native-track-player';
import { moderateScale } from 'react-native-size-matters';
import {
  ArrowPathIcon,
  ArrowsPointingOutIcon,
  ChevronLeftIcon,
  MusicalNoteIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from 'react-native-heroicons/outline';
import {
  PauseIcon,
  PlayIcon,
} from 'react-native-heroicons/solid';
import { useToast } from 'react-native-toast-notifications';
import LayoutScreen from '../../../common/LayoutScreen';
import { ColorList } from '../../../constants/colors';
import { YoutubeResolvedItem } from '../../../type/YoutubeImportType';
import { formatSeconds } from '../../../utils/Utility';
import {
  isStreamUrlExpired,
  mapYoutubeItemToSongResponse,
  resolveYouTubeMedia,
} from '../../../services/youtubeService';
import { playSingleSong } from '../../../utils/playerService.utils';
import { useYoutubeImportStore } from '../../../zustand/youtubeImportStore';

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];

const YoutubeVideoPlayerScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const toast = useToast();
  const videoRef = useRef<VideoRef>(null);
  const audioRef = useRef<VideoRef>(null);
  const audioTimeRef = useRef(0);
  const lastAudioSyncRef = useRef(0);

  const initialItem: YoutubeResolvedItem | undefined = route.params?.item;
  const customResolverUrl = useYoutubeImportStore(
    state => state.customResolverUrl,
  );
  const addOrUpdateImport = useYoutubeImportStore(
    state => state.addOrUpdateImport,
  );

  const [item, setItem] = useState<YoutubeResolvedItem | undefined>(initialItem);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [resizeMode, setResizeMode] = useState<ResizeMode>(ResizeMode.CONTAIN);
  const [isLoading, setIsLoading] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isRefreshingStream, setIsRefreshingStream] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialItem?.duration ?? 0);
  const [isSeeking, setIsSeeking] = useState(false);

  const refreshStream = useCallback(
    async (targetItem: YoutubeResolvedItem) => {
      setIsRefreshingStream(true);
      setVideoError(null);
      try {
        const refreshed = await resolveYouTubeMedia(targetItem.id, {
          customResolverUrl,
          preferredFormat: 'mp4',
        });
        setItem(refreshed);
        addOrUpdateImport(refreshed);
        setIsLoading(true);
      } catch (err: any) {
        setVideoError(
          err?.message || 'Unable to load MP4 video stream. Tap retry.',
        );
      } finally {
        setIsRefreshingStream(false);
      }
    },
    [addOrUpdateImport, customResolverUrl],
  );

  useEffect(() => {
    TrackPlayer.pause().catch(() => {});
  }, []);

  useEffect(() => {
    if (!initialItem) return;
    const audioExpired =
      initialItem.mp4RequiresAudioTrack &&
      isStreamUrlExpired(initialItem.mp3Url);
    if (!initialItem.mp4Url || isStreamUrlExpired(initialItem.mp4Url) || audioExpired) {
      refreshStream(initialItem);
    }
  }, [initialItem, refreshStream]);

  const needsSeparateAudio = Boolean(
    item?.mp4RequiresAudioTrack && item?.mp3Url && item.mp3Url !== item.mp4Url,
  );

  const handleLoad = (data: OnLoadData) => {
    setIsLoading(false);
    setIsBuffering(false);
    setVideoError(null);
    if (data.duration > 0) {
      setDuration(data.duration);
    }
    if (needsSeparateAudio) {
      audioTimeRef.current = 0;
      audioRef.current?.seek(0);
    }
  };

  const handleProgress = (data: OnProgressData) => {
    if (!isSeeking) {
      setCurrentTime(data.currentTime);
      if (
        needsSeparateAudio &&
        !paused &&
        !isLoading &&
        !isBuffering &&
        !videoError &&
        Math.abs(data.currentTime - audioTimeRef.current) > 0.6 &&
        Date.now() - lastAudioSyncRef.current > 1500
      ) {
        lastAudioSyncRef.current = Date.now();
        audioRef.current?.seek(data.currentTime);
      }
    }
  };

  const handleError = (err: OnVideoErrorData) => {
    setIsLoading(false);
    setIsBuffering(false);
    const reason =
      err?.error?.errorString ||
      err?.error?.localizedDescription ||
      'MP4 video stream failed to play.';
    setVideoError(reason);
  };

  const handleSeek = (seconds: number) => {
    const safeMax = duration > 0 ? duration : currentTime + 30;
    const clamped = Math.max(0, Math.min(seconds, safeMax));
    setCurrentTime(clamped);
    videoRef.current?.seek(clamped);
    if (needsSeparateAudio) {
      audioTimeRef.current = clamped;
      audioRef.current?.seek(clamped);
    }
  };

  const handleCycleSpeed = () => {
    const nextIdx = (SPEED_OPTIONS.indexOf(rate) + 1) % SPEED_OPTIONS.length;
    const nextRate = SPEED_OPTIONS[nextIdx];
    setRate(nextRate);
    toast.show(`Video speed: ${nextRate}x`, { type: 'normal' });
  };

  const handleToggleResize = () => {
    setResizeMode(prev =>
      prev === ResizeMode.CONTAIN ? ResizeMode.COVER : ResizeMode.CONTAIN,
    );
  };

  const handleSwitchToMp3 = async () => {
    if (!item) return;
    setPaused(true);
    try {
      let activeItem = item;
      if (!activeItem.mp3Url || isStreamUrlExpired(activeItem.mp3Url)) {
        activeItem = await resolveYouTubeMedia(activeItem.id, {
          customResolverUrl,
          preferredFormat: 'mp3',
        });
        addOrUpdateImport(activeItem);
      }
      const song = mapYoutubeItemToSongResponse(activeItem);
      await playSingleSong(song, false);
      toast.show('Playing in MP3 audio player', { type: 'success' });
      navigation.goBack();
    } catch (err: any) {
      toast.show(err?.message || 'Could not switch to MP3 audio', {
        type: 'danger',
      });
    }
  };

  if (!item) {
    return (
      <LayoutScreen>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No video selected</Text>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.retryBtn}
          >
            <Text style={styles.retryBtnText}>Go Back</Text>
          </Pressable>
        </View>
      </LayoutScreen>
    );
  }

  const videoUri = item.mp4Url || item.mp3Url;

  return (
    <LayoutScreen>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.backBtn}
          >
            <ChevronLeftIcon color={ColorList.white} size={moderateScale(22)} />
          </Pressable>

          <View style={styles.headerMeta}>
            <Text style={styles.headerEyebrow}>MP4 VIDEO PLAYER</Text>
            <Text numberOfLines={1} style={styles.headerTitle}>
              {item.title}
            </Text>
          </View>

          <Pressable
            onPress={handleSwitchToMp3}
            accessibilityRole="button"
            accessibilityLabel="Switch to MP3 Audio"
            style={styles.mp3SwitchBtn}
          >
            <MusicalNoteIcon
              color={ColorList.accentText}
              size={moderateScale(14)}
            />
            <Text style={styles.mp3SwitchText}>MP3</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.videoStage}>
            {videoUri && !isRefreshingStream ? (
              <Video
                ref={videoRef}
                source={{ uri: videoUri }}
                style={styles.videoView}
                resizeMode={resizeMode}
                paused={paused}
                muted={muted}
                rate={rate}
                ignoreSilentSwitch="ignore"
                playInBackground={false}
                onLoadStart={() => {
                  setIsLoading(true);
                  setVideoError(null);
                }}
                onLoad={handleLoad}
                onBuffer={({ isBuffering: buffering }) =>
                  setIsBuffering(buffering)
                }
                onProgress={handleProgress}
                onEnd={() => {
                  setPaused(true);
                  handleSeek(0);
                }}
                onError={handleError}
              />
            ) : null}

            {needsSeparateAudio && item.mp3Url && !isRefreshingStream ? (
              <Video
                ref={audioRef}
                source={{ uri: item.mp3Url }}
                style={styles.hiddenAudioPlayer}
                paused={
                  paused ||
                  isLoading ||
                  isBuffering ||
                  isSeeking ||
                  Boolean(videoError)
                }
                muted={muted}
                rate={rate}
                ignoreSilentSwitch="ignore"
                playInBackground={false}
                onProgress={d => {
                  audioTimeRef.current = d.currentTime;
                }}
              />
            ) : null}

            {(isLoading || isBuffering || isRefreshingStream) && !videoError && (
              <View style={styles.statusOverlay} pointerEvents="none">
                <ActivityIndicator size="large" color={ColorList.accent} />
                <Text style={styles.statusText}>
                  {isRefreshingStream ? 'Refreshing MP4 stream...' : 'Loading video...'}
                </Text>
              </View>
            )}

            {videoError && (
              <View style={styles.errorOverlay}>
                <Text style={styles.errorTitle}>Video Playback Issue</Text>
                <Text style={styles.errorSubtitle}>{videoError}</Text>
                <Pressable
                  onPress={() => refreshStream(item)}
                  style={styles.retryBtn}
                >
                  <ArrowPathIcon
                    color={ColorList.accentText}
                    size={moderateScale(15)}
                  />
                  <Text style={styles.retryBtnText}>Retry Stream</Text>
                </Pressable>
              </View>
            )}
          </View>

          <View style={styles.controlsCard}>
            <Slider
              value={currentTime}
              minimumValue={0}
              maximumValue={duration > 0 ? duration : 1}
              minimumTrackTintColor={ColorList.accent}
              maximumTrackTintColor="rgba(255,255,255,0.22)"
              thumbTintColor={ColorList.white}
              onSlidingStart={() => setIsSeeking(true)}
              onSlidingComplete={val => {
                setIsSeeking(false);
                handleSeek(val);
              }}
            />

            <View style={styles.timeRow}>
              <Text style={styles.timeText}>{formatSeconds(currentTime)}</Text>
              <Text style={styles.timeText}>{formatSeconds(duration)}</Text>
            </View>

            <View style={styles.mainControlsRow}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setMuted(prev => !prev)}
                style={styles.secondaryBtn}
                accessibilityRole="button"
                accessibilityLabel={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? (
                  <SpeakerXMarkIcon
                    color={ColorList.accent}
                    size={moderateScale(20)}
                  />
                ) : (
                  <SpeakerWaveIcon
                    color={ColorList.white}
                    size={moderateScale(20)}
                  />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handleSeek(currentTime - 10)}
                style={styles.seekStepBtn}
              >
                <Text style={styles.seekStepText}>-10s</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setPaused(prev => !prev)}
                style={styles.playPauseBtn}
                accessibilityRole="button"
                accessibilityLabel={paused ? 'Play video' : 'Pause video'}
              >
                {paused ? (
                  <PlayIcon
                    color={ColorList.accentText}
                    size={moderateScale(24)}
                  />
                ) : (
                  <PauseIcon
                    color={ColorList.accentText}
                    size={moderateScale(24)}
                  />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handleSeek(currentTime + 10)}
                style={styles.seekStepBtn}
              >
                <Text style={styles.seekStepText}>+10s</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => videoRef.current?.presentFullscreenPlayer()}
                style={styles.secondaryBtn}
                accessibilityRole="button"
                accessibilityLabel="Fullscreen"
              >
                <ArrowsPointingOutIcon
                  color={ColorList.white}
                  size={moderateScale(20)}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.utilityRow}>
              <Pressable onPress={handleCycleSpeed} style={styles.utilityChip}>
                <Text style={styles.utilityChipText}>Speed: {rate}x</Text>
              </Pressable>
              <Pressable onPress={handleToggleResize} style={styles.utilityChip}>
                <Text style={styles.utilityChipText}>
                  Fit: {resizeMode === ResizeMode.CONTAIN ? 'Contain' : 'Crop'}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => refreshStream(item)}
                style={styles.utilityChip}
              >
                <Text style={styles.utilityChipText}>Reload URL</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.badgeRow}>
              <View style={styles.formatBadge}>
                <Text style={styles.formatBadgeText}>
                  {item.mp4QualityLabel || 'MP4 Video'}
                </Text>
              </View>
              <Text style={styles.channelText}>{item.author}</Text>
            </View>
            <Text style={styles.videoTitle}>{item.title}</Text>
            <Text numberOfLines={1} style={styles.urlText}>
              {item.sourceUrl}
            </Text>

            <Pressable
              onPress={handleSwitchToMp3}
              style={styles.switchAudioCta}
            >
              <MusicalNoteIcon
                color={ColorList.accent}
                size={moderateScale(18)}
              />
              <Text style={styles.switchAudioCtaText}>
                Play as MP3 in Background Audio Player
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorList.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(10),
    gap: moderateScale(10),
  },
  backBtn: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: 999,
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerMeta: {
    flex: 1,
  },
  headerEyebrow: {
    color: ColorList.accent,
    fontSize: moderateScale(9.5),
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  headerTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(14.5),
    fontWeight: '700',
    marginTop: moderateScale(1),
  },
  mp3SwitchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
  },
  mp3SwitchText: {
    color: ColorList.accentText,
    fontSize: moderateScale(12),
    fontWeight: '800',
  },
  scrollContent: {
    paddingBottom: moderateScale(36),
    gap: moderateScale(14),
  },
  videoStage: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: ColorList.black,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  videoView: {
    width: '100%',
    height: '100%',
  },
  hiddenAudioPlayer: {
    width: 0,
    height: 0,
    position: 'absolute',
    opacity: 0,
  },
  statusOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.48)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  statusText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  errorOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(9,9,11,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(24),
    gap: moderateScale(8),
  },
  errorTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(15),
    fontWeight: '800',
  },
  errorSubtitle: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    textAlign: 'center',
    lineHeight: moderateScale(17),
  },
  retryBtn: {
    marginTop: moderateScale(4),
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(9),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
  },
  retryBtnText: {
    color: ColorList.accentText,
    fontSize: moderateScale(12.5),
    fontWeight: '800',
  },
  controlsCard: {
    marginHorizontal: moderateScale(16),
    padding: moderateScale(14),
    borderRadius: moderateScale(18),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(2),
  },
  timeText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  mainControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: moderateScale(14),
  },
  secondaryBtn: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seekStepBtn: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  seekStepText: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  playPauseBtn: {
    width: moderateScale(54),
    height: moderateScale(54),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  utilityRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: moderateScale(8),
    marginTop: moderateScale(14),
    flexWrap: 'wrap',
  },
  utilityChip: {
    paddingHorizontal: moderateScale(11),
    paddingVertical: moderateScale(6),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceGlass,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  utilityChipText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  infoCard: {
    marginHorizontal: moderateScale(16),
    padding: moderateScale(16),
    borderRadius: moderateScale(18),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    gap: moderateScale(8),
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  formatBadge: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(3),
    borderRadius: 999,
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
  },
  formatBadgeText: {
    color: ColorList.accent,
    fontSize: moderateScale(10.5),
    fontWeight: '800',
  },
  channelText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    fontWeight: '600',
    flex: 1,
  },
  videoTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(16),
    fontWeight: '800',
    lineHeight: moderateScale(22),
  },
  urlText: {
    color: ColorList.textMuted,
    fontSize: moderateScale(11),
  },
  switchAudioCta: {
    marginTop: moderateScale(6),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(14),
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
  },
  switchAudioCtaText: {
    color: ColorList.accent,
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: moderateScale(12),
  },
  emptyText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(15),
    fontWeight: '600',
  },
});

export default YoutubeVideoPlayerScreen;
