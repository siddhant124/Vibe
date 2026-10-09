import { Dimensions, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: ColorList.modalOverlayBG,
  },
  modalContainer: {
    width: width * 0.85,
    backgroundColor: ColorList.modalBg,
    borderRadius: moderateScale(20),
    padding: moderateScale(24),
    alignItems: 'center',
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: moderateScale(10) },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
    borderWidth: 1,
    borderColor: ColorList.gray1,
  },
  closeButton: {
    position: 'absolute',
    top: moderateScale(16),
    right: moderateScale(16),
    padding: moderateScale(4),
  },
  errorIcon: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: ColorList.errorBlackAlert,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(20),
    shadowColor: ColorList.errorBlackAlert,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    color: ColorList.white,
    marginBottom: moderateScale(12),
    textAlign: 'center',
  },
  message: {
    fontSize: moderateScale(16),
    color: ColorList.gray4,
    textAlign: 'center',
    lineHeight: moderateScale(22),
    marginBottom: moderateScale(24),
  },
  negativeActionButton: {
    paddingHorizontal: moderateScale(32),
    borderWidth: 1,
    paddingVertical: moderateScale(14),
    borderRadius: moderateScale(12),
    borderColor: ColorList.white,
  },
  positiveActionButton: {
    backgroundColor: ColorList.white,
    paddingHorizontal: moderateScale(32),
    paddingVertical: moderateScale(14),
    borderRadius: moderateScale(12),
  },
  buttonText: {
    color: ColorList.black,
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
