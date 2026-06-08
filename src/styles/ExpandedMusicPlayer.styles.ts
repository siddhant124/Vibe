import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import {
  isSmallDevice,
  spacing,
} from '../screens/dashboardScreens/ExpandedMusicPlayer';
import { WIDTH } from '../constants/constantValues';

export const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: ColorList.black,
  },

  close: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },

  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: spacing.md,
  },

  artwork: {
    width: WIDTH * 0.85,
    aspectRatio: 1,
    alignSelf: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: ColorList.gray2,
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
    marginBottom: moderateScale(16),
  },

  title: {
    color: ColorList.white,
    fontSize: isSmallDevice ? moderateScale(20) : moderateScale(22),
    fontWeight: 'bold',
    paddingHorizontal: moderateScale(spacing.md),
  },

  subtitle: {
    color: ColorList.textSecondary,
    fontSize: isSmallDevice ? moderateScale(13) : moderateScale(14),
    fontWeight: '300',
    paddingHorizontal: moderateScale(16),
  },

  sliderSection: {
    paddingHorizontal: moderateScale(spacing.md),
    marginBottom: moderateScale(10),
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(spacing.sm),
    marginBottom: moderateScale(16),
    gap: isSmallDevice ? moderateScale(10) : moderateScale(13),
  },

  upNextContainer: {
    flexDirection: 'row',
    paddingHorizontal: moderateScale(spacing.lg),
    gap: moderateScale(spacing.sm),
    alignItems: 'center',
    marginTop: moderateScale(10),
  },

  upNext: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  nextLabel: {
    fontSize: isSmallDevice ? moderateScale(14) : moderateScale(16),
    fontWeight: 'semibold',
    color: ColorList.white,
     flexShrink: 1,
  }
});
