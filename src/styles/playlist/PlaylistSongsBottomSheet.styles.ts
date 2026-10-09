import { StyleSheet } from 'react-native';
import { ColorList } from '../../constants/colors';
import { moderateScale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  sheetHeader: {
    flex: 1,
    paddingHorizontal: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: moderateScale(10)
  },
  sheetTitle: {
    color: ColorList.white,
    fontSize: moderateScale(18),
    fontWeight: '700',
  },
  sheetSubtitle: {
    padding: moderateScale(3),
    backgroundColor: '#27272A',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
    borderRadius: moderateScale(12),
    color: '#A1A1AA',
    fontSize: moderateScale(10),
  },
  contentWrapper: {
    paddingVertical: moderateScale(8),
  },
  bottomSheetBackground: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  bottomSheetHandle: {
    backgroundColor: '#666',
    width: moderateScale(40),
    height: moderateScale(4),
  },
  bottomSheet: {
    zIndex: 100,
    elevation: 100,
  },
  loadingContainer: {
    flex: 1,
    minHeight: moderateScale(100),
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    padding: moderateScale(8),
    marginRight: moderateScale(16),
    borderRadius: 999,
    backgroundColor: ColorList.gray3,
  },
});
