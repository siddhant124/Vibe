import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import { GAP } from '../screens/dashboardScreens/SearchSongs/SearchSongScreen';

export const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  container: { flex: 1 },
  tabBar: { height: 'auto', paddingBottom: moderateScale(15) },
  pager: { flex: 1 },

  safeArea: { flex: 1, backgroundColor: '#0B0B0B', marginTop: moderateScale(8) },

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
    width: moderateScale(72),
    alignItems: 'center',
  },
  artistImage: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#414148',
    marginBottom: moderateScale(7),
  },
  artistName: {
    width: '100%',
    fontSize: moderateScale(10),
    color: '#D0D0D5',
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: moderateScale(21),
    fontWeight: '700',
    color: ColorList.white,
    marginTop: moderateScale(4),
  },

  languageCard: {
    height: moderateScale(112),
    borderRadius: moderateScale(12),
    overflow: 'hidden',
  },
  languageCardGradient: {
    flex: 1,
    padding: moderateScale(14),
    justifyContent: 'space-between',
  },
  languageCardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  languageChar: {
    fontSize: moderateScale(42),
    lineHeight: moderateScale(48),
    color: 'rgba(255,255,255,0.9)',
    fontWeight: 'bold',
    alignSelf: 'flex-end',
  },
  languageName: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: ColorList.white,
  },
  languageArrow: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: 'rgba(0,0,0,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageGridContent: {
    paddingHorizontal: moderateScale(20),
    paddingBottom: moderateScale(100),
    gap: moderateScale(12),
  },
  languageRow: {
    gap: moderateScale(12),
    justifyContent: 'space-between',
  },
  searchHeaderContainer: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(14),
  },
  searchHeadingBlock: {
    marginBottom: moderateScale(16),
  },
  searchEyebrow: {
    color: '#A3A3AA',
    fontSize: moderateScale(10),
    fontWeight: '700',
    letterSpacing: moderateScale(1.4),
    marginBottom: moderateScale(4),
  },
  searchHeading: {
    color: ColorList.white,
    fontSize: moderateScale(30),
    fontWeight: '800',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  languageClmWrapperStyle: {
    gap: GAP,
    paddingHorizontal: moderateScale(16),
  },
  flcontainerStyle: {
    gap: GAP,
    paddingBottom: moderateScale(90),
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
    height: moderateScale(54),
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: '#303036',
    backgroundColor: '#17171B',
    paddingHorizontal: moderateScale(16),
  },
  searchSubmitButton: {
    width: moderateScale(54),
    height: moderateScale(54),
    borderRadius: moderateScale(14),
    backgroundColor: '#F5C98B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    color: ColorList.white,
    marginLeft: moderateScale(12),

    letterSpacing: 0,

    paddingVertical: moderateScale(10),

    fontSize: moderateScale(16),
    fontWeight: '500',

    // Android vertical alignment fix
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  recentSearchesContainer: {
    paddingHorizontal: moderateScale(20),
    marginTop: moderateScale(2),
    marginBottom: moderateScale(14),
  },
  recentSearchesLabel: {
    color: '#92929A',
    fontSize: moderateScale(10),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
    marginBottom: moderateScale(8),
  },
  recentSearchItem: {
    backgroundColor: '#17171B',
    borderWidth: 1,
    borderColor: '#303036',
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(9),
    borderRadius: 999,
    marginRight: moderateScale(8),
  },
  recentSearchText: {
    fontSize: moderateScale(12),
    color: '#D3D3D8',
  },
  recentSearchListContent: {
    flexDirection: 'row',
    paddingRight: moderateScale(16),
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
  sectionHeading: {
    paddingHorizontal: moderateScale(20),
    marginBottom: moderateScale(12),
  },
  sectionEyebrow: {
    color: '#92929A',
    fontSize: moderateScale(9),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
  },
  languageSectionHeading: {
    marginTop: moderateScale(24),
    marginBottom: moderateScale(12),
  },
  artistFlatList: {
    paddingHorizontal: moderateScale(20),
    gap: moderateScale(16),
    paddingBottom: moderateScale(4),
  },
  browseTitle: {
    marginTop: moderateScale(24),
    marginBottom: moderateScale(5),
  },

  tabContainer: {
    marginBottom: moderateScale(12),
    paddingHorizontal: moderateScale(20),
    gap: moderateScale(8),
  },
  tab: {
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(10),
    borderRadius: 999,
    backgroundColor: '#18181C',
    borderWidth: 1,
    borderColor: '#303036',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#F5C98B',
    borderColor: '#F5C98B',
  },
  tabText: {
    color: '#A7A7AE',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  activeTabText: {
    color: '#171717',
    fontWeight: 'bold',
  },
  resultsHeading: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(6),
    paddingBottom: moderateScale(14),
  },
  resultsEyebrow: {
    color: '#92929A',
    fontSize: moderateScale(10),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
  },
  resultsQuery: {
    color: ColorList.white,
    fontSize: moderateScale(22),
    fontWeight: '700',
    marginTop: moderateScale(3),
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
