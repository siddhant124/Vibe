import { StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';
import { WIDTH } from '../constants/constantValues';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  greeting: {
    marginHorizontal: 16,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  greetingSub: {
    color: '#9A9A9A',
    fontSize: 20,
  },
  greetingMain: {
    color: ColorList.white,
    fontWeight: 'ultralight',
    fontSize: 30,
  },
  sectionHeader: {
    marginBottom: 15,
    marginHorizontal: 16,
    flexDirection: 'row',
    gap: 10,
  },
  sectionTitle: {
    color: ColorList.white,
    fontWeight: 'bold',
    fontSize: 20,
  },

  titleText: {
    color: ColorList.white,
    fontWeight: '600',
  },

  card: {
    width: WIDTH * 0.95,
    marginHorizontal: WIDTH * 0.03,
    height: 200,
    borderRadius: 16,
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
    paddingLeft: 10,
    paddingRight: 20,
    paddingVertical: 12,
    borderWidth: 0.5,
    borderColor: ColorList.gray6,
    borderRadius: 15,
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  songTitle: {
    color: ColorList.white,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },

  artistText: {
    color: '#CFCFCF',
    fontSize: 13,
    marginTop: 2,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  metaText: {
    color: '#9E9E9E',
    fontSize: 12,
  },

  metaDot: {
    color: '#9E9E9E',
    marginHorizontal: 6,
  },

  explicitBadge: {
    backgroundColor: '#B3B3B3',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },

  explicitText: {
    color: ColorList.black,
    fontSize: 10,
    fontWeight: '700',
  },
});
