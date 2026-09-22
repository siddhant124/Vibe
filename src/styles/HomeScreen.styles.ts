import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import { WIDTH } from '../constants/constantValues';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  greeting: {
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(20),
    flexWrap: 'wrap',
  },
  greetingSub: {
    color: '#9A9A9A',
    fontSize: moderateScale(20),
  },
  greetingMain: {
    color: ColorList.white,
    fontWeight: 'ultralight',
    fontSize: moderateScale(30),
  },
  sectionHeader: {
    marginBottom: moderateScale(15),
    marginHorizontal: moderateScale(16),
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  sectionTitle: {
    color: ColorList.white,
    fontWeight: 'bold',
    fontSize: moderateScale(20),
  },

  titleText: {
    color: ColorList.white,
    fontWeight: '600',
  },

  card: {
    width: moderateScale(WIDTH * 0.95),
    marginHorizontal: moderateScale(WIDTH * 0.03),
    height: moderateScale(180),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: ColorList.gray4,
    overflow: 'hidden',
    backgroundColor: ColorList.black,
  },

  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  bottomContent: {
    backgroundColor: 'rgba(0,0,0,0.85)',
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(20),
    paddingVertical: moderateScale(12),
    borderWidth: 0.5,
    borderColor: ColorList.gray6,
    borderRadius: moderateScale(15),
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  songTitle: {
    color: ColorList.white,
    fontSize: moderateScale(16),
    fontWeight: '700',
    flex: 1,
    marginRight: moderateScale(8),
  },

  artistText: {
    color: '#CFCFCF',
    fontSize: moderateScale(13),
    marginTop: moderateScale(2),
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(6),
  },

  metaText: {
    color: '#9E9E9E',
    fontSize: moderateScale(12),
  },

  metaDot: {
    color: '#9E9E9E',
    marginHorizontal: moderateScale(6),
  },

  explicitBadge: {
    backgroundColor: '#B3B3B3',
    borderRadius: moderateScale(4),
    paddingHorizontal: moderateScale(5),
    paddingVertical: moderateScale(2),
  },

  explicitText: {
    color: ColorList.black,
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
});
