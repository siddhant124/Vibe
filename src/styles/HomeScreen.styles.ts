import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import { WIDTH } from '../constants/constantValues';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorList.bg,
  },
  heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: moderateScale(260),
  },
  greeting: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(14),
  },
  greetingCopy: {
    flex: 1,
  },
  greetingTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(24),
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  greetingCaption: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    marginTop: moderateScale(2),
  },
  greetingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ColorList.surfaceElevated,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  featuredHeader: {
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featuredTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(19),
    fontWeight: '800',
  },
  featuredCount: {
    color: ColorList.accent,
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  card: {
    width: WIDTH - moderateScale(32),
    marginHorizontal: moderateScale(16),
    height: moderateScale(204),
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    overflow: 'hidden',
    backgroundColor: ColorList.surface,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bottomContent: {
    backgroundColor: 'rgba(9,9,11,0.84)',
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(12),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: ColorList.borderSubtle,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  songTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(15),
    fontWeight: '800',
    flex: 1,
    marginRight: moderateScale(8),
  },
  artistText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(11.5),
    marginTop: moderateScale(2),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(5),
  },
  metaText: {
    color: ColorList.textMuted,
    fontSize: moderateScale(10),
  },
  metaDot: {
    color: ColorList.textMuted,
    marginHorizontal: moderateScale(6),
  },
  explicitBadge: {
    backgroundColor: ColorList.gray4,
    borderRadius: moderateScale(4),
    paddingHorizontal: moderateScale(5),
    paddingVertical: moderateScale(1),
  },
  explicitText: {
    color: ColorList.black,
    fontSize: moderateScale(8),
    fontWeight: '700',
  },
  songCard: {
    width: moderateScale(124),
    gap: moderateScale(7),
  },
  albumArt: {
    width: moderateScale(124),
    height: moderateScale(124),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    backgroundColor: ColorList.surface,
  },
  songName: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(12.5),
    fontWeight: '600',
  },
  songArtist: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(10.5),
  },
  newReleaseSection: {
    gap: moderateScale(12),
  },
  newReleaseHeader: {
    paddingHorizontal: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newReleaseTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(19),
    fontWeight: '800',
  },
  newReleaseSeeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(3),
    paddingVertical: moderateScale(6),
    paddingLeft: moderateScale(8),
  },
  seeAllText: {
    color: ColorList.accent,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  newReleaseLoading: {
    height: moderateScale(168),
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: moderateScale(16),
    gap: moderateScale(12),
  },
});
