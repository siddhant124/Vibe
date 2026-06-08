import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import { GAP } from '../screens/dashboardScreens/SearchSongs/SearchSongScreen';

export const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  container: { flex: 1 },
  tabBar: { height: 'auto', paddingBottom: moderateScale(15) },
  pager: { flex: 1 },

  safeArea: { flex: 1, backgroundColor: ColorList.black },

  // Common card
  card: {
    width: moderateScale(100),
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(20),
    shadowColor: ColorList.black,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: moderateScale(6) },
    shadowRadius: moderateScale(8),
    elevation: 6,
  },

  // Large character inside card
  cardChar: {
    fontSize: moderateScale(30),
    fontWeight: '700',
    color: ColorList.white,
  },

  // Language/Artist text under card
  cardText: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: ColorList.white,
    marginTop: moderateScale(6),
    textAlign: 'center',
  },

  // When pressed
  cardPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },

  // Section header (Languages / Artists)
  languagesHeader: {
    color: ColorList.white,
    fontSize: moderateScale(20),
    fontWeight: '700',
    marginBottom: moderateScale(8),
    marginLeft: moderateScale(12),
  },

  // Search bar placeholder style
  searchBarText: {
    color: ColorList.gray6,
    fontSize: moderateScale(14),
    fontWeight: '500',
    flex: 1,
    maxWidth: '85%',
  },
  searchInput: {
    flex: 1,
    color: ColorList.white,
    fontSize: moderateScale(15),
    marginHorizontal: moderateScale(12),
  },

  searchChip: {
    backgroundColor: ColorList.surface,
    borderRadius: moderateScale(20),
    marginRight: moderateScale(10),
  },
  searchChipText: {
    color: ColorList.white,
    fontSize: moderateScale(13),
  },

  artistItem: {
    width: moderateScale(85),
    height: moderateScale(85),
    alignItems: 'center',
  },
  artistImage: {
    width: moderateScale(85),
    height: moderateScale(85),
    borderRadius: 999,
    marginBottom: moderateScale(6),
  },
  artistName: {
    fontSize: moderateScale(12),
    color: ColorList.white,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: ColorList.white,
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(20),
  },

  languageCard: {
    borderRadius: moderateScale(20),
    padding: moderateScale(14),
    justifyContent: 'space-between',
  },
  languageChar: {
    fontSize: moderateScale(30),
    color: ColorList.white,
    fontWeight: 'bold',
  },
  languageName: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: ColorList.white,
    textAlign: 'center',
  },
  languageClmWrapperStyle: {
    gap: GAP,
    paddingHorizontal: moderateScale(16),
  },
  flcontainerStyle: {
    gap: GAP,
    paddingBottom: moderateScale(20),
  },
  languageContainerStyle: {},
  //   Search header
  headerContainer: {
    flexDirection: 'row',
    padding: moderateScale(16),
    paddingTop: 0,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: moderateScale(12),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: ColorList.gray7,
    backgroundColor: ColorList.gray7,
    paddingHorizontal: moderateScale(14),
  },
  textInput: {
    flex: 1,
    color: ColorList.white,
    marginHorizontal: moderateScale(12),

    letterSpacing: 0,

    paddingVertical: moderateScale(10),

    fontSize: moderateScale(15),
    fontWeight: '500',

    // Android vertical alignment fix
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  recentSearchesContainer: {
    paddingHorizontal: moderateScale(16),
  },
  recentSearchItem: {
    backgroundColor: ColorList.black2,
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(16),
    marginTop: moderateScale(8),
  },
  recentSearchText: {
    fontSize: 14,
    color: ColorList.white,
  },
  flatListContent: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: moderateScale(8),
  },
  flatList: {
    maxHeight: moderateScale(100),
  },
  separator: {
    borderColor: 'gray',
    borderWidth: 0.5,
    opacity: 0.7,
    marginVertical: moderateScale(16),
  },

  //   artist container
  artistContainer: {
    paddingTop: moderateScale(4),
  },
  artistFlatList: {
    paddingHorizontal: moderateScale(10),
    gap: moderateScale(20),
  },
  browseTitle: {
    marginTop: moderateScale(24),
    marginBottom: moderateScale(5),
  },

  tabContainer: {
    marginBottom: moderateScale(20),
    paddingHorizontal: moderateScale(12),
  },
  tab: {
    marginHorizontal: moderateScale(5),
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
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
    paddingHorizontal: moderateScale(16),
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
    fontSize: moderateScale(14),
    opacity: 0.5,
    fontWeight: 'bold',
    color: ColorList.white,
  },
});
