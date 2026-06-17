import { StyleSheet } from 'react-native';
import { ColorList } from '../../../../constants/colors';
import { moderateScale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  page: {
    flex: 1,
    marginTop: moderateScale(20),
    paddingHorizontal: moderateScale(12),
  },
  contentContainer: {
    paddingBottom: moderateScale(20),
    gap: moderateScale(14),
  },
  card: {
    flexDirection: 'row',
    borderRadius: moderateScale(22),
    borderWidth: 1,
    borderColor: '#27272A',
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(14),
    flex: 1,
  },
  coverWrapper: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  decorativeBlob: {
    borderRadius: 15,
    borderWidth: 1,
    padding: 12,
    borderColor: ColorList.gray2,
  },
  coverImage: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: ColorList.gray2,
  },
  coverFallback: {
    fontSize: moderateScale(24),
    color: ColorList.white,
  },
  cardBody: {
    flex: 1,
    marginLeft: moderateScale(14),
  },
  playlistTitle: {
    color: ColorList.white,
    fontSize: moderateScale(16),
    fontWeight: '700',
    width: '80%',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(7),
    gap: moderateScale(10),
  },
  trackBadge: {
    backgroundColor: '#27272A',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
    borderRadius: moderateScale(12),
  },
  trackBadgeText: {
    color: '#A1A1AA',
    fontSize: moderateScale(12),
  },
  metaText: {
    color: '#71717A',
    fontSize: moderateScale(13),
  },
  actionRow: {
    flexDirection: 'row',
    gap: moderateScale(16),
  },
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
