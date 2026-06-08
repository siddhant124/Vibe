import { Platform, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: ColorList.black,
  },
  mainView: {
    flex: 1,
    backgroundColor: ColorList.black,
  },
  backBtn: {
    alignSelf: 'flex-start',
    marginVertical: moderateScale(20),
    paddingHorizontal: moderateScale(10),
  },
  contentContainer: {
    flex: 1,
    marginTop: moderateScale(10),
    paddingHorizontal: moderateScale(16),
  },
  continueText: {
    color: ColorList.white,
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(10),
    borderWidth: 1,
    borderColor: ColorList.white,
    padding: Platform.OS === 'ios' ? moderateScale(14) : undefined,
    borderRadius: 8,
    backgroundColor: ColorList.black,
    paddingHorizontal: moderateScale(10),
  },
  countryCodeText: {
    color: ColorList.white,
    fontSize: moderateScale(14),
  },
  phoneInput: {
    color: ColorList.white,
    flex: 1,
    fontSize: moderateScale(14),
  },
  getCodeBtn: {
    marginTop: moderateScale(20),
    padding: moderateScale(14),
    borderRadius: moderateScale(8),
  },
  getCodeBtnText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  otpInfoText: {
    color: ColorList.white,
    fontSize: 14,
    marginTop: 10,
    marginBottom: 6,
    opacity: 0.8,
  },
  otpInput: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    borderWidth: 1,
    borderColor: ColorList.white,
    padding: moderateScale(14),
    borderRadius: moderateScale(8),
    backgroundColor: ColorList.black,
    textAlign: 'center',
    letterSpacing: 2,
  },
  verifyBtn: {
    marginTop: moderateScale(20),
    padding: moderateScale(14),
    borderRadius: moderateScale(8),
  },
  verifyBtnText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  changePhoneBtn: {
    marginTop: 16,
  },
  changePhoneText: {
    textAlign: 'center',
    fontWeight: 'semibold',
    color: ColorList.white,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    justifyContent: 'center',
    opacity: 0.5,
    paddingBottom: moderateScale(20),
  },
  appIcon: {
    height: moderateScale(30),
    width: moderateScale(30),
    tintColor: ColorList.white,
  },
  brandText: {
    fontSize: moderateScale(20),
    color: ColorList.white,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
});
