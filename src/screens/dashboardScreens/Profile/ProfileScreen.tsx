/* eslint-disable react-native/no-inline-styles */
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  Platform,
  Modal,
  TextInput,
  Switch,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import LayoutScreen from '../../../common/LayoutScreen';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { CommonActions } from '@react-navigation/native';
import { ScreenNames } from '../../../common/ScreenNames';

import { useUserStore } from '../../../zustand/userData';
import { AudioQuality, usePlayerStore } from '../../../zustand/playerStore';
import { useHistoryStore } from '../../../zustand/historyStore';
import { usePlaylistStore } from '../../../zustand/playlistStore';
import { useLibraryStore } from '../../../zustand/libraryStore';
import { useSearchStore } from '../../../zustand/searchStore';

import FastImage from '@d11/react-native-fast-image';
import {
  PencilSquareIcon,
  Cog6ToothIcon,
  ArrowRightStartOnRectangleIcon,
  ArrowLeftIcon,
  MusicalNoteIcon,
  ClockIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';

import { styles } from '../../../styles/ProfileScreen.style';
import { ErrorModal } from '../../../common/CustomModal';
import { ColorList } from '../../../constants/colors';
import { moderateScale } from 'react-native-size-matters';
import TrackPlayer from 'react-native-track-player';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  decodeHtmlEntities,
  getArtistsName,
  getSongArtworkUrl,
} from '../../../utils/Utility';
import { useToast } from 'react-native-toast-notifications';

const BAR_COLORS = [
  '#E8B86D',
  '#60A5FA',
  '#34D399',
  '#F472B6',
  '#A78BFA',
  '#FB923C',
];
const COLLAPSE_THRESHOLD = moderateScale(80);
const QUALITY_OPTIONS: { key: AudioQuality; label: string; desc: string }[] = [
  { key: '320kbps', label: '320 kbps', desc: 'Audiophile · Highest clarity' },
  { key: '160kbps', label: '160 kbps', desc: 'Balanced · Great sound & data' },
  { key: '96kbps', label: '96 kbps', desc: 'Data Saver · Fast streaming' },
];

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.74)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#16151B',
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    padding: moderateScale(20),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    gap: moderateScale(14),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
  sectionLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: moderateScale(11),
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(10),
    color: ColorList.white,
    fontSize: moderateScale(14),
  },
  saveBtn: {
    backgroundColor: '#F5C98B',
    borderRadius: moderateScale(14),
    paddingVertical: moderateScale(12),
    alignItems: 'center',
    marginTop: moderateScale(4),
  },
  saveBtnText: {
    color: '#17120E',
    fontSize: moderateScale(14),
    fontWeight: '800',
  },
  qualityCard: {
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qualityCardActive: {
    backgroundColor: 'rgba(245, 201, 139, 0.14)',
    borderColor: 'rgba(245, 201, 139, 0.5)',
  },
  qualityTitle: {
    color: ColorList.white,
    fontSize: moderateScale(13.5),
    fontWeight: '700',
  },
  qualityDesc: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: moderateScale(11),
    marginTop: moderateScale(2),
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
  },
  dangerBtn: {
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
    alignItems: 'center',
  },
  dangerText: {
    color: '#FF7B7B',
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
});

