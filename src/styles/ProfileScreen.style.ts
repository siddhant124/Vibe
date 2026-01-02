import { StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  profileHeader: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 14,
    marginBottom: 8,
    alignSelf: 'flex-end',
  },
  userInfo: { marginTop: 30, gap: 4, paddingHorizontal: 16, marginBottom: 5 },
  userProfileView: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignSelf: 'flex-start',
  },
  profileIcon: {
    width: 80,
    height: 80,
    borderRadius: 999,
  },
  cameraIcon: {
    alignSelf: 'flex-end',
    right: 26,
    backgroundColor: ColorList.black,
    borderRadius: 999,
    top: 6,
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
  tabContainer: {
    marginTop: 20,
    paddingHorizontal: 12,
  },
  tab: {
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 12,
    backgroundColor: ColorList.gray1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: ColorList.selectedTabBlue,
  },
  tabText: {
    color: ColorList.gray6,
    fontSize: 14,
  },
  activeTabText: {
    color: ColorList.white,
    fontWeight: 'bold',
  },

  pageScrollContent: {
    paddingHorizontal: 16,
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  songsListPage: {
    justifyContent: 'center',
  },
  pageText: {
    fontSize: 14,
    opacity: 0.5,
    fontWeight: 'bold',
    color: ColorList.white,
  },
});
