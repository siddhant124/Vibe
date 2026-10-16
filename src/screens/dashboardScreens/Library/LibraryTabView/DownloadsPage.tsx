import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { View, Text } from 'react-native';
import React from 'react';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../../../../styles/LibraryScreen.styles';

const DownloadsPage = () => {
  return (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIconWrap}>
        <FastImage
          source={require('../../../../assets/images/app_icon_no_bg.png')}
          style={{ width: moderateScale(42), height: moderateScale(42), opacity: 0.9 } as any}
        />
      </View>
      <Text style={styles.emptyTitle}>No downloads yet</Text>
      <Text style={styles.emptySubtitle}>
        Download tracks for offline listening and keep them here.
      </Text>
    </View>
  );
};

export default DownloadsPage;
