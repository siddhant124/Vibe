import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
    backgroundColor: ColorList.black,
  },
  screenHeader: {
    paddingHorizontal: moderateScale(18),
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(10),
  },
  screenTitle: {
    color: ColorList.white,
    fontSize: moderateScale(22),
    fontWeight: '800',
    letterSpacing: moderateScale(-0.8),
  },
  libraryContent: {
    flex: 1,
    position: 'relative',
  },
  tabView: {
    flex: 1,
  },
  floatingMenu: {
    position: 'absolute',
    right: moderateScale(-5),
    top: '40%',
    transform: [{ translateY: -152 }],
    width: moderateScale(60),
    alignItems: 'flex-end',
  },
  menuRail: {
    borderRadius: moderateScale(20),
    backgroundColor: 'rgba(17, 17, 18, 0.96)',
    borderWidth: 1,
    borderColor: '#2A2A2D',
    paddingVertical: moderateScale(8),
    paddingHorizontal: moderateScale(8),
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: moderateScale(12) },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 6,
  },
  menuTogglePosition: {
    position: 'absolute',
    top: '50%',
    right: moderateScale(3.5),
    marginTop: moderateScale(-25),
  },
  menuToggle: {
    width: moderateScale(30),
    padding: moderateScale(10),
    borderRadius: moderateScale(10),
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    backgroundColor: 'rgba(17, 17, 18, 0.96)',
    borderWidth: 1,
    borderRightWidth: 0,
    borderColor: '#2A2A2D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuToggleCollapsed: {
    borderRadius: moderateScale(8),
    borderRightWidth: 1,
  },
  menuButton: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: 999,
    backgroundColor: '#17171A',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: moderateScale(3),
  },
  activeMenuButton: {
    backgroundColor: '#F5C98B',
    borderColor: '#F5C98B',
  },
  emptyCard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(100)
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
