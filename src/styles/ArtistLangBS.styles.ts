import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';

export const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: ColorList.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  topGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(12),
  },
  songCard: {
    flex: 1,
    marginHorizontal: moderateScale(4),
    alignItems: 'center',
  },
  songTitle: {
    color: ColorList.white,
    fontSize: moderateScale(14),
    fontWeight: '600',
    marginTop: moderateScale(6),
    textAlign: 'center',
  },
  sectionTitle: {
    marginTop: 28,
    marginBottom: 12,
    fontSize: 18,
    fontWeight: 'bold',
    color: ColorList.white,
  },
  listItem: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: ColorList.gray1,
  },
  listImage: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: 12,
  },
  listTitle: {
    color: ColorList.white,
    fontSize: 16,
    fontWeight: '600',
  },
  listLang: {
    color: ColorList.gray8,
    fontSize: 12,
    marginTop: 4,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadMoreButton: {
    alignContent: 'center',
    justifyContent: 'center',
    padding: 8,
    backgroundColor: ColorList.black,
    borderColor: ColorList.white,
    borderWidth: 1,
    alignSelf: 'center',
    borderRadius: 16,
    marginBottom: 20,
  },
  loadMoreText: {
    color: ColorList.white,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  mainContainer: {
    flex: 1,
  },
  artistImageContainer: {
    flexDirection: 'row',
    paddingBottom: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  artistImage: {
    borderRadius: 999,
    width: moderateScale(35),
    height: moderateScale(35),
    borderColor: ColorList.white,
    borderWidth: 1,
    alignSelf: 'center',
    marginLeft: moderateScale(16),
  },
  artistTitle: {
    fontWeight: '700',
    color: ColorList.white,
    marginLeft: moderateScale(10),
    textAlign: 'center',
    fontSize: moderateScale(20),
  },
  languageTitle: {
    fontSize: moderateScale(20),
    fontWeight: '700',
    paddingHorizontal: moderateScale(8),
    color: ColorList.white,
    paddingVertical: moderateScale(12),
  },
  flatListContent: {
    gap: moderateScale(20),
    paddingBottom: moderateScale(16),
  },
  headerContainer: {
    paddingHorizontal: 16,
  },
  songItemContainer: {
    flexDirection: 'row',
    paddingHorizontal: moderateScale(20),
    gap: moderateScale(5),
  },
  songImageBanner: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 14,
    borderColor: ColorList.white,
    borderWidth: 1,
  },
  songImage: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(8),
    marginRight: moderateScale(12),
    borderWidth: 1,
    borderColor: ColorList.gray2,
  },
  songTextContainer: {
    flex: 1,
    gap: moderateScale(2),
  },
  songName: {
    color: ColorList.white,
    fontSize: moderateScale(16),
    fontWeight: '500',
    width: '95%',
  },
  songArtist: {
    color: ColorList.white,
    fontSize: moderateScale(14),
    opacity: 0.7,
    width: '90%',
  },
});
