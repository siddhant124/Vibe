import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { View, Text } from 'react-native';
import React from 'react';
import FastImage from '@d11/react-native-fast-image';
import { styles } from '../../../../styles/LibraryScreen.styles';

const ArtistsPage = () => {
  return (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIconWrap}>
        <FastImage
          source={require('../../../../assets/images/app_icon_no_bg.png')}
          style={{ width: moderateScale(42), height: moderateScale(42), opacity: 0.9 } as any}
        />
      </View>
      <Text style={styles.emptyTitle}>Follow your favorites</Text>
      <Text style={styles.emptySubtitle}>
        Artists you follow will appear here with their latest drops.
      </Text>
    </View>
  );
};

export default ArtistsPage;
