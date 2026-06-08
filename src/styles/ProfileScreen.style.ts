import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  profileHeader: {
    paddingHorizontal: moderateScale(16),
    flexDirection: 'row',
    justifyContent: 'center',
    gap: moderateScale(14),
    marginBottom: moderateScale(8),
    alignSelf: 'flex-end',
  },
  userInfo: { marginTop: 20, gap: 4, paddingHorizontal: 16, marginBottom: 5 },
  userProfileView: {
    marginTop: moderateScale(25),
    flexDirection: 'row',
    alignSelf: 'center',
  },
  profileIcon: {
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: 999,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: moderateScale(-5),
    backgroundColor: ColorList.black,
    borderRadius: 999,
    padding: moderateScale(5),
  },
  bioTextStyle: {
    color: ColorList.white,
    paddingRight: moderateScale(120),
    fontStyle: 'italic',
    fontSize: moderateScale(15),
    justifyContent: 'center',
    alignSelf: 'center',
    opacity: 0.8,
  },
});
