import { moderateScale } from 'react-native-size-matters';
/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';
import Animated, { useAnimatedRef } from 'react-native-reanimated';
import Sortable, { type SortableGridRenderItem } from 'react-native-sortables';
import { styles } from '../styles/ArtistLangBS.styles';
import {
  Bars3Icon,
  PlayCircleIcon,
  SparklesIcon,
  TrashIcon,
} from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { usePlayerStore } from '../zustand/playerStore';
import TrackPlayer, {
  State,
  usePlaybackState,
} from 'react-native-track-player';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';
import { useHistoryStore } from '../zustand/historyStore';
import { useQueueStore } from '../zustand/queueStore';
import { useSearchStore } from '../zustand/searchStore';
import {
  loadRadioSuggestionsForSong,
  moveQueueTrack,
  removeQueueTrackAt,
} from '../utils/playerService.utils';
import {
  decodeHtmlEntities,
  getArtistsName,
  getSongArtworkUrl,
} from '../utils/Utility';
import { useToast } from 'react-native-toast-notifications';

type QueueGridEntry = {
  key: string;
  song: SongResponseType;
  queueIndex: number;
};

const queueStyles = StyleSheet.create({
  handleWrap: {
    paddingTop: moderateScale(10),
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(12),
    backgroundColor: ColorList.surface,
    borderTopLeftRadius: moderateScale(28),
    borderTopRightRadius: moderateScale(28),
    gap: moderateScale(10),
  },
  handleIndicator: {
    alignSelf: 'center',
    width: moderateScale(42),
    height: moderateScale(4),
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: moderateScale(12),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: moderateScale(12),
  },
  musicBadge: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(10),
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(10),
    backgroundColor: ColorList.surface,
  },
  chipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
    paddingHorizontal: moderateScale(11),
    paddingVertical: moderateScale(6),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  chipButtonActive: {
    backgroundColor: ColorList.accentSoft,
    borderColor: ColorList.accentBorder,
  },
  chipText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  chipTextActive: {
    color: ColorList.accent,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(4),
  },
  queueRow: {
    height: moderateScale(66),
    flexDirection: 'row',
    paddingHorizontal: moderateScale(12),
    gap: moderateScale(8),
    alignItems: 'center',
    borderRadius: moderateScale(14),
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  queueRowActive: {
    backgroundColor: ColorList.accentSoft,
    borderColor: ColorList.accentBorder,
  },
  rowMainPress: {
    flexDirection: 'row',
    gap: moderateScale(10),
    flex: 1,
    alignItems: 'center',
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  deleteBtn: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(10),
    backgroundColor: 'rgba(255, 92, 119, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 92, 119, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragHandle: {
    width: moderateScale(36),
    height: moderateScale(40),
    borderRadius: moderateScale(10),
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniBtn: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(10),
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const SongsQueueBottomSheet = ({
  songsList,
  songsQueueBSRef,
  topInset = 0,
  onIndexChange,
}: {
  songsList: SongResponseType[];
  songsQueueBSRef: React.RefObject<BottomSheet | null>;
  topInset?: number;
  onIndexChange?: (index: number) => void;
}) => {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const toast = useToast();
  const scrollableRef = useAnimatedRef<Animated.ScrollView>();
  const [sheetIndex, setSheetIndex] = useState(0);
  const [hasOpenedQueue, setHasOpenedQueue] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [handleHeight, setHandleHeight] = useState(moderateScale(82));
  const [actionsHeight, setActionsHeight] = useState(moderateScale(44));

  const activeTrack = usePlayerStore(s => s.activeTrack);
  const setActiveTrackAndId = usePlayerStore(s => s.setActiveTrackAndId);
  const autoplayRadio = usePlayerStore(s => s.autoplayRadio);
  const setAutoplayRadio = usePlayerStore(s => s.setAutoplayRadio);
  const setShouldAutoPlay = useSearchStore(s => s.setShouldAutoPlay);
  const { songHistory, appendSongHistory } = useHistoryStore();
  const songsQueue = useQueueStore(s => s.songsQueue);

  const playbackState = usePlaybackState();
  const isPlaying = playbackState.state === State.Playing;
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(
    null,
  );
  const [isLoadingRadio, setIsLoadingRadio] = useState(false);

  useEffect(() => {
    const updateCurrentIndex = async () => {
      const index = await TrackPlayer.getActiveTrackIndex();
      if (index !== undefined) setCurrentTrackIndex(index);
    };
    updateCurrentIndex();
  }, [activeTrack, songsQueue.length]);

  const queueEntries = useMemo<QueueGridEntry[]>(() => {
    const seenCounts: Record<string, number> = {};
    return (songsList ?? []).map((song, queueIndex) => {
      const baseId = String(song.id);
      const count = seenCounts[baseId] ?? 0;
      seenCounts[baseId] = count + 1;
      return {
        key: count === 0 ? baseId : `${baseId}__dup_${count}`,
        song,
        queueIndex,
      };
    });
  }, [songsList]);

  const isCurrentPlaying = useCallback(
    (songId: string, index: number) => {
      return (
        songsQueue.length > 0 &&
        !!activeTrack &&
        String(activeTrack.id) === songId &&
        index === currentTrackIndex
      );
    },
    [activeTrack, currentTrackIndex, songsQueue.length],
  );

  const handlePlaySelectedSong = useCallback(
    async (itemId: string) => {
      setShouldAutoPlay(true);
      const trackList = await TrackPlayer.getQueue();
      const trackIndex = trackList.findIndex(t => String(t.id) === itemId);
      if (trackIndex === -1) {
        return;
      }
      setActiveTrackAndId(trackList[trackIndex]);
      await TrackPlayer.skip(trackIndex);
      await TrackPlayer.setPlayWhenReady(true);
      await TrackPlayer.play();
      if (songsQueue[trackIndex]) {
        appendSongHistory(
          [songsQueue[trackIndex]],
          songHistory.total,
          songHistory.lastDoc,
        );
        addSongHistoryToFirebase(songsQueue[trackIndex]).catch(() => {});
      }
    },
    [
      appendSongHistory,
      setActiveTrackAndId,
      setShouldAutoPlay,
      songHistory.lastDoc,
      songHistory.total,
      songsQueue,
    ],
  );

  const handleFillSimilarSongs = async () => {
    if (!activeTrack?.id || isLoadingRadio) return;
    setIsLoadingRadio(true);
    try {
      const added = await loadRadioSuggestionsForSong(
        String(activeTrack.id),
        8,
      );
      toast.show(
        added.length > 0
          ? `Added ${added.length} similar songs to queue`
          : 'No new suggestions found right now',
        { type: added.length > 0 ? 'success' : 'normal' },
      );
    } finally {
      setIsLoadingRadio(false);
    }
  };

  const activeQueueIndex = songsQueue.findIndex(
    song => song.id === String(activeTrack?.id ?? ''),
  );
  const nextSong =
    activeQueueIndex >= 0
      ? songsQueue[activeQueueIndex + 1] ?? songsQueue[0]
      : songsQueue[0];

  const renderHandle = useCallback(
    () => (
      <View
        style={queueStyles.handleWrap}
        onLayout={e => {
          const nextH = e.nativeEvent.layout.height;
          if (nextH > 0) setHandleHeight(nextH);
        }}
      >
        <View style={queueStyles.handleIndicator} />
        <Pressable
          onPress={() => {
            setHasOpenedQueue(true);
            songsQueueBSRef.current?.snapToIndex(1);
          }}
          style={queueStyles.headerTopRow}
        >
          <View style={queueStyles.headerLeft}>
            <View style={queueStyles.musicBadge}>
              <Text
                style={{
                  color: ColorList.accent,
                  fontSize: moderateScale(18),
                  fontWeight: '700',
                }}
              >
                ♫
              </Text>
            </View>

            <View style={{ flex: 1, gap: moderateScale(2) }}>
              <Text
                style={{
                  color: ColorList.accent,
                  fontSize: moderateScale(10),
                  fontWeight: '800',
                  letterSpacing: moderateScale(1.1),
                }}
              >
                UP NEXT · {songsQueue.length} IN QUEUE
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  color: ColorList.textPrimary,
                  fontSize: moderateScale(15),
                  fontWeight: '700',
                }}
              >
                {nextSong?.name
                  ? `${decodeHtmlEntities(nextSong.name)} • ${decodeHtmlEntities(
                      nextSong?.album?.name ?? '',
                    )}`
                  : 'Open queue'}
              </Text>
            </View>
          </View>
        </Pressable>
      </View>
    ),
    [nextSong, songsQueue.length, songsQueueBSRef],
  );

  const renderSortableItem = useCallback<SortableGridRenderItem<QueueGridEntry>>(
    ({ item: entry }) => {
      const { song, queueIndex } = entry;
      const isCurrent = isCurrentPlaying(song.id, queueIndex);
      const totalCount = queueEntries.length;

      return (
        <View
          style={[
            queueStyles.queueRow,
            isCurrent && queueStyles.queueRowActive,
          ]}
        >
          <Pressable
            onPress={() => {
              if (isCurrent) {
                if (isPlaying) {
                  TrackPlayer.pause();
                } else {
                  TrackPlayer.play();
                }
              } else {
                handlePlaySelectedSong(song.id);
              }
            }}
            style={queueStyles.rowMainPress}
          >
            <FastImage
              source={{ uri: getSongArtworkUrl(song.image) }}
              style={styles.songImage}
              resizeMode="cover"
            />
            <View style={styles.songTextContainer}>
              <Text
                numberOfLines={1}
                style={[
                  styles.songName,
                  isCurrent && { color: ColorList.accent },
                ]}
              >
                {decodeHtmlEntities(song?.name ?? '')}
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  color: ColorList.textSecondary,
                  fontSize: moderateScale(11.5),
                  width: '95%',
                }}
              >
                {getArtistsName(song.artists)}
              </Text>
            </View>
          </Pressable>

          <View style={queueStyles.rowActions}>
            {isCurrent ? (
              <Pressable
                onPress={() => {
                  if (isPlaying) {
                    TrackPlayer.pause();
                  } else {
                    TrackPlayer.play();
                  }
                }}
                style={queueStyles.miniBtn}
              >
                {isPlaying ? (
                  <FastImage
                    source={require('../assets/gifs/sound_wave.gif')}
                    style={{
                      width: moderateScale(20),
                      height: moderateScale(20),
                    } as any}
                  />
                ) : (
                  <PlayCircleIcon
                    size={moderateScale(20)}
                    color={ColorList.accent}
                  />
                )}
              </Pressable>
            ) : (
              totalCount > 1 && (
                <Pressable
                  onPress={() => removeQueueTrackAt(queueIndex)}
                  style={queueStyles.deleteBtn}
                >
                  <TrashIcon size={moderateScale(17)} color={ColorList.danger} />
                </Pressable>
              )
            )}

            {totalCount > 1 && (
              <Sortable.Handle>
                <View style={queueStyles.dragHandle}>
                  <Bars3Icon
                    size={moderateScale(19)}
                    color={ColorList.textSecondary}
                  />
                </View>
              </Sortable.Handle>
            )}
          </View>
        </View>
      );
    },
    [
      handlePlaySelectedSong,
      isCurrentPlaying,
      isPlaying,
      queueEntries.length,
    ],
  );

  const activeSnapRatio = sheetIndex >= 2 ? 0.9 : sheetIndex === 1 ? 0.52 : 0.11;
  const scrollViewportHeight = Math.max(
    moderateScale(160),
    (windowHeight - topInset) * activeSnapRatio -
      handleHeight -
      actionsHeight -
      moderateScale(4),
  );

  return (
    <BottomSheet
      ref={songsQueueBSRef}
      snapPoints={['11%', '52%', '90%']}
      topInset={topInset}
      enableDynamicSizing={false}
      enablePanDownToClose={false}
      enableContentPanningGesture={false}
      enableHandlePanningGesture={true}
      handleComponent={renderHandle}
      containerStyle={{ zIndex: 100, elevation: 100 }}
      style={{ zIndex: 100, elevation: 100 }}
      onAnimate={(_fromIndex, toIndex) => {
        if (toIndex >= 0) {
          setSheetIndex(toIndex);
          if (toIndex >= 1) {
            setHasOpenedQueue(true);
          }
        }
      }}
      onChange={index => {
        if (index === -1) {
          songsQueueBSRef.current?.snapToIndex(0);
          setSheetIndex(0);
          onIndexChange?.(0);
          return;
        }
        setSheetIndex(index);
        if (index >= 1) {
          setHasOpenedQueue(true);
        }
        onIndexChange?.(index);
      }}
      backgroundStyle={{
        backgroundColor: ColorList.surface,
        borderTopLeftRadius: moderateScale(28),
        borderTopRightRadius: moderateScale(28),
        borderWidth: 1,
        borderColor: ColorList.borderSubtle,
      }}
    >
      <View style={{ flex: 1 }}>
        <View
          style={queueStyles.actionsRow}
          onLayout={e => {
            const nextH = e.nativeEvent.layout.height;
            if (nextH > 0) setActionsHeight(nextH);
          }}
        >
          <Pressable
            onPress={() => {
              const next = !autoplayRadio;
              setAutoplayRadio(next);
              toast.show(
                next ? 'Vibe Radio Autoplay ON' : 'Vibe Radio Autoplay OFF',
                { type: 'normal' },
              );
            }}
            style={[
              queueStyles.chipButton,
              autoplayRadio && queueStyles.chipButtonActive,
            ]}
          >
            <SparklesIcon
              size={moderateScale(13)}
              color={autoplayRadio ? ColorList.accent : ColorList.textSecondary}
            />
            <Text
              style={[
                queueStyles.chipText,
                autoplayRadio && queueStyles.chipTextActive,
              ]}
            >
              Autoplay {autoplayRadio ? 'On' : 'Off'}
            </Text>
          </Pressable>

          <Pressable
            disabled={isLoadingRadio || !activeTrack?.id}
            onPress={handleFillSimilarSongs}
            style={queueStyles.chipButton}
          >
            {isLoadingRadio ? (
              <ActivityIndicator size="small" color={ColorList.accent} />
            ) : (
              <SparklesIcon size={moderateScale(13)} color={ColorList.accent} />
            )}
            <Text style={queueStyles.chipText}>Add Similar</Text>
          </Pressable>
        </View>

        <Animated.ScrollView
          ref={scrollableRef}
          style={
            sheetIndex >= 1
              ? {
                  height: scrollViewportHeight,
                  maxHeight: scrollViewportHeight,
                }
              : queueStyles.scrollView
          }
          scrollEnabled={!isDragging}
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            queueStyles.scrollContent,
            { paddingBottom: insets.bottom + moderateScale(32) },
          ]}
        >
          {hasOpenedQueue ? (
            <Sortable.Grid
              columns={1}
              data={queueEntries}
              keyExtractor={entry => entry.key}
              renderItem={renderSortableItem}
              customHandle
              scrollableRef={scrollableRef}
              rowGap={moderateScale(8)}
              overDrag="vertical"
              dragActivationDelay={0}
              activeItemScale={1.04}
              activeItemOpacity={1}
              activeItemShadowOpacity={0.35}
              inactiveItemOpacity={0.85}
              inactiveItemScale={0.99}
              onDragStart={() => {
                setIsDragging(true);
              }}
              onActiveItemDropped={() => {
                setIsDragging(false);
              }}
              onDragEnd={async ({ fromIndex, toIndex }) => {
                setIsDragging(false);
                if (fromIndex !== toIndex) {
                  await moveQueueTrack(fromIndex, toIndex);
                  const updatedIndex = await TrackPlayer.getActiveTrackIndex();
                  if (updatedIndex !== undefined) {
                    setCurrentTrackIndex(updatedIndex);
                  }
                }
              }}
            />
          ) : null}
        </Animated.ScrollView>
      </View>
    </BottomSheet>
  );
};

export default SongsQueueBottomSheet;
