import { StyleSheet } from 'react-native';
import { ColorList } from '../../../../constants/colors';

export const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    marginTop: 20,
  },
  deleteToolbar: {
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingLeft: 10,
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  deleteToolbarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  deleteCountText: {
    color: ColorList.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  deleteIconContainer: {
    marginLeft: 12,
  },
  pressableIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxImage: {
    tintColor: 'black',
  },
  checkboxIcon: {
    borderColor: 'red',
    marginLeft: 8,
  },
  checkboxInnerIcon: {
    borderWidth: 2,
  },
});
