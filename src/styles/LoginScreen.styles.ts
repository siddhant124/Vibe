import { StyleSheet } from 'react-native';
import { ColorList } from '../constants/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 16,
    backgroundColor: ColorList.black,
    justifyContent: 'space-between',
  },
  header: {
    gap: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  appIcon: {
    height: 50,
    width: 50,
    borderRadius: 999,
  },
  appName: {
    fontSize: 26,
    color: ColorList.white,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 45,
    color: ColorList.white,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  blobImage: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  signinContainer: {
    width: '100%',
    gap: 16,
    paddingBottom: 30,
  },
});

export default styles;
