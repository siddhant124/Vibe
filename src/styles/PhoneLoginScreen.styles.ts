import { Platform, StyleSheet } from 'react-native';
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
    marginVertical: 20,
    paddingHorizontal: 10,
  },
  contentContainer: {
    flex: 1,
    marginTop: 10,
    paddingHorizontal: 16,
  },
  continueText: {
    color: ColorList.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: ColorList.white,
    padding: Platform.OS === 'ios' ? 14 : undefined,
    borderRadius: 8,
    backgroundColor: ColorList.black,
    paddingHorizontal: 10,
  },
  countryCodeText: {
    color: ColorList.white,
    fontSize: 14,
  },
  phoneInput: {
    color: ColorList.white,
    flex: 1,
    fontSize: 14,
  },
  getCodeBtn: {
    marginTop: 20,
    padding: 14,
    borderRadius: 8,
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
    fontSize: 18,
    borderWidth: 1,
    borderColor: ColorList.white,
    padding: 14,
    borderRadius: 8,
    backgroundColor: ColorList.black,
    textAlign: 'center',
    letterSpacing: 2,
  },
  verifyBtn: {
    marginTop: 20,
    padding: 14,
    borderRadius: 8,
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
    gap: 12,
    justifyContent: 'center',
    opacity: 0.5,
    paddingBottom: 20,
  },
  appIcon: {
    height: 30,
    width: 30,
    tintColor: ColorList.white,
  },
  brandText: {
    fontSize: 20,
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
