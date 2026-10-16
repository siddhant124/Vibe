import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
    backgroundColor: ColorList.black,
  },
  heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: moderateScale(260),
  },
  screenHeader: {
    paddingHorizontal: moderateScale(18),
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(10),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: moderateScale(8),
  },
  screenTitle: {
    flex: 1,
    flexShrink: 1,
    color: ColorList.white,
    fontSize: moderateScale(20),
    fontWeight: '800',
    letterSpacing: moderateScale(-0.8),
  },
  tabControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  tabArrow: {
    width: moderateScale(22),
    height: moderateScale(34),
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  tabIconButton: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(10),
    backgroundColor: '#17171A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTabIconButton: {
    backgroundColor: '#F5C98B',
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
    marginBottom: moderateScale(100),
  },
  emptyIconWrap: {
    width: moderateScale(90),
    height: moderateScale(90),
    borderRadius: moderateScale(28),
    backgroundColor: '#17171A',
    borderWidth: 1,
    borderColor: '#2A2A2D',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(18),
  },
  emptyTitle: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '700',
    marginBottom: moderateScale(6),
  },
  emptySubtitle: {
    color: '#A7A7AD',
    fontSize: moderateScale(13),
    textAlign: 'center',
    paddingHorizontal: moderateScale(30),
    lineHeight: moderateScale(20),
  },
});
