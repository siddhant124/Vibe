import { Dimensions, StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.85,
    backgroundColor: ColorList.modalBg,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
    borderWidth: 1,
    borderColor: ColorList.gray1,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 4,
  },
  errorIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: ColorList.errorRedAlert,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: ColorList.errorRedAlert,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: ColorList.white,
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: ColorList.gray4,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  actionButton: {
    backgroundColor: ColorList.errorRedAlert,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
  },
  buttonText: {
    color: ColorList.white,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
