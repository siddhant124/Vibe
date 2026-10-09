import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { ColorList } from '../constants/colors';
import { WIDTH } from '../constants/constantValues';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorList.bg,
  },
  heroGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: moderateScale(260),
  },
  greeting: {
    paddingHorizontal: moderateScale(18),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(22),
  },
  greetingCopy: {
    flex: 1,
  },
  greetingEyebrow: {
    color: '#F3A36B',
    fontSize: moderateScale(8),
    fontWeight: '800',
    letterSpacing: moderateScale(1.8),
    marginBottom: moderateScale(7),
  },
  greetingTitle: {
    color: ColorList.white,
    fontSize: moderateScale(26),
    fontWeight: '800',
    letterSpacing: 0,
  },
  greetingCaption: {
    color: '#B8A9A2',
    fontSize: moderateScale(11),
    marginTop: moderateScale(6),
  },
  greetingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingTopContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingAppIcon: {
    width: moderateScale(30),
    height: moderateScale(30),
    opacity: 0.9,
    marginRight: moderateScale(12),
  },
  profileButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: moderateScale(4) },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  profileHighlight: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: moderateScale(20),
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  featuredHeader: {
    marginHorizontal: moderateScale(18),
    marginBottom: moderateScale(13),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  featuredEyebrow: {
    color: '#9D8D85',
    fontSize: moderateScale(8),
    fontWeight: '700',
    letterSpacing: moderateScale(1.3),
    marginBottom: moderateScale(5),
  },
  featuredTitle: {
    color: ColorList.white,
    fontSize: moderateScale(21),
    fontWeight: '800',
  },
  featuredCount: {
    color: '#F3A36B',
    fontSize: moderateScale(8),
    fontWeight: '800',
    letterSpacing: moderateScale(1),
    paddingBottom: moderateScale(3),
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
    fontSize: moderateScale(18),
  },

  titleText: {
    color: ColorList.white,
    fontWeight: '600',
  },

  card: {
    width: WIDTH * 0.9,
    marginHorizontal: WIDTH * 0.05,
    height: moderateScale(218),
    borderRadius: moderateScale(22),
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.16)',
    overflow: 'hidden',
    backgroundColor: '#1A1516',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: moderateScale(10) },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
  },

  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  bottomContent: {
    backgroundColor: 'rgba(8,7,8,0.88)',
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScale(14),
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  songTitle: {
    color: ColorList.white,
    fontSize: moderateScale(15),
    fontWeight: '800',
    flex: 1,
    marginRight: moderateScale(8),
  },

  artistText: {
    color: '#D1C4BD',
    fontSize: moderateScale(11),
    marginTop: moderateScale(2),
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(6),
  },

  metaText: {
    color: '#9E918B',
    fontSize: moderateScale(10),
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
    fontSize: moderateScale(8),
    fontWeight: '700',
  },

  songCard: {
    width: moderateScale(120),
    gap: moderateScale(7),
  },
  albumArt: {
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: '#1A1718',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: moderateScale(7) },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  songName: {
    color: '#F7F2EF',
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  songArtist: {
    color: '#958983',
    fontSize: moderateScale(9),
  },
  newReleaseSection: {
    gap: moderateScale(13),
  },
  newReleaseHeader: {
    paddingHorizontal: moderateScale(18),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newReleaseEyebrow: {
    color: '#8F8986',
    fontSize: moderateScale(8),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
    marginBottom: moderateScale(3),
  },
  newReleaseTitle: {
    color: ColorList.white,
    fontSize: moderateScale(19),
    fontWeight: '700',
  },
  newReleaseSeeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(2),
    paddingVertical: moderateScale(8),
    paddingLeft: moderateScale(8),
  },
  newReleaseLoading: {
    height: moderateScale(180),
    alignItems: 'center',
    justifyContent: 'center',
  },
    list: {
    paddingHorizontal: moderateScale(18),
    gap: moderateScale(14),
  },
});
