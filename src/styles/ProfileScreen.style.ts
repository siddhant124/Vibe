import { StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  profileHeader: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
    marginBottom: 8,
    alignSelf: 'flex-end',
  },
  userInfo: { marginTop: 20, gap: 4, paddingHorizontal: 16, marginBottom: 5 },
  userProfileView: {
    marginTop: 25,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  profileIcon: {
    width: 120,
    height: 120,
    borderRadius: 999,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: -5,
    backgroundColor: ColorList.black,
    borderRadius: 999,
    padding: 5,
  },
  bioTextStyle: {
    color: ColorList.white,
    paddingRight: 120,
    fontStyle: 'italic',
    fontSize: 15,
    justifyContent: 'center',
    alignSelf: 'center',
    opacity: 0.8,
  },
});
