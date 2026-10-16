import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import {
  isSmallDevice,
  spacing,
} from '../screens/dashboardScreens/ExpandedMusicPlayer';

export const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#070708',
  },
  backgroundArtwork: {
    ...StyleSheet.absoluteFill,
    opacity: 0.34,
  },
  backgroundGradient: {
    ...StyleSheet.absoluteFill,
  },
  header: {
    zIndex: 1,
  },
  headerRow: {
    minHeight: moderateScale(62),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  headerCopy: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  headerEyebrow: {
    color: '#F5C98B',
    fontSize: moderateScale(9),
    fontWeight: '800',
    letterSpacing: moderateScale(1.7),
  },
  headerAlbum: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: moderateScale(12),
    fontWeight: '600',
    marginTop: moderateScale(3),
    maxWidth: '90%',
  },
  headerMenuDots: {
    color: ColorList.white,
    fontSize: moderateScale(18),
  },
  headerAction: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: moderateScale(14),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  headerActionPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
  headerActionSpacer: {
    width: moderateScale(42),
    height: moderateScale(42),
  },
  close: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    justifyContent: 'space-evenly',
    zIndex: 1,
  },

  topSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  artworkStage: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: moderateScale(20) },
    shadowOpacity: 0.5,
    shadowRadius: moderateScale(24),
    elevation: 14,
  },

  artworkReflection: {
    position: 'absolute',
    top: moderateScale(12),
    right: moderateScale(-5),
    bottom: moderateScale(-7),
    left: moderateScale(5),
    borderRadius: moderateScale(24),
    backgroundColor: 'rgba(243,163,107,0.13)',
    transform: [{ rotate: '5deg' }],
    opacity: 0.58,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },

  artwork: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(28),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },

  glassPanel: {
    flexShrink: 0,
    borderRadius: moderateScale(22),
    backgroundColor: 'rgba(255,255,255,0.065)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    overflow: 'hidden',
  },

  actionsWrapper: {
    alignItems: 'center',
  },

  actionsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isSmallDevice ? moderateScale(18) : moderateScale(22),
    paddingVertical: moderateScale(10),
    paddingHorizontal: isSmallDevice ? moderateScale(16) : moderateScale(18),
    borderRadius: 999,
    backgroundColor: ColorList.surfaceGlass,
    borderWidth: 1,
    borderColor: ColorList.gray2,
  },

  meta: {
    alignItems: 'center',
    gap: moderateScale(spacing.xs),
    marginBottom: moderateScale(12),
  },

  playerSection: {
    gap: spacing.md,
    flexShrink: 0,
    paddingHorizontal: spacing.xs,
  },

  artistRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignSelf: 'center',
    paddingHorizontal: spacing.md,
  },

  artistButton: {
    padding: moderateScale(2),
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',

  },

  artistImage: {
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: 999,
  },

  title: {
    color: ColorList.white,
    fontSize: isSmallDevice ? moderateScale(19) : moderateScale(22),
    fontWeight: '800',
    paddingHorizontal: moderateScale(spacing.md),
    textAlign: 'center',
  },

  subtitle: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: isSmallDevice ? moderateScale(12) : moderateScale(13),
    fontWeight: '500',
    paddingHorizontal: moderateScale(16),
  },

  sliderSection: {
    paddingHorizontal: moderateScale(spacing.md),
    marginTop: moderateScale(4),
    marginBottom: moderateScale(4),
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(spacing.lg),
    marginBottom: moderateScale(8),
    gap: isSmallDevice ? moderateScale(10) : moderateScale(13),
  },

  upNextContainer: {
    flexDirection: 'row',
    paddingHorizontal: moderateScale(spacing.lg),
    gap: moderateScale(spacing.sm),
    alignItems: 'center',
    marginTop: moderateScale(10),
  },

  upNextButton: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    backgroundColor: 'rgba(24,22,27,0.94)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    zIndex: 3,
  },

  upNextHandle: {
    position: 'absolute',
    top: moderateScale(9),
    alignSelf: 'center',
    width: moderateScale(42),
    height: moderateScale(4),
    borderRadius: moderateScale(2),
    backgroundColor: 'rgba(255,255,255,0.24)',
  },

  upNextContent: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    paddingTop: moderateScale(10),
  },

  upNextIcon: {
    width: moderateScale(54),
    height: moderateScale(54),
    borderRadius: moderateScale(16),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },

  upNextLabel: {
    fontSize: moderateScale(12),
    fontWeight: '700',
    color: 'rgba(255,255,255,0.78)',
    letterSpacing: moderateScale(1.1),
  },

  upNextCopy: {
    flex: 1,
  },

  upNextTitle: {
    color: ColorList.white,
    fontSize: moderateScale(14),
    fontWeight: '700',
    marginTop: moderateScale(3),
  },

  upNextLyrics: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(10),
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },

  upNextLyricsQuote: {
    color: '#F3A31A',
    fontSize: moderateScale(22),
    lineHeight: moderateScale(20),
    fontWeight: '800',
  },

  upNextLyricsText: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: moderateScale(13),
    fontWeight: '700',
  },

  upNext: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },

  nextLabel: {
    fontSize: isSmallDevice ? moderateScale(14) : moderateScale(16),
    fontWeight: 'semibold',
    color: ColorList.white,
    flexShrink: 1,
  },
});
