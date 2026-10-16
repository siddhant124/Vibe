/* eslint-disable react-native/no-inline-styles */
import React, { useRef, useState } from 'react';
import { View, Text, Pressable, Animated, Platform } from 'react-native';

import LayoutScreen from '../../../common/LayoutScreen';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { CommonActions } from '@react-navigation/native';
import { ScreenNames } from '../../../common/ScreenNames';

import { useUserStore } from '../../../zustand/userData';
import { usePlayerStore } from '../../../zustand/playerStore';
import { useHistoryStore } from '../../../zustand/historyStore';
import { usePlaylistStore } from '../../../zustand/playlistStore';

import FastImage from '@d11/react-native-fast-image';
import {
  PencilSquareIcon,
  BellIcon,
  Cog6ToothIcon,
  ArrowRightStartOnRectangleIcon,
  ArrowLeftIcon,
  CameraIcon,
  MusicalNoteIcon,
  ClockIcon,
} from 'react-native-heroicons/outline';

import { styles } from '../../../styles/ProfileScreen.style';
import { ErrorModal } from '../../../common/CustomModal';
import { ColorList } from '../../../constants/colors';
import { moderateScale } from 'react-native-size-matters';
import TrackPlayer from 'react-native-track-player';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const BAR_COLORS = [
  '#A259FF',
  '#7EE7FA',
  '#FF6B6B',
  '#FFB347',
  '#7ee787',
  '#F48FD0',
];
const COLLAPSE_THRESHOLD = moderateScale(80);

