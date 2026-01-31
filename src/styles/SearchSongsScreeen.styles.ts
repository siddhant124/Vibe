import { StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';
import { GAP } from '../screens/dashboardScreens/SearchSongs/SearchSongScreen';

export const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  container: { flex: 1 },
  tabBar: { height: 'auto', paddingBottom: 15 },
  pager: { flex: 1 },

  safeArea: { flex: 1, backgroundColor: ColorList.black },

  // Common card
  card: {
    width: 100,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    shadowColor: ColorList.black,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 6,
  },

  // Large character inside card
  cardChar: {
    fontSize: 30,
    fontWeight: '700',
    color: ColorList.white,
  },

  // Language/Artist text under card
  cardText: {
    fontSize: 13,
    fontWeight: '600',
    color: ColorList.white,
    marginTop: 6,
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
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    marginLeft: 12,
  },

  // Search bar placeholder style
  searchBarText: {
    color: ColorList.gray6,
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    maxWidth: '85%',
  },
  searchInput: {
    flex: 1,
    color: ColorList.white,
    fontSize: 15,
    marginHorizontal: 12,
  },

  searchChip: {
    backgroundColor: ColorList.surface,
    borderRadius: 20,
    marginRight: 10,
  },
  searchChipText: {
    color: ColorList.white,
    fontSize: 13,
  },

  artistItem: {
    width: 85,
    height: 85,
    alignItems: 'center',
  },
  artistImage: {
    width: 85,
    height: 85,
    borderRadius: 999,
    marginBottom: 6,
  },
  artistName: {
    fontSize: 12,
    color: ColorList.white,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: ColorList.white,
    marginHorizontal: 16,
    marginBottom: 20,
  },

  languageCard: {
    borderRadius: 20,
    padding: 14,
    justifyContent: 'space-between',
  },
  languageChar: {
    fontSize: 30,
    color: ColorList.white,
    fontWeight: 'bold',
  },
  languageName: {
    fontSize: 14,
    fontWeight: '600',
    color: ColorList.white,
    textAlign: 'center',
  },
  languageClmWrapperStyle: {
    gap: GAP,
    paddingHorizontal: 16,
  },
  flcontainerStyle: {
    gap: GAP,
    paddingBottom: 20,
  },
  languageContainerStyle: {},
  //   Search header
  headerContainer: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 0,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ColorList.gray7,
    backgroundColor: ColorList.gray7,
    paddingHorizontal: 14,
  },
  textInput: {
    flex: 1,
    color: ColorList.white,
    marginHorizontal: 12,

    letterSpacing: 0,

    paddingVertical: 10,

    fontSize: 15,
    fontWeight: '500',

    // Android vertical alignment fix
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  recentSearchesContainer: {
    paddingHorizontal: 16,
  },
  recentSearchItem: {
    backgroundColor: ColorList.black2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    marginTop: 8,
  },
  recentSearchText: {
    fontSize: 14,
    color: ColorList.white,
  },
  flatListContent: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  flatList: {
    maxHeight: 100,
  },
  separator: {
    borderColor: 'gray',
    borderWidth: 0.5,
    opacity: 0.7,
    marginVertical: 16,
  },

  //   artist container
  artistContainer: {
    paddingTop: 4,
  },
  artistFlatList: {
    paddingHorizontal: 10,
    gap: 20,
  },
  browseTitle: {
    marginTop: 24,
    marginBottom: 5,
  },

  tabContainer: {
    marginBottom: 20,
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
