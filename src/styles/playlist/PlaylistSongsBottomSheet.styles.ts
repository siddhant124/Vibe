import { StyleSheet } from 'react-native';
import { ColorList } from '../../constants/colors';

export const styles = StyleSheet.create({
  sheetHeader: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
  },
  sheetTitle: {
    color: ColorList.white,
    fontSize: 18,
    fontWeight: '700',
  },
  sheetSubtitle: {
    color: ColorList.gray4,
    fontSize: 13,
    marginTop: 6,
  },
  contentWrapper: {
    paddingVertical: 8,
  },
  rbSheetWrapper: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  rbSheetContainer: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'visible',
  },
  rbSheetDraggableIcon: {
    backgroundColor: '#666',
    width: 40,
    height: 4,
  },
  closeButtonContainer: {
    position: 'absolute',
    top: -50,
    alignSelf: 'flex-end',
    right: 16,
    gap: 10,
  },
  closeButton: {
    padding: 8,
    alignSelf: 'center',
    borderRadius: 999,
    backgroundColor: ColorList.gray3,
  },
});
