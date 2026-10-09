import { StyleSheet } from 'react-native';
import { ColorList } from '../../../../constants/colors';
import { moderateScale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
  },
  deleteToolbar: {
    marginBottom: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    paddingLeft: moderateScale(10),
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  deleteToolbarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    flex: 1,
  },
  deleteCountText: {
    color: ColorList.white,
    fontWeight: 'bold',
    fontSize: moderateScale(12),
  },
  deleteIconContainer: {
    marginLeft: moderateScale(12),
  },
  pressableIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxImage: {
    tintColor: 'black',
  },
  checkboxIcon: {
    borderColor: 'red',
    marginLeft: moderateScale(8),
  },
  checkboxInnerIcon: {
    borderWidth: 2,
  },
});