const ProfileScreenFixed = ({ navigation }: { navigation: any }) => {
  const insets = useSafeAreaInsets();

  const auth = getAuth();
  const user = useUserStore(state => state.user);
  const clearUser = useUserStore(state => state.clearUser);
  const clearAllData = usePlayerStore(state => state.clearAllData);
  const clearPlaylistData = usePlaylistStore(state => state.clearPlaylistData);
  const clearSongHistory = useHistoryStore(state => state.clearSongHistory);

  const { list: history, total: totalSongHistory } = useHistoryStore(
    state => state.songHistory,
  );
  const playlists = usePlaylistStore(state => state.playlists);

  const totalPlayed = totalSongHistory ?? 0;
  const totalPlaylists = playlists?.length || 0;

  const [isSignOutModalVisible, setIsSignOutModalVisible] = useState(false);
  const [isClearHistoryConfirmVisible, setIsClearHistoryConfirmVisible] =
    useState(false);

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
  };

  // ── Stats ─────────────────────────────────────────────────────────────────
  const computeLanguageStats = () => {
    if (!history?.length) return [];
    const freq: Record<string, number> = {};
    history.forEach((s: any) => {
      const l = s.language || 'Unknown';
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

  const computeTopGenre = () => {
    if (!history?.length) return 'Unknown';
    const freq: Record<string, number> = {};
    history.forEach((s: any) => {
      const g = s.language || 'Unknown';
      freq[g] = (freq[g] || 0) + 1;
    });
    return Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
  };
  const topGenre = computeTopGenre();

  const mapMoodFromGenre = (genre: string) => {
    const g = genre.toLowerCase();
    if (g.includes('hindi')) return 'Filmy';
    if (g.includes('punjabi')) return 'Vibe';
    if (g.includes('pop') || g.includes('dance')) return 'Energetic';
    if (g.includes('classical')) return 'Calm';
    if (g.includes('rock')) return 'Bold';
    return 'Chill';
  };
  const mood = mapMoodFromGenre(topGenre);

  const estimatedMinutes = Math.round(totalPlayed * 3.5);
  const listenTimeLabel =
    estimatedMinutes >= 60
      ? `${Math.floor(estimatedMinutes / 60)}h ${estimatedMinutes % 60}m`
      : `${estimatedMinutes}m`;

  const computeFavSong = () => {
    if (!history?.length) return null;
    const freq: Record<string, { title: string; count: number }> = {};
    history.forEach((s: any) => {
      const id = s.id || s.title;
      if (!freq[id]) freq[id] = { title: s.title || 'Unknown', count: 0 };
      freq[id].count += 1;
    });
    return Object.values(freq).sort((a, b) => b.count - a.count)[0];
  };
  const favSong = computeFavSong();
  const recentPlays = [...(history || [])].reverse().slice(0, 6);

  const formatTime = (timestamp?: number) => {
    if (!timestamp) return '';
    const d = Math.floor((Date.now() - timestamp) / 60000);
    if (d < 1) return 'just now';
    if (d < 60) return `${d}m ago`;
    if (d < 1440) return `${Math.floor(d / 60)}h ago`;
    return `${Math.floor(d / 1440)}d ago`;
  };

  // ── Animation — width/height driven, JS driver unavoidable ───────────────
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
  const cameraBadgeOpacity = clampedScroll.interpolate({
    inputRange: [0, 40],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });
  // camera badge top tracks avatar size so it stays at bottom-right
  const cameraBadgeTop = clampedScroll.interpolate({
    inputRange: [0, COLLAPSE_THRESHOLD],
    outputRange: [moderateScale(56), moderateScale(28)],
    extrapolate: 'clamp',
  });

  return (
    <LayoutScreen>
      <View style={{ flex: 1 }}>
        <LinearGradient
          colors={['#24170F', '#120F12', '#0B0B0B']}
          locations={[0, 0.42, 1]}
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
            <ArrowLeftIcon color={ColorList.white} size={moderateScale(22)} />
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <PencilSquareIcon color={ColorList.white} size={moderateScale(22)} />
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <BellIcon color={ColorList.white} size={moderateScale(22)} />
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <Cog6ToothIcon color={ColorList.white} size={moderateScale(22)} />
          </Pressable>
          <Pressable
            style={styles.headerIcon}
            onPress={() => setIsSignOutModalVisible(true)}
          >
            <ArrowRightStartOnRectangleIcon color="#FF6B6B" size={moderateScale(22)} />
          </Pressable>
        </View>

        {/* ── Sticky hero — avatar + username/bio side by side ──────────── */}
        <Animated.View style={styles.stickyHero}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: moderateScale(14),
            }}
          >
            {/* Animated avatar */}
            <Animated.View
              style={{
                width: avatarSize as unknown as number,
                height: avatarSize as unknown as number,
                borderRadius: avatarRadius as unknown as number,
                borderWidth: 2,
                borderColor: '#A259FF',
                overflow: 'visible',
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#A259FF',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.55,
                shadowRadius: moderateScale(8),
                elevation: 8,
              }}
            >
              <View
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 999,
                  overflow: 'hidden',
                }}
              >
                {user?.profilePic ? (
                  <FastImage
                    source={{ uri: user.profilePic }}
                    style={styles.profileIconFull}
                    resizeMode={FastImage.resizeMode.cover}
                  />
                ) : (
                  <FastImage
                    source={require('../../../assets/images/user_profile_default.png')}
                    style={styles.profileIconFull}
                    resizeMode={FastImage.resizeMode.cover}
                  />
                )}
              </View>

              {/* Camera badge */}
              <Animated.View
                style={{
                  position: 'absolute',
                  top: cameraBadgeTop as unknown as number,
                  right: moderateScale(-5),
                  backgroundColor: '#A259FF',
                  borderRadius: 999,
                  padding: moderateScale(5),
                  borderWidth: 2,
                  borderColor: '#0D0D0D',
                  opacity: cameraBadgeOpacity as any,
                  elevation: 12,
                  zIndex: 999,
                }}
              >
                <CameraIcon color={ColorList.white} size={moderateScale(13)} />
              </Animated.View>
            </Animated.View>

            {/* Username + bio */}
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.usernameText} numberOfLines={1}>
                {user?.username}
              </Text>
              <Text style={styles.bioText} numberOfLines={2}>
                Their is so much noise outside. So, plug in your earphones 🎧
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
            { useNativeDriver: false }, // required for width/height animation
          )}
        >
          <View style={styles.dashboardRow}>
            {/* Info card */}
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
            </View>

            {/* Songs + Playlists */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <MusicalNoteIcon
                  color="#A259FF"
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

            {/* Listen time + Mood */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <ClockIcon
                  color="#7EE7FA"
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
                    backgroundColor: 'rgba(162,89,255,0.1)',
                    borderColor: 'rgba(162,89,255,0.22)',
                  },
                ]}
              >
                <Text style={[styles.statNumber, { color: '#C084FC' }]}>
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
              {languageStats.length > 0
                ? languageStats.map((item, i) => (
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
                : null}
            </View>

            {/* Recently played */}
            <View style={styles.recentCard}>
              <Text style={styles.chartTitle}>Recently Played</Text>
              {recentPlays.length > 0 ? (
                recentPlays.map((song: any, i: number) => (
                  <View key={i} style={styles.recentRow}>
                    <View style={styles.recentThumb}>
                      {song.artwork ? (
                        <FastImage
                          source={{ uri: song.artwork }}
                          style={styles.recentThumbImg}
                        />
                      ) : (
                        <MusicalNoteIcon color="#A259FF" size={moderateScale(16)} />
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.recentTitle} numberOfLines={1}>
                        {song.title || 'Unknown Song'}
                      </Text>
                      <Text style={styles.recentArtist} numberOfLines={1}>
                        {song.artist || song.language || '—'}
                      </Text>
                    </View>
                    <Text style={styles.recentTime}>
                      {formatTime(song.playedAt)}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>No songs played yet</Text>
              )}
            </View>
          </View>
        </Animated.ScrollView>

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
          message="This will remove your listening history. Continue?"
          showNegativeCTA
          negativeCTA={() => setIsClearHistoryConfirmVisible(false)}
          positiveCTA={confirmClearHistory}
        />
      </View>
    </LayoutScreen>
  );
};

export default ProfileScreenFixed;
