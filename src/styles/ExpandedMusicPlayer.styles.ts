import { StyleSheet } from 'react-native';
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
    gap: isSmallDevice ? 18 : 22,
    paddingVertical: 10,
    paddingHorizontal: isSmallDevice ? 16 : 18,
    borderRadius: 999,
    backgroundColor: ColorList.surfaceGlass,
    borderWidth: 1,
    borderColor: ColorList.gray2,
  },

  meta: {
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: 16,
  },

  title: {
    color: ColorList.white,
    fontSize: isSmallDevice ? 20 : 22,
    fontWeight: 'bold',
    paddingHorizontal: spacing.md,
  },

  subtitle: {
    color: ColorList.textSecondary,
    fontSize: isSmallDevice ? 13 : 14,
    fontWeight: '300',
    paddingHorizontal: 16,
  },

  sliderSection: {
    paddingHorizontal: spacing.md,
    marginBottom: 10,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    marginBottom: 16,
    gap: isSmallDevice ? 10 : 13,
  },

  upNextContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },

  upNext: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ColorList.gray2,
    backgroundColor: ColorList.surfaceGlass,
  },

  upNextText: {
    fontSize: isSmallDevice ? 14 : 16,
    color: ColorList.textSecondary,
  },

  nextLabel: {
    fontSize: isSmallDevice ? 14 : 16,
    fontWeight: 'bold',
    color: ColorList.white,
  },

  queueButton: {
    padding: spacing.sm,
    borderRadius: 999,
    backgroundColor: ColorList.surfaceGlass,
    borderColor: ColorList.gray2,
    borderWidth: 1,
  },
});
