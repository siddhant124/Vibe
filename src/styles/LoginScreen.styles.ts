import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    backgroundColor: ColorList.black,
    justifyContent: 'space-between',
  },
  header: {
    gap: moderateScale(16),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
  },
  appIcon: {
    height: moderateScale(50),
    width: moderateScale(50),
    borderRadius: 999,
  },
  appName: {
    fontSize: moderateScale(24),
    color: ColorList.white,
    fontWeight: 'bold',
  },
  title: {
    fontSize: moderateScale(43),
    color: ColorList.white,
    fontWeight: 'bold',
    letterSpacing: moderateScale(2),
  },
  blobImage: {
    width: moderateScale(120),
    height: moderateScale(120),
    justifyContent: 'center',
    alignSelf: 'center',
  },
  signinContainer: {
    width: '100%',
    gap: moderateScale(16),
    paddingBottom: moderateScale(30),
  },
});

export default styles;
