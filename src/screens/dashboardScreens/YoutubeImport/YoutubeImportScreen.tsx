import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Clipboard,
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import {
  CheckCircleIcon,
  ClipboardDocumentIcon,
  Cog6ToothIcon,
  FilmIcon,
  LinkIcon,
  MusicalNoteIcon,
  QueueListIcon,
  TrashIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import { PlayIcon } from 'react-native-heroicons/solid';
import { useToast } from 'react-native-toast-notifications';
import LayoutScreen from '../../../common/LayoutScreen';
import { ScreenNames } from '../../../common/ScreenNames';
import { ColorList } from '../../../constants/colors';
import { useTabBarScroll } from '../../../hooks/useTabBarScroll';
import {
  extractYouTubeVideoId,
  isStreamUrlExpired,
  mapYoutubeItemToSongResponse,
  resolveYouTubeMedia,
} from '../../../services/youtubeService';
import {
  YoutubeMediaFormat,
  YoutubeResolvedItem,
} from '../../../type/YoutubeImportType';
import { formatSeconds } from '../../../utils/Utility';
import {
  addSongToQueueEnd,
  playSingleSong,
} from '../../../utils/playerService.utils';
import { useYoutubeImportStore } from '../../../zustand/youtubeImportStore';

const YoutubeImportScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const toast = useToast();
  const onScroll = useTabBarScroll();

  const {
    imports,
    preferredFormat,
    customResolverUrl,
    setPreferredFormat,
    setCustomResolverUrl,
    addOrUpdateImport,
    removeImport,
    clearImports,
  } = useYoutubeImportStore();

  const [urlInput, setUrlInput] = useState('');
  const [isResolving, setIsResolving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activePreview, setActivePreview] =
    useState<YoutubeResolvedItem | null>(null);
  const [playingItemId, setPlayingItemId] = useState<string | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [resolverDraft, setResolverDraft] = useState(customResolverUrl);

  const detectedVideoId = useMemo(
    () => extractYouTubeVideoId(urlInput),
    [urlInput],
  );

  const ensureValidItem = async (
    item: YoutubeResolvedItem,
    format: YoutubeMediaFormat,
  ): Promise<YoutubeResolvedItem> => {
    const targetUrl = format === 'mp3' ? item.mp3Url : item.mp4Url;
    if (targetUrl && !isStreamUrlExpired(targetUrl)) {
      return item;
    }
    const refreshed = await resolveYouTubeMedia(item.id, {
      customResolverUrl,
      preferredFormat: format,
    });
    addOrUpdateImport(refreshed);
    if (activePreview?.id === refreshed.id) {
      setActivePreview(refreshed);
    }
    return refreshed;
  };

  const playImportedItem = async (
    item: YoutubeResolvedItem,
    format: YoutubeMediaFormat,
  ) => {
    setPlayingItemId(item.id);
    try {
      const freshItem = await ensureValidItem(item, format);
      if (format === 'mp4') {
        navigation.navigate(ScreenNames.YoutubeVideoPlayerScreen, {
          item: freshItem,
        });
      } else {
        const song = mapYoutubeItemToSongResponse(freshItem);
        await playSingleSong(song, false);
        toast.show(`Playing MP3: ${freshItem.title}`, { type: 'success' });
      }
    } catch (err: any) {
      const msg = err?.message || 'Failed to start playback';
      setErrorMessage(msg);
      toast.show(msg, { type: 'danger' });
    } finally {
      setPlayingItemId(null);
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await Clipboard.getString();
      if (!text?.trim()) {
        toast.show('Clipboard is empty', { type: 'normal' });
        return;
      }
      setUrlInput(text.trim());
      setErrorMessage(null);
      if (extractYouTubeVideoId(text.trim())) {
        toast.show('YouTube link pasted', { type: 'success' });
      }
    } catch {
      toast.show('Unable to read clipboard', { type: 'danger' });
    }
  };

  const handleImport = async (autoPlay: boolean, formatOverride?: YoutubeMediaFormat) => {
    Keyboard.dismiss();
    setErrorMessage(null);

    const trimmed = urlInput.trim();
    if (!trimmed) {
      setErrorMessage('Paste a YouTube video link first.');
      return;
    }

    const formatToUse = formatOverride ?? preferredFormat;
    setIsResolving(true);
    try {
      const resolved = await resolveYouTubeMedia(trimmed, {
        customResolverUrl,
        preferredFormat: formatToUse,
      });
      addOrUpdateImport(resolved);
      setActivePreview(resolved);

      if (autoPlay) {
        await playImportedItem(resolved, formatToUse);
      } else {
        toast.show('YouTube track imported', { type: 'success' });
      }
    } catch (err: any) {
      const msg =
        err?.message ||
        'Could not process this YouTube link. Please verify the URL.';
      setErrorMessage(msg);
      toast.show(msg, { type: 'danger' });
    } finally {
      setIsResolving(false);
    }
  };

  const handleAddToQueue = async (item: YoutubeResolvedItem) => {
    try {
      const freshItem = await ensureValidItem(item, 'mp3');
      const song = mapYoutubeItemToSongResponse(freshItem);
      await addSongToQueueEnd(song);
      toast.show('Added MP3 audio to queue', { type: 'success' });
    } catch (err: any) {
      toast.show(err?.message || 'Could not add to queue', { type: 'danger' });
    }
  };

  const handleSaveResolverSettings = () => {
    setCustomResolverUrl(resolverDraft);
    setShowSettingsModal(false);
    toast.show(
      resolverDraft.trim()
        ? 'Custom extractor URL saved'
        : 'Using built-in YouTube resolver',
      { type: 'success' },
    );
  };

  const renderFormatSwitch = () => (
    <View style={styles.formatSwitchContainer}>
      <Pressable
        onPress={() => setPreferredFormat('mp3')}
        accessibilityRole="button"
        accessibilityState={{ selected: preferredFormat === 'mp3' }}
        style={[
          styles.formatOption,
          preferredFormat === 'mp3' && styles.formatOptionActive,
        ]}
      >
        <MusicalNoteIcon
          size={moderateScale(16)}
          color={
            preferredFormat === 'mp3'
              ? ColorList.accentText
              : ColorList.textSecondary
          }
        />
        <Text
          style={[
            styles.formatOptionText,
            preferredFormat === 'mp3' && styles.formatOptionTextActive,
          ]}
        >
          MP3 Audio
        </Text>
      </Pressable>

      <Pressable
        onPress={() => setPreferredFormat('mp4')}
        accessibilityRole="button"
        accessibilityState={{ selected: preferredFormat === 'mp4' }}
        style={[
          styles.formatOption,
          preferredFormat === 'mp4' && styles.formatOptionActive,
        ]}
      >
        <FilmIcon
          size={moderateScale(16)}
          color={
            preferredFormat === 'mp4'
              ? ColorList.accentText
              : ColorList.textSecondary
          }
        />
        <Text
          style={[
            styles.formatOptionText,
            preferredFormat === 'mp4' && styles.formatOptionTextActive,
          ]}
        >
          MP4 Video
        </Text>
      </Pressable>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      <View style={styles.titleRow}>
        <View style={styles.titleCopy}>
          <Text style={styles.screenTitle}>YouTube Import</Text>
          <Text style={styles.screenSubtitle}>
            Paste a link to stream MP3 audio or watch in the MP4 video player
          </Text>
        </View>
        <Pressable
          onPress={() => {
            setResolverDraft(customResolverUrl);
            setShowSettingsModal(true);
          }}
          accessibilityRole="button"
          accessibilityLabel="Extractor settings"
          style={styles.settingsBtn}
        >
          <Cog6ToothIcon
            color={customResolverUrl ? ColorList.accent : ColorList.textSecondary}
            size={moderateScale(20)}
          />
        </Pressable>
      </View>

      {renderFormatSwitch()}

      <View style={styles.inputCard}>
        <View style={styles.inputRow}>
          <LinkIcon
            size={moderateScale(18)}
            color={detectedVideoId ? ColorList.accent : ColorList.textMuted}
          />
          <TextInput
            value={urlInput}
            onChangeText={text => {
              setUrlInput(text);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder="https://youtube.com/watch?v=... or youtu.be/..."
            placeholderTextColor={ColorList.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="go"
            onSubmitEditing={() => handleImport(true)}
            style={styles.textInput}
          />
          {!!urlInput && (
            <Pressable
              onPress={() => {
                setUrlInput('');
                setErrorMessage(null);
              }}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear link"
            >
              <XMarkIcon
                size={moderateScale(18)}
                color={ColorList.textSecondary}
              />
            </Pressable>
          )}
        </View>

        {detectedVideoId && (
          <View style={styles.detectedRow}>
            <CheckCircleIcon
              size={moderateScale(14)}
              color={ColorList.accent}
            />
            <Text style={styles.detectedText}>
              YouTube video detected · ID {detectedVideoId}
            </Text>
          </View>
        )}

        {!!errorMessage && (
          <Text style={styles.errorText}>{errorMessage}</Text>
        )}

        <View style={styles.inputActionsRow}>
          <Pressable
            onPress={handlePasteFromClipboard}
            style={styles.pasteBtn}
            accessibilityRole="button"
          >
            <ClipboardDocumentIcon
              size={moderateScale(16)}
              color={ColorList.textPrimary}
            />
            <Text style={styles.pasteBtnText}>Paste Link</Text>
          </Pressable>

          <Pressable
            onPress={() => handleImport(true)}
            disabled={isResolving}
            style={[
              styles.importPrimaryBtn,
              isResolving && styles.importPrimaryBtnDisabled,
            ]}
            accessibilityRole="button"
          >
            {isResolving ? (
              <ActivityIndicator size="small" color={ColorList.accentText} />
            ) : (
              <PlayIcon
                size={moderateScale(16)}
                color={ColorList.accentText}
              />
            )}
            <Text style={styles.importPrimaryBtnText}>
              {isResolving
                ? 'Importing...'
                : preferredFormat === 'mp3'
                  ? 'Import & Play MP3'
                  : 'Import & Play MP4'}
            </Text>
          </Pressable>
        </View>
      </View>

      {activePreview && (
        <View style={styles.previewCard}>
          <View style={styles.previewTop}>
            <FastImage
              source={{ uri: activePreview.thumbnail }}
              style={styles.previewThumb}
              resizeMode="cover"
            />
            <View style={styles.previewMeta}>
              <Text style={styles.previewEyebrow}>READY TO PLAY</Text>
              <Text numberOfLines={2} style={styles.previewTitle}>
                {activePreview.title}
              </Text>
              <Text numberOfLines={1} style={styles.previewAuthor}>
                {activePreview.author}
                {activePreview.duration > 0
                  ? ` · ${formatSeconds(activePreview.duration)}`
                  : ''}
              </Text>
            </View>
          </View>

          <View style={styles.previewActionsRow}>
            <Pressable
              onPress={() => playImportedItem(activePreview, 'mp3')}
              style={styles.playMp3Btn}
            >
              <MusicalNoteIcon
                size={moderateScale(16)}
                color={ColorList.accentText}
              />
              <Text style={styles.playMp3BtnText}>Play MP3</Text>
            </Pressable>

            <Pressable
              onPress={() => playImportedItem(activePreview, 'mp4')}
              style={styles.playMp4Btn}
            >
              <FilmIcon size={moderateScale(16)} color={ColorList.white} />
              <Text style={styles.playMp4BtnText}>Play MP4 Video</Text>
            </Pressable>

            <Pressable
              onPress={() => handleAddToQueue(activePreview)}
              style={styles.queueBtn}
              accessibilityLabel="Add MP3 to queue"
            >
              <QueueListIcon
                size={moderateScale(18)}
                color={ColorList.accent}
              />
            </Pressable>
          </View>
        </View>
      )}

      {imports.length > 0 && (
        <View style={styles.listHeader}>
          <Text style={styles.listHeaderTitle}>
            Recent Imports ({imports.length})
          </Text>
          <Pressable
            onPress={() => {
              clearImports();
              setActivePreview(null);
              toast.show('Cleared import history', { type: 'normal' });
            }}
          >
            <Text style={styles.clearAllText}>Clear All</Text>
          </Pressable>
        </View>
      )}
    </View>
  );

  const renderImportItem = ({ item }: { item: YoutubeResolvedItem }) => {
    const isBusy = playingItemId === item.id;
    return (
      <View style={styles.historyCard}>
        <Pressable
          onPress={() => playImportedItem(item, preferredFormat)}
          style={styles.historyMainPress}
        >
          <FastImage
            source={{ uri: item.thumbnail }}
            style={styles.historyThumb}
            resizeMode="cover"
          />
          <View style={styles.historyMeta}>
            <Text numberOfLines={1} style={styles.historyTitle}>
              {item.title}
            </Text>
            <Text numberOfLines={1} style={styles.historySubtitle}>
              {item.author}
              {item.duration > 0 ? ` · ${formatSeconds(item.duration)}` : ''}
            </Text>
            <View style={styles.historyActionPills}>
              <Pressable
                onPress={() => playImportedItem(item, 'mp3')}
                style={styles.miniMp3Pill}
              >
                {isBusy ? (
                  <ActivityIndicator size="small" color={ColorList.accentText} />
                ) : (
                  <MusicalNoteIcon
                    size={moderateScale(12)}
                    color={ColorList.accentText}
                  />
                )}
                <Text style={styles.miniMp3Text}>MP3</Text>
              </Pressable>

              <Pressable
                onPress={() => playImportedItem(item, 'mp4')}
                style={styles.miniMp4Pill}
              >
                <FilmIcon size={moderateScale(12)} color={ColorList.textPrimary} />
                <Text style={styles.miniMp4Text}>MP4</Text>
              </Pressable>

              <Pressable
                onPress={() => handleAddToQueue(item)}
                style={styles.miniIconPill}
                accessibilityLabel="Add to queue"
              >
                <QueueListIcon
                  size={moderateScale(13)}
                  color={ColorList.textSecondary}
                />
              </Pressable>
            </View>
          </View>
        </Pressable>

        <TouchableOpacity
          onPress={() => {
            removeImport(item.id);
            if (activePreview?.id === item.id) {
              setActivePreview(null);
            }
          }}
          hitSlop={8}
          style={styles.deleteBtn}
          accessibilityLabel="Remove import"
        >
          <TrashIcon size={moderateScale(16)} color={ColorList.textMuted} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIconWrap}>
        <MusicalNoteIcon size={moderateScale(30)} color={ColorList.accent} />
      </View>
      <Text style={styles.emptyTitle}>No imported YouTube links yet</Text>
      <Text style={styles.emptySubtitle}>
        Paste any YouTube URL above to listen in MP3 format with background
        controls, or switch to MP4 for video playback.
      </Text>
    </View>
  );

  return (
    <LayoutScreen>
      <View style={styles.container}>
        <LinearGradient
          colors={ColorList.heroGradient}
          locations={[0, 0.45, 1]}
          style={[
            styles.heroGlow,
            { top: -insets.top },
          ]}
          pointerEvents="none"
        />

        <FlatList
          data={imports}
          keyExtractor={item => item.id}
          renderItem={renderImportItem}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmpty}
          onScroll={onScroll}
          scrollEventThrottle={16}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        <Modal
          visible={showSettingsModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowSettingsModal(false)}
        >
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setShowSettingsModal(false)}
          >
            <Pressable style={styles.modalCard} onPress={() => {}}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Custom Extractor API</Text>
                <TouchableOpacity onPress={() => setShowSettingsModal(false)}>
                  <XMarkIcon
                    size={moderateScale(20)}
                    color={ColorList.textPrimary}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.modalDesc}>
                Optional: Enter a self-hosted Cobalt or yt-dlp API URL if you
                want server-side MP3 transcoding. Leave blank to use the built-in
                YouTube stream extractor.
              </Text>
              <TextInput
                value={resolverDraft}
                onChangeText={setResolverDraft}
                placeholder="https://your-extractor-api.example.com"
                placeholderTextColor={ColorList.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.modalInput}
              />
              <View style={styles.modalActions}>
                <Pressable
                  onPress={() => {
                    setResolverDraft('');
                    setCustomResolverUrl('');
                    setShowSettingsModal(false);
                    toast.show('Reset to built-in extractor', {
                      type: 'normal',
                    });
                  }}
                  style={styles.modalSecondaryBtn}
                >
                  <Text style={styles.modalSecondaryText}>Reset</Text>
                </Pressable>
                <Pressable
                  onPress={handleSaveResolverSettings}
                  style={styles.modalPrimaryBtn}
                >
                  <Text style={styles.modalPrimaryText}>Save</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorList.bg,
  },
  heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '110%',
  },
  listContent: {
    paddingBottom: moderateScale(145),
  },
  headerBlock: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(12),
    gap: moderateScale(14),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: moderateScale(12),
  },
  titleCopy: {
    flex: 1,
    gap: moderateScale(4),
  },
  screenTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(24),
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  screenSubtitle: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12.5),
    lineHeight: moderateScale(18),
  },
  settingsBtn: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: 999,
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formatSwitchContainer: {
    flexDirection: 'row',
    padding: moderateScale(4),
    borderRadius: moderateScale(14),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    gap: moderateScale(6),
  },
  formatOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
  },
  formatOptionActive: {
    backgroundColor: ColorList.accent,
  },
  formatOptionText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12.5),
    fontWeight: '700',
  },
  formatOptionTextActive: {
    color: ColorList.accentText,
    fontWeight: '800',
  },
  inputCard: {
    padding: moderateScale(14),
    borderRadius: moderateScale(18),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    gap: moderateScale(10),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
    paddingHorizontal: moderateScale(12),
    height: moderateScale(46),
    borderRadius: moderateScale(12),
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  textInput: {
    flex: 1,
    color: ColorList.textPrimary,
    fontSize: moderateScale(13),
    fontWeight: '500',
    paddingVertical: 0,
  },
  detectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  detectedText: {
    color: ColorList.accent,
    fontSize: moderateScale(11.5),
    fontWeight: '600',
  },
  errorText: {
    color: ColorList.danger,
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  inputActionsRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  pasteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  pasteBtnText: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(12.5),
    fontWeight: '700',
  },
  importPrimaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(7),
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: ColorList.accent,
  },
  importPrimaryBtnDisabled: {
    opacity: 0.75,
  },
  importPrimaryBtnText: {
    color: ColorList.accentText,
    fontSize: moderateScale(13),
    fontWeight: '800',
  },
  previewCard: {
    padding: moderateScale(14),
    borderRadius: moderateScale(18),
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
    gap: moderateScale(12),
  },
  previewTop: {
    flexDirection: 'row',
    gap: moderateScale(12),
    alignItems: 'center',
  },
  previewThumb: {
    width: moderateScale(78),
    height: moderateScale(58),
    borderRadius: moderateScale(10),
    backgroundColor: ColorList.surface,
  },
  previewMeta: {
    flex: 1,
    gap: moderateScale(3),
  },
  previewEyebrow: {
    color: ColorList.accent,
    fontSize: moderateScale(9.5),
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  previewTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(13.5),
    fontWeight: '700',
  },
  previewAuthor: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(11.5),
  },
  previewActionsRow: {
    flexDirection: 'row',
    gap: moderateScale(8),
  },
  playMp3Btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(11),
    backgroundColor: ColorList.accent,
  },
  playMp3BtnText: {
    color: ColorList.accentText,
    fontSize: moderateScale(12.5),
    fontWeight: '800',
  },
  playMp4Btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(11),
    backgroundColor: ColorList.surfaceGlass,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  playMp4BtnText: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(12.5),
    fontWeight: '700',
  },
  queueBtn: {
    width: moderateScale(42),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(11),
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: moderateScale(4),
    marginBottom: moderateScale(8),
  },
  listHeaderTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(16),
    fontWeight: '800',
  },
  clearAllText: {
    color: ColorList.accent,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  historyCard: {
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(10),
    padding: moderateScale(10),
    borderRadius: moderateScale(16),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  historyMainPress: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  historyThumb: {
    width: moderateScale(68),
    height: moderateScale(54),
    borderRadius: moderateScale(10),
    backgroundColor: ColorList.surfaceElevated,
  },
  historyMeta: {
    flex: 1,
    gap: moderateScale(4),
  },
  historyTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  historySubtitle: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(11),
  },
  historyActionPills: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    marginTop: moderateScale(2),
  },
  miniMp3Pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(4),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
  },
  miniMp3Text: {
    color: ColorList.accentText,
    fontSize: moderateScale(10.5),
    fontWeight: '800',
  },
  miniMp4Pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(4),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  miniMp4Text: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(10.5),
    fontWeight: '700',
  },
  miniIconPill: {
    paddingHorizontal: moderateScale(7),
    paddingVertical: moderateScale(4),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceGlass,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  deleteBtn: {
    padding: moderateScale(6),
  },
  emptyCard: {
    marginHorizontal: moderateScale(16),
    marginTop: moderateScale(18),
    paddingVertical: moderateScale(34),
    paddingHorizontal: moderateScale(22),
    borderRadius: moderateScale(20),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    alignItems: 'center',
  },
  emptyIconWrap: {
    width: moderateScale(62),
    height: moderateScale(62),
    borderRadius: moderateScale(18),
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(14),
  },
  emptyTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(15.5),
    fontWeight: '700',
    marginBottom: moderateScale(6),
    textAlign: 'center',
  },
  emptySubtitle: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12.5),
    textAlign: 'center',
    lineHeight: moderateScale(18),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: ColorList.modalOverlayBG,
    justifyContent: 'center',
    paddingHorizontal: moderateScale(20),
  },
  modalCard: {
    backgroundColor: ColorList.modalBg,
    borderRadius: moderateScale(20),
    padding: moderateScale(18),
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    gap: moderateScale(12),
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(16),
    fontWeight: '800',
  },
  modalDesc: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    lineHeight: moderateScale(18),
  },
  modalInput: {
    height: moderateScale(44),
    borderRadius: moderateScale(12),
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    paddingHorizontal: moderateScale(12),
    color: ColorList.textPrimary,
    fontSize: moderateScale(12.5),
  },
  modalActions: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  modalSecondaryBtn: {
    flex: 1,
    paddingVertical: moderateScale(11),
    borderRadius: moderateScale(12),
    backgroundColor: ColorList.surfaceElevated,
    alignItems: 'center',
  },
  modalSecondaryText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  modalPrimaryBtn: {
    flex: 1,
    paddingVertical: moderateScale(11),
    borderRadius: moderateScale(12),
    backgroundColor: ColorList.accent,
    alignItems: 'center',
  },
  modalPrimaryText: {
    color: ColorList.accentText,
    fontSize: moderateScale(13),
    fontWeight: '800',
  },
});

export default YoutubeImportScreen;
