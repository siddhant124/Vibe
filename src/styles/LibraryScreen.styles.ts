import { StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  iconWrapper: {
    padding: 10,
    borderRadius: 999,
    borderWidth: 1,

    // Dark modern background
    backgroundColor: ColorList.black3,
    // Soft elevation (Android)
    elevation: 4,
    // Soft shadow (iOS)
    shadowColor: ColorList.black,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  searchInput: {
    flex: 1,
    letterSpacing: 0,
    backgroundColor: ColorList.black3,
    color: ColorList.white,

    paddingHorizontal: 14,
    paddingVertical: 10,

    borderRadius: 12,
    borderWidth: 1,
    borderColor: ColorList.gray7,

    fontSize: 15,
    fontWeight: '500',

    // Android vertical alignment fix
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  tabContainer: {
    marginTop: 20,
    paddingHorizontal: 12,
  },
  tab: {
    marginHorizontal: 5,
    padding: 10,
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