const ProfileScreenFixed = ({ navigation }: { navigation: any }) => {
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const auth = getAuth();
  const user = useUserStore(state => state.user);
  const updateUserProfile = useUserStore(state => state.updateUserProfile);
  const clearUser = useUserStore(state => state.clearUser);
  const clearAllData = usePlayerStore(state => state.clearAllData);
  const audioQuality = usePlayerStore(state => state.audioQuality);
  const setAudioQuality = usePlayerStore(state => state.setAudioQuality);
  const autoplayRadio = usePlayerStore(state => state.autoplayRadio);
  const setAutoplayRadio = usePlayerStore(state => state.setAutoplayRadio);
  const clearPlaylistData = usePlaylistStore(state => state.clearPlaylistData);
  const clearSongHistory = useHistoryStore(state => state.clearSongHistory);
  const clearLibrary = useLibraryStore(state => state.clearLibrary);
  const setSearchedHistory = useSearchStore(state => state.setSearchedHistory);

  const { list: history, total: totalSongHistory } = useHistoryStore(
    state => state.songHistory,
  );
  const playlists = usePlaylistStore(state => state.playlists);
  const likedSongsCount = useLibraryStore(state => state.likedSongs.length);
  const followedArtistsCount = useLibraryStore(
    state => state.followedArtists.length,
  );

  const totalPlayed = Math.max(totalSongHistory ?? 0, history?.length ?? 0);
  const totalPlaylists = playlists?.length || 0;

  const [isSignOutModalVisible, setIsSignOutModalVisible] = useState(false);
  const [isClearHistoryConfirmVisible, setIsClearHistoryConfirmVisible] =
    useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  const [draftName, setDraftName] = useState(user?.displayName ?? '');
  const [draftBio, setDraftBio] = useState(
    user?.bio ?? 'There is so much noise outside. So, plug in your earphones 🎧',
  );

  const handleUserSignOut = async () => {
    try {
      if (user?.providerId === 'google') await GoogleSignin.revokeAccess();
    } catch (e) {
      console.log(e);
    }
    try {
      await signOut(auth);
      clearAllData();
      await TrackPlayer.reset();
      clearUser();
      clearPlaylistData();
      clearSongHistory();
      clearLibrary();
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: ScreenNames.LoginScreen }],
        }),
      );
    } catch (e) {
      console.log(e);
    }
  };

  const confirmClearHistory = () => {
    clearSongHistory();
    setIsClearHistoryConfirmVisible(false);
    toast.show('Listening history cleared', { type: 'normal' });
  };

  const handleOpenEdit = () => {
    setDraftName(user?.displayName ?? '');
    setDraftBio(
      user?.bio ?? 'There is so much noise outside. So, plug in your earphones 🎧',
    );
    setIsEditModalVisible(true);
  };

  const handleSaveProfile = () => {
    updateUserProfile({
      displayName: draftName.trim() || user?.displayName || 'Viber',
      bio: draftBio.trim(),
    });
    setIsEditModalVisible(false);
    toast.show('Profile updated', { type: 'success' });
  };

  // ── Stats ─────────────────────────────────────────────────────────────────
  const computeLanguageStats = () => {
    if (!history?.length) return [];
    const freq: Record<string, number> = {};
    history.forEach((s: any) => {
      const l = (s.language || 'Unknown').toUpperCase();
      freq[l] = (freq[l] || 0) + 1;
    });
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([language, count]) => ({
        language,
        count,
        percent: Math.round((count / history.length) * 100),
      }));
  };
  const languageStats = computeLanguageStats();
  const topLanguage = languageStats[0]?.language || 'Unknown';

  const mapMoodFromGenre = (genre: string) => {
    const g = genre.toLowerCase();
    if (g.includes('hindi')) return 'Filmy';
    if (g.includes('punjabi')) return 'Vibe';
    if (g.includes('pop') || g.includes('dance')) return 'Energetic';
    if (g.includes('classical')) return 'Calm';
    if (g.includes('rock')) return 'Bold';
    return 'Chill';
  };
  const mood = mapMoodFromGenre(topLanguage);

  const estimatedMinutes = Math.round(
    history.reduce((sum, s) => sum + (s.duration || 210), 0) / 60,
  );
  const listenTimeLabel =
    estimatedMinutes >= 60
      ? `${Math.floor(estimatedMinutes / 60)}h ${estimatedMinutes % 60}m`
      : `${estimatedMinutes}m`;

  const computeFavSong = () => {
    if (!history?.length) return null;
    const freq: Record<string, { title: string; count: number }> = {};
    history.forEach((s: any) => {
      const id = s.id || s.name || s.title;
      const songTitle = decodeHtmlEntities(s.name || s.title || 'Unknown');
      if (!freq[id]) freq[id] = { title: songTitle, count: 0 };
      freq[id].count += 1;
    });
    return Object.values(freq).sort((a, b) => b.count - a.count)[0];
  };
  const favSong = computeFavSong();
  const recentPlays = [...(history || [])].slice(0, 6);

  const formatTime = (timestamp?: number) => {
    if (!timestamp) return '';
    const d = Math.floor((Date.now() - timestamp) / 60000);
    if (d < 1) return 'just now';
    if (d < 60) return `${d}m ago`;
    if (d < 1440) return `${Math.floor(d / 60)}h ago`;
    return `${Math.floor(d / 1440)}d ago`;
  };

  // ── Animation ─────────────────────────────────────────────────────────────
  const scrollY = useRef(new Animated.Value(0)).current;
  const clampedScroll = Animated.diffClamp(scrollY, 0, COLLAPSE_THRESHOLD);

  const AVATAR_LARGE = moderateScale(88);
  const AVATAR_SMALL = moderateScale(46);

  const avatarSize = clampedScroll.interpolate({
    inputRange: [0, COLLAPSE_THRESHOLD],
    outputRange: [AVATAR_LARGE, AVATAR_SMALL],
    extrapolate: 'clamp',
  });
  const avatarRadius = clampedScroll.interpolate({
    inputRange: [0, COLLAPSE_THRESHOLD],
    outputRange: [AVATAR_LARGE / 2, AVATAR_SMALL / 2],
    extrapolate: 'clamp',
  });

  return (
    <LayoutScreen>
      <View style={{ flex: 1, backgroundColor: ColorList.bg }}>
        <LinearGradient
          colors={ColorList.heroGradient}
          locations={[0, 0.45, 1]}
          style={[
            styles.heroGlow,
            {
              top: -insets.top,
              height: '110%',
            },
          ]}
          pointerEvents="none"
        />
        {/* ── Header icons ──────────────────────────────────────────────── */}
        <View style={styles.profileHeader}>
          <Pressable
            style={styles.headerIcon}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <ArrowLeftIcon color={ColorList.white} size={moderateScale(20)} />
          </Pressable>
          <View style={{ flexDirection: 'row', gap: moderateScale(8) }}>
            <Pressable
              style={styles.headerIcon}
              onPress={handleOpenEdit}
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
            >
              <PencilSquareIcon
                color={ColorList.white}
                size={moderateScale(20)}
              />
            </Pressable>
            <Pressable
              style={styles.headerIcon}
              onPress={() => setIsSettingsVisible(true)}
              accessibilityRole="button"
              accessibilityLabel="Audio and app settings"
            >
              <Cog6ToothIcon color={ColorList.white} size={moderateScale(20)} />
            </Pressable>
            <Pressable
              style={styles.headerIcon}
              onPress={() => setIsSignOutModalVisible(true)}
              accessibilityRole="button"
              accessibilityLabel="Sign out"
            >
              <ArrowRightStartOnRectangleIcon
                color={ColorList.danger}
                size={moderateScale(20)}
              />
            </Pressable>
          </View>
        </View>

        {/* ── Sticky hero ───────────────────────────────────────────────── */}
        <Animated.View style={styles.stickyHero}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: moderateScale(14),
            }}
          >
            <Animated.View
              style={{
                width: avatarSize as unknown as number,
                height: avatarSize as unknown as number,
                borderRadius: avatarRadius as unknown as number,
                borderWidth: 2,
                borderColor: ColorList.accent,
                overflow: 'hidden',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {user?.profilePic ? (
                <FastImage
                  source={{ uri: user.profilePic }}
                  style={styles.profileIconFull as any}
                  resizeMode={FastImage.resizeMode.cover}
                />
              ) : (
                <FastImage
                  source={require('../../../assets/images/user_profile_default.png')}
                  style={styles.profileIconFull as any}
                  resizeMode={FastImage.resizeMode.cover}
                />
              )}
            </Animated.View>

            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.usernameText} numberOfLines={1}>
                {user?.username || 'Viber'}
              </Text>
              <Text style={styles.bioText} numberOfLines={2}>
                {user?.bio ||
                  'There is so much noise outside. So, plug in your earphones 🎧'}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* ── Scrollable content ────────────────────────────────────────── */}
        <Animated.ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={8}
          removeClippedSubviews={true}
          bounces={false}
          overScrollMode="never"
          decelerationRate={Platform.OS === 'ios' ? 0.99 : 0.98}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false },
          )}
        >
          <View style={styles.dashboardRow}>
            <View style={styles.infoCard}>
              <View style={styles.infoCardRow}>
                <Text style={styles.infoCardLabel}>Name</Text>
                <Text style={styles.infoCardValue} numberOfLines={1}>
                  {user?.displayName || 'John Doe'}
                </Text>
              </View>
              <View style={styles.infoCardDivider} />
              <View style={styles.infoCardRow}>
                <Text style={styles.infoCardLabel}>
                  {user?.providerId === 'google' ? 'Email' : 'Phone'}
                </Text>
                <Text style={styles.infoCardValue} numberOfLines={1}>
                  {user?.providerId === 'google'
                    ? user?.email ?? 'NA'
                    : user?.phoneNumber || 'NA'}
                </Text>
              </View>
              <View style={styles.infoCardDivider} />
              <View style={styles.infoCardRow}>
                <Text style={styles.infoCardLabel}>Stream Quality</Text>
                <Text
                  style={[styles.infoCardValue, { color: '#F5C98B' }]}
                  numberOfLines={1}
                >
                  {audioQuality.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Songs + Playlists */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <MusicalNoteIcon
                  color={ColorList.accent}
                  size={moderateScale(16)}
                  style={{ marginBottom: moderateScale(4) }}
                />
                <Text style={styles.statNumber}>{totalPlayed}</Text>
                <Text style={styles.statLabel}>Songs Played</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{totalPlaylists}</Text>
                <Text style={styles.statLabel}>Playlists</Text>
              </View>
            </View>

            {/* Liked + Following */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={[styles.statNumber, { color: ColorList.danger }]}>
                  {likedSongsCount}
                </Text>
                <Text style={styles.statLabel}>Liked Songs</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={[styles.statNumber, { color: ColorList.accent }]}>
                  {followedArtistsCount}
                </Text>
                <Text style={styles.statLabel}>Following Artists</Text>
              </View>
            </View>

            {/* Listen time + Mood */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <ClockIcon
                  color={ColorList.accent}
                  size={moderateScale(16)}
                  style={{ marginBottom: moderateScale(4) }}
                />
                <Text style={styles.statNumber}>{listenTimeLabel}</Text>
                <Text style={styles.statLabel}>Listen Time</Text>
              </View>
              <View
                style={[
                  styles.statCard,
                  {
                    backgroundColor: ColorList.accentSoft,
                    borderColor: ColorList.accentBorder,
                  },
                ]}
              >
                <Text style={[styles.statNumber, { color: ColorList.accent }]}>
                  {mood}
                </Text>
                <Text style={styles.statLabel}>{`Top: ${topLanguage}`}</Text>
              </View>
            </View>

            {/* Fav song */}
            {favSong && (
              <View style={styles.favSongCard}>
                <View style={styles.favSongDot} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.favSongTitle} numberOfLines={1}>
                    {favSong.title}
                  </Text>
                  <Text style={styles.favSongSub}>
                    Most played · {favSong.count}×
                  </Text>
                </View>
              </View>
            )}

            {/* Regional bar chart */}
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Regional Listening</Text>
              {languageStats.length > 0 ? (
                languageStats.map((item, i) => (
                  <View key={item.language} style={styles.barRow}>
                    <Text style={styles.barLabel}>{item.language}</Text>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            width: `${item.percent}%` as any,
                            backgroundColor:
                              BAR_COLORS[i % BAR_COLORS.length],
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.barPercent}>{item.percent}%</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>
                  Play some songs to see language insights
                </Text>
              )}
            </View>

            {/* Recently played */}
            <View style={styles.recentCard}>
              <View style={styles.chartHeader}>
                <Text style={styles.chartTitle}>Recently Played</Text>
                {recentPlays.length > 0 && (
                  <Pressable
                    onPress={() => setIsClearHistoryConfirmVisible(true)}
                  >
                    <Text style={styles.clearButtonText}>Clear</Text>
                  </Pressable>
                )}
              </View>
              {recentPlays.length > 0 ? (
                recentPlays.map((song: any, i: number) => {
                  const thumb = getSongArtworkUrl(song.image) || song.artwork;
                  const title = decodeHtmlEntities(
                    song.name || song.title || 'Unknown Song',
                  );
                  const artist = song.artists
                    ? getArtistsName(song.artists)
                    : song.artist || song.language || '—';
                  return (
                    <View key={`${song.id ?? i}_${i}`} style={styles.recentRow}>
                      <View style={styles.recentThumb}>
                        {thumb ? (
                          <FastImage
                            source={{ uri: thumb }}
                            style={styles.recentThumbImg as any}
                          />
                        ) : (
                          <MusicalNoteIcon
                            color={ColorList.accent}
                            size={moderateScale(16)}
                          />
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.recentTitle} numberOfLines={1}>
                          {title}
                        </Text>
                        <Text style={styles.recentArtist} numberOfLines={1}>
                          {artist}
                        </Text>
                      </View>
                      <Text style={styles.recentTime}>
                        {formatTime(song.playedAt)}
                      </Text>
                    </View>
                  );
                })
              ) : (
                <Text style={styles.emptyText}>No songs played yet</Text>
              )}
            </View>
          </View>
        </Animated.ScrollView>

        {/* Edit Profile Modal */}
        <Modal
          visible={isEditModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setIsEditModalVisible(false)}
        >
          <Pressable
            style={modalStyles.overlay}
            onPress={() => setIsEditModalVisible(false)}
          >
            <Pressable style={modalStyles.sheet} onPress={() => {}}>
              <View style={modalStyles.header}>
                <Text style={modalStyles.title}>Edit Profile</Text>
                <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                  <XMarkIcon size={moderateScale(22)} color={ColorList.white} />
                </TouchableOpacity>
              </View>

              <View style={{ gap: moderateScale(6) }}>
                <Text style={modalStyles.sectionLabel}>Display Name</Text>
                <TextInput
                  value={draftName}
                  onChangeText={setDraftName}
                  placeholder="Your name"
                  placeholderTextColor="#777"
                  style={modalStyles.input}
                />
              </View>

              <View style={{ gap: moderateScale(6) }}>
                <Text style={modalStyles.sectionLabel}>Bio / Vibe Status</Text>
                <TextInput
                  value={draftBio}
                  onChangeText={setDraftBio}
                  placeholder="Share your vibe..."
                  placeholderTextColor="#777"
                  multiline
                  style={[modalStyles.input, { minHeight: moderateScale(66) }]}
                />
              </View>

              <Pressable onPress={handleSaveProfile} style={modalStyles.saveBtn}>
                <Text style={modalStyles.saveBtnText}>Save Changes</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>

        {/* Settings Modal */}
        <Modal
          visible={isSettingsVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setIsSettingsVisible(false)}
        >
          <Pressable
            style={modalStyles.overlay}
            onPress={() => setIsSettingsVisible(false)}
          >
            <Pressable style={modalStyles.sheet} onPress={() => {}}>
              <View style={modalStyles.header}>
                <Text style={modalStyles.title}>Playback & App Settings</Text>
                <TouchableOpacity onPress={() => setIsSettingsVisible(false)}>
                  <XMarkIcon size={moderateScale(22)} color={ColorList.white} />
                </TouchableOpacity>
              </View>

              <Text style={modalStyles.sectionLabel}>Streaming Quality</Text>
              {QUALITY_OPTIONS.map(opt => {
                const selected = audioQuality === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => {
                      setAudioQuality(opt.key);
                      toast.show(`Audio quality set to ${opt.label}`, {
                        type: 'success',
                      });
                    }}
                    style={[
                      modalStyles.qualityCard,
                      selected && modalStyles.qualityCardActive,
                    ]}
                  >
                    <View>
                      <Text
                        style={[
                          modalStyles.qualityTitle,
                          selected && { color: '#F5C98B' },
                        ]}
                      >
                        {opt.label}
                      </Text>
                      <Text style={modalStyles.qualityDesc}>{opt.desc}</Text>
                    </View>
                    {selected && (
                      <Text style={{ color: '#F5C98B', fontWeight: '800' }}>
                        ✓
                      </Text>
                    )}
                  </Pressable>
                );
              })}

              <View style={modalStyles.toggleRow}>
                <View style={{ flex: 1, paddingRight: moderateScale(10) }}>
                  <Text style={modalStyles.qualityTitle}>
                    Vibe Radio Autoplay
                  </Text>
                  <Text style={modalStyles.qualityDesc}>
                    Automatically queue similar tracks when your queue ends
                  </Text>
                </View>
                <Switch
                  value={autoplayRadio}
                  onValueChange={setAutoplayRadio}
                  trackColor={{ false: '#333', true: '#F5C98B' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <Pressable
                onPress={() => {
                  setSearchedHistory([]);
                  toast.show('Search history cleared', { type: 'normal' });
                }}
                style={modalStyles.dangerBtn}
              >
                <Text style={modalStyles.dangerText}>Clear Search History</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>

        <ErrorModal
          visible={isSignOutModalVisible}
          title="Sign Out"
          requiredFor="signout"
          positiveCTATitle="Sign Out"
          message="Are you sure you want to Sign Out?"
          showNegativeCTA
          negativeCTA={() => setIsSignOutModalVisible(false)}
          positiveCTA={handleUserSignOut}
        />
        <ErrorModal
          visible={isClearHistoryConfirmVisible}
          title="Clear Listening History"
          positiveCTATitle="Clear"
          message="This will remove your local listening history. Continue?"
          showNegativeCTA
          negativeCTA={() => setIsClearHistoryConfirmVisible(false)}
          positiveCTA={confirmClearHistory}
        />
      </View>
    </LayoutScreen>
  );
};

export default ProfileScreenFixed;
