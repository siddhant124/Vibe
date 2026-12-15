import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({

    heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: moderateScale(260),
  },
  // ── Header icons ─────────────────────────────────────────────────────────
  profileHeader: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(6),
    paddingBottom: moderateScale(4),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerIcon: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.07)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Sticky hero ───────────────────────────────────────────────────────────
  stickyHero: {
    marginHorizontal: moderateScale(16),
    marginTop: moderateScale(6),
    marginBottom: moderateScale(4),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },

  // ── Avatar ────────────────────────────────────────────────────────────────
  avatarWrapper: {
    alignItems: 'center',
  },
  avatarRing: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(50),
    borderWidth: 2,
    borderColor: '#A259FF',
    overflow: 'hidden',
    shadowColor: '#A259FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: moderateScale(8),
    elevation: 8,
  },
  profileIconFull: {
    width: '100%',
    height: '100%',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: moderateScale(-2),
    backgroundColor: '#A259FF',
    borderRadius: 999,
    padding: moderateScale(5),
    borderWidth: 2,
    borderColor: '#0D0D0D',
  },

  // ── Username / bio beside avatar ─────────────────────────────────────────
  usernameText: {
    fontSize: moderateScale(18),
    color: ColorList.white,
    fontWeight: '800',
    letterSpacing: moderateScale(0.2),
  },
  bioText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: moderateScale(11),
    marginTop: moderateScale(3),
    fontStyle: 'italic',
    lineHeight: moderateScale(15),
  },

  // ── Scroll content ────────────────────────────────────────────────────────
  scrollContent: {
    paddingTop: moderateScale(6),
    paddingBottom: moderateScale(40),
  },

  // ── Dashboard wrapper ─────────────────────────────────────────────────────
  dashboardRow: {
    paddingHorizontal: moderateScale(16),
    gap: moderateScale(10),
  },

  // ── Info card ─────────────────────────────────────────────────────────────
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  infoCardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(11),
  },
  infoCardDivider: {
    height: moderateScale(1),
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginHorizontal: moderateScale(14),
  },
  infoCardLabel: {
    color: 'rgba(255,255,255,0.38)',
    fontSize: moderateScale(11),
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: moderateScale(0.6),
  },
  infoCardValue: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '600',
    maxWidth: '65%',
    textAlign: 'right',
  },

  // ── 2-col stat row ────────────────────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: moderateScale(14),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  statNumber: {
    color: ColorList.white,
    fontWeight: '800',
    fontSize: moderateScale(22),
    letterSpacing: moderateScale(-0.5),
  },
  statLabel: {
    color: 'rgba(255,255,255,0.38)',
    fontSize: moderateScale(10),
    marginTop: moderateScale(2),
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: moderateScale(0.5),
  },

  // ── Fav song ──────────────────────────────────────────────────────────────
  favSongCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
    backgroundColor: ColorList.accentSoft,
    borderRadius: moderateScale(14),
    padding: moderateScale(13),
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
  },
  favSongDot: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: 999,
    backgroundColor: ColorList.accent,
  },
  favSongTitle: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  favSongSub: {
    color: 'rgba(255,255,255,0.38)',
    fontSize: moderateScale(11),
    marginTop: moderateScale(1),
  },

  // ── Regional bar chart ────────────────────────────────────────────────────
  chartCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: moderateScale(16),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    gap: moderateScale(11),
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(2),
  },
  chartTitle: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '700',
    letterSpacing: moderateScale(0.1),
  },
  clearButtonText: {
    color: '#FF6B6B',
    fontSize: moderateScale(11),
    fontWeight: '600',
    paddingVertical: moderateScale(4),
    paddingHorizontal: moderateScale(9),
    borderRadius: moderateScale(8),
    backgroundColor: 'rgba(255,107,107,0.1)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,107,107,0.2)',
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  barLabel: {
    color: 'rgba(255,255,255,0.55)',
    width: moderateScale(62),
    fontSize: moderateScale(12),
    fontWeight: '500',
  },
  barTrack: {
    flex: 1,
    height: moderateScale(6),
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
  },
  barPercent: {
    color: 'rgba(255,255,255,0.4)',
    width: moderateScale(30),
    textAlign: 'right',
    fontSize: moderateScale(11),
    fontWeight: '600',
  },

  // ── Recently Played ───────────────────────────────────────────────────────
  recentCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: moderateScale(16),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    gap: moderateScale(12),
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  recentThumb: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(10),
    backgroundColor: 'rgba(162,89,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  recentThumbImg: {
    width: '100%',
    height: '100%',
  },
  recentTitle: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '600',
  },
  recentArtist: {
    color: 'rgba(255,255,255,0.38)',
    fontSize: moderateScale(11),
    marginTop: moderateScale(1),
  },
  recentTime: {
    color: 'rgba(255,255,255,0.28)',
    fontSize: moderateScale(10),
    fontWeight: '500',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.25)',
    textAlign: 'center',
    fontSize: moderateScale(13),
    paddingVertical: moderateScale(8),
  },
});