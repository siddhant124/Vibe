import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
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
  screenHeader: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(10),
    gap: moderateScale(12),
  },
  screenTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(24),
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  pillScroll: {
    gap: moderateScale(8),
  },
  pill: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(7),
    borderRadius: 999,
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  pillActive: {
    backgroundColor: ColorList.accent,
    borderColor: ColorList.accent,
  },
  pillText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12.5),
    fontWeight: '600',
  },
  pillTextActive: {
    color: ColorList.accentText,
    fontWeight: '700',
  },
  pillCount: {
    color: ColorList.textMuted,
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  pillCountActive: {
    color: ColorList.accentText,
  },
  libraryContent: {
    flex: 1,
    position: 'relative',
  },
  tabView: {
    flex: 1,
  },
  emptyCard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(120),
  },
  emptyIconWrap: {
    width: moderateScale(84),
    height: moderateScale(84),
    borderRadius: moderateScale(24),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(16),
  },
  emptyTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(17),
    fontWeight: '700',
    marginBottom: moderateScale(6),
  },
  emptySubtitle: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12.5),
    textAlign: 'center',
    paddingHorizontal: moderateScale(32),
    lineHeight: moderateScale(19),
  },
});
