import { View, Text } from 'react-native';
import React from 'react';
import LayoutScreen from '../../common/LayoutScreen';
import FastImage from '@d11/react-native-fast-image';
import AuthenticateBtn from '../../common/AuthenticateBtn';
import { DevicePhoneMobileIcon } from 'react-native-heroicons/solid';
import GoogleIcon from '../../assets/vectorImages/GoogleIcon';
import { ScreenNames } from '../../common/ScreenNames';
import styles from '../../styles/LoginScreen.styles';
import { useGoogleAuth } from '../../hooks/useGoogleAuth';

const LoginScreen = ({ navigation }: { navigation: any }) => {
  const { loginWithGoogle, loadingData } = useGoogleAuth(navigation);

  return (
    <LayoutScreen>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <FastImage
              source={require('../../assets/images/app_icon_no_bg.png')}
              style={styles.appIcon}
            />
            <Text style={styles.appName}>Vibe</Text>
          </View>
          <Text style={styles.title}>{'TUNE IN \nTOGETHER'}</Text>
        </View>

        <FastImage
          style={styles.blobImage as any}
          source={require('../../assets/gifs/blob_image.gif')}
        />

        <View style={styles.signinContainer}>
          <AuthenticateBtn
            Icon={DevicePhoneMobileIcon}
            label="Phone"
            onPress={() => navigation.navigate(ScreenNames.PhoneLoginScreen)}
            disabled={loadingData.isLoading}
            showLoaderFor={loadingData.dataFor}
          />

          <AuthenticateBtn
            Icon={GoogleIcon}
            label="Google"
            onPress={loginWithGoogle}
            disabled={loadingData.isLoading}
            showLoaderFor={loadingData.dataFor}
          />
        </View>
      </View>
    </LayoutScreen>
  );
};

export default LoginScreen;
