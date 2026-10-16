import { StyleSheet, ViewStyle } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const getSearchHeroGlowLayout = (topInset: number): ViewStyle => ({
  top: -topInset,
  height: '110%',
});

export const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  container: { flex: 1 },
  tabBar: { height: 'auto', paddingBottom: moderateScale(15) },
  pager: { flex: 1 },

  heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  heroGlowFullScreen: {
    bottom: 0,
  },
  safeArea: {
    flex: 1,
    backgroundColor: ColorList.black,
  },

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
    width: moderateScale(82),
    alignItems: 'center',
  },
  artistItemPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
  artistImage: {
    width: moderateScale(68),
    height: moderateScale(68),
    borderRadius: 999,
    borderWidth: moderateScale(2),
    borderColor: '#29292F',
    marginBottom: moderateScale(8),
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
    borderRadius: moderateScale(16),
    overflow: 'hidden',
  },
  languageCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(26),
    gap: moderateScale(8),
  },
  languageGlyph: {
    width: moderateScale(38),
    borderRadius: moderateScale(13),
    backgroundColor: 'rgba(0,0,0,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  languageCardInfo: {
    flex: 1,
    minWidth: 0,
  },
  languageName: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: ColorList.white,
    includeFontPadding: false,
  },
  languageCaption: {
    marginTop: moderateScale(3),
    fontSize: moderateScale(9),
    color: 'rgba(255,255,255,0.78)',
  },
  languageChar: {
    fontSize: moderateScale(22),
    lineHeight: moderateScale(30),
    color: ColorList.white,
    fontWeight: '700',
    textAlign: 'center',
    includeFontPadding: false,
  },
  languageArrow: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  languageGridContent: {
    gap: moderateScale(10),
    marginHorizontal: 10
  },
  languageRow: {
    paddingHorizontal: moderateScale(0),
    justifyContent: 'space-between',
  },
  searchHeaderContainer: {
    paddingHorizontal: moderateScale(20),
    paddingBottom: moderateScale(12),
  },
  searchHeaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    elevation: 2,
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
    fontSize: moderateScale(34),
    fontWeight: '800',
    letterSpacing: moderateScale(-0.5),
  },
  searchSubheading: {
    color: '#85858E',
    fontSize: moderateScale(12),
    marginTop: moderateScale(3),
  },
  searchRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  collapsibleHeader: {
    overflow: 'hidden',
  },
  searchIconSlot: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  searchInputSlot: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  compactSearchButton: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentSearchPressed: {
    opacity: 0.7,
  },
  flcontainerStyle: {
    gap: moderateScale(12),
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
    flex: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: moderateScale(54),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: '#2A2A31',
    backgroundColor: '#141417',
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
  searchSubmitContainer: {
    height: moderateScale(54),
    overflow: 'hidden',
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
    marginTop: 0,
    marginBottom: moderateScale(10),
  },
  recentSearchesLabel: {
    color: '#92929A',
    fontSize: moderateScale(9),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
    paddingHorizontal: moderateScale(16),
    marginBottom: moderateScale(8),
  },
  recentSearchItem: {
    backgroundColor: '#151518',
    borderWidth: 1,
    borderColor: '#29292F',
    paddingHorizontal: moderateScale(13),
    paddingVertical: moderateScale(8),
    borderRadius: 999,
    marginRight: moderateScale(7),
  },
  recentSearchText: {
    fontSize: moderateScale(12),
    color: '#D3D3D8',
  },
  recentSearchListContent: {
    flexDirection: 'row',
    paddingHorizontal: moderateScale(16),
  },
  historySearchItem: {
    marginRight: 0,
  },
  historyRow: {
    flexDirection: 'row',
    gap: 8,
  },
  historyRows: {
    gap: moderateScale(10),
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
    paddingTop: moderateScale(16),
  },
  sectionHeading: {
    paddingHorizontal: moderateScale(20),
    marginBottom: moderateScale(11),
  },
  artistSectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  artistSearchButton: {
    position: 'absolute',
    bottom: moderateScale(110),
    right: moderateScale(8),
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(94),
    borderWidth: 1,
    borderColor: '#F5C98B',
    backgroundColor: '#F5C98B',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1
  },
  exploreSearchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(10),
    gap: moderateScale(10),
  },
  exploreBackButton: {
    width: moderateScale(36),
    height: moderateScale(48),
    justifyContent: 'center',
    alignItems: 'center',
  },
  exploreSearchInputContainer: {
    flex: 1,
    height: moderateScale(50),
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: '#2A2A31',
    backgroundColor: '#141417',
    paddingHorizontal: moderateScale(16),
  },
  exploreSearchInput: {
    flex: 1,
    color: ColorList.white,
    marginLeft: moderateScale(12),
    paddingVertical: moderateScale(10),
    fontSize: moderateScale(14),
    fontWeight: '500',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  exploreLanguageContent: {
    paddingBottom: moderateScale(104),
    gap: moderateScale(10),
  },
  historyContainer: {
    paddingTop: moderateScale(12),
    gap: moderateScale(12),
  },
  historyEmptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(36),
    paddingBottom: moderateScale(120),
  },
  emptySearchState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(36),
    paddingBottom: moderateScale(48),
  },
  emptySearchIcon: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(22),
    backgroundColor: '#18181C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(18),
  },
  emptySearchTitle: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySearchMessage: {
    color: '#92929A',
    fontSize: moderateScale(13),
    lineHeight: moderateScale(20),
    textAlign: 'center',
    marginTop: moderateScale(8),
  },
  suggestionListContent: {
    gap: moderateScale(8),
    paddingTop: moderateScale(18),
  },
  suggestionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(9),
    borderWidth: 1,
    borderColor: '#343137',
    backgroundColor: '#1B191B',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(14),
  },
  suggestionChipIcon: {
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: moderateScale(13),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(245, 201, 139, 0.1)',
  },
  suggestionChipText: {
    color: '#E7E4E1',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  sectionEyebrow: {
    color: '#92929A',
    fontSize: moderateScale(9),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
  },
  languageSectionHeading: {
    marginTop: moderateScale(20),
    marginBottom: moderateScale(10),
  },
  artistFlatList: {
    paddingHorizontal: moderateScale(20),
    gap: moderateScale(12),
    paddingBottom: moderateScale(2),
  },
  artistExploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(2),
    paddingLeft: moderateScale(10),
    paddingVertical: moderateScale(8),
  },
  artistExploreButtonText: {
    color: '#F5C98B',
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  artistExploreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    paddingTop: moderateScale(8),
    paddingBottom: moderateScale(14),
  },
  artistExploreBackButton: {
    width: moderateScale(40),
    height: moderateScale(48),
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  artistExploreHeading: {
    flex: 1,
  },
  artistExploreSearchButton: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: '#303036',
    backgroundColor: '#18181C',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: moderateScale(8),
  },
  artistExploreSearchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: moderateScale(48),
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    borderRadius: moderateScale(15),
    borderWidth: 1,
    borderColor: '#303036',
    backgroundColor: '#141417',
  },
  artistExploreSearchInput: {
    flex: 1,
    color: ColorList.white,
    marginLeft: moderateScale(10),
    paddingVertical: moderateScale(10),
    fontSize: moderateScale(14),
    fontWeight: '500',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  artistExploreTitle: {
    color: ColorList.white,
    fontSize: moderateScale(27),
    fontWeight: '800',
    marginTop: moderateScale(4),
  },
  artistExploreSubtitle: {
    color: '#92929A',
    fontSize: moderateScale(12),
    marginTop: moderateScale(3),
  },
  artistLanguageFilters: {
    alignItems: 'center',
    gap: moderateScale(8),
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(14),
  },
  artistLanguageFilterScroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  artistLanguageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    borderWidth: 1,
    borderColor: '#303036',
    backgroundColor: '#18181C',
    borderRadius: 999,
    paddingHorizontal: moderateScale(13),
    paddingVertical: moderateScale(9),
  },
  artistLanguageChipSelected: {
    backgroundColor: '#F5C98B',
    borderColor: '#F5C98B',
  },
  artistLanguageChipText: {
    color: '#D3D3D8',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  artistLanguageChipTextSelected: {
    color: '#171717',
  },
  artistLanguageCount: {
    color: '#92929A',
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
  artistLanguageCountSelected: {
    color: '#5A4529',
  },
  artistExploreList: {
    paddingBottom: moderateScale(32),
  },
  artistExploreListHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: moderateScale(4),
    paddingBottom: moderateScale(14),
  },
  artistExploreListTitle: {
    color: ColorList.white,
    fontSize: moderateScale(16),
    fontWeight: '700',
  },
  artistExploreListCount: {
    color: '#92929A',
    fontSize: moderateScale(11),
  },
  artistExploreRow: {
    justifyContent: 'flex-start',
  },
  artistExploreCard: {
    alignItems: 'center',
  },
  artistExploreImage: {
    width: moderateScale(76),
    height: moderateScale(76),
    borderRadius: moderateScale(38),
    borderWidth: moderateScale(2),
    borderColor: '#29292F',
    marginBottom: moderateScale(8),
  },
  artistExploreName: {
    minHeight: moderateScale(30),
    color: ColorList.white,
    fontSize: moderateScale(11),
    fontWeight: '600',
    textAlign: 'center',
  },
  artistExploreEmpty: {
    color: '#92929A',
    fontSize: moderateScale(13),
    textAlign: 'center',
    paddingHorizontal: moderateScale(24),
    paddingTop: moderateScale(32),
    width: '100%',
  },
  artistExploreLanguage: {
    maxWidth: '100%',
    color: '#92929A',
    fontSize: moderateScale(9),
    textAlign: 'center',
    marginTop: moderateScale(3),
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
  resultTabControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    paddingRight: moderateScale(16),
    maxWidth: '40%',
    flexShrink: 1,
  },
  resultTabArrow: {
    padding: moderateScale(4),
  },
  resultTabCard: {
    minWidth: 0,
  },
  resultsHeading: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: moderateScale(16),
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
    fontSize: moderateScale(18),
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
