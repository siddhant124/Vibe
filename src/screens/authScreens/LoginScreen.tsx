import { View, Text } from 'react-native';
import React, { useState } from 'react';
import LayoutScreen from '../../common/LayoutScreen';
import FastImage from '@d11/react-native-fast-image';
import AuthenticateBtn from '../../common/AuthenticateBtn';
import { DevicePhoneMobileIcon } from 'react-native-heroicons/solid';
import GoogleIcon from '../../assets/vectorImages/GoogleIcon';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  signInWithCredential,
  getAuth,
} from '@react-native-firebase/auth';
import { ScreenNames } from '../../common/ScreenNames';
import styles from '../../styles/LoginScreen.styles';
import {
  LoadingData,
  LoadingDataFor,
} from '../../type/authentication/authTypes';

const LoginScreen = ({ navigation }: { navigation: any }) => {
  const [loadingData, setLoadingData] = useState<LoadingData>({
    isLoading: false,
    dataFor: LoadingDataFor.PHONE,
  });

  const handleGoogleLogin = async () => {
    try {
      setLoadingData({
        isLoading: true,
        dataFor: LoadingDataFor.GOOGLE,
      });
      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      // Get the user's ID token
      const signInResult = await GoogleSignin.signIn();
      const idToken = signInResult.data?.idToken;

      if (!idToken) {
        throw new Error('No ID token found');
      }

      // Create a Google credential with the token
      const googleCredential = GoogleAuthProvider.credential(idToken);

      // Sign in with Firebase
      const googleCreds = await signInWithCredential(
        getAuth(),
        googleCredential,
      );
      console.log('creds: ', googleCreds);
      navigation.replace(ScreenNames.MainScreen);
      // const { uid, email } = googleCreds.user;
      // const isNewUser = googleCreds.additionalUserInfo?.isNewUser ?? false;

      // let username = '';

      // try {
      //   const userRef = firestore().collection('Users').doc(uid);
      //   const userDoc = await userRef.get();

      //   if (isNewUser) {
      //     // Generate a new 6-digit username for new users
      //     username = generate6DigitFromUID(uid);

      //     await userRef.set(
      //       {
      //         uid,
      //         username,
      //         isNewUser: true,
      //         userEmail: email,
      //         createdAt: firestore.FieldValue.serverTimestamp(),
      //         providerId:
      //           googleCreds.additionalUserInfo?.providerId ?? 'google.com',
      //         phoneNumber: '',
      //       },
      //       { merge: true }, // prevent overwriting if the doc exists
      //     );
      //   } else {
      //     // Existing user: fetch existing username
      //     username = userDoc.data()?.username ?? '';

      //     // Only update if we have a username, otherwise generate one
      //     if (!username) {
      //       username = generate6DigitFromUID(uid);
      //       console.warn(
      //         'No username found for existing user, generating new one:',
      //         username,
      //       );
      //     }

      //     await userRef.set(
      //       {
      //         uid,
      //         username: username,
      //         userEmail: email,
      //         providerId:
      //           googleCreds.additionalUserInfo?.providerId ?? 'google.com',
      //         phoneNumber: '',
      //         isNewUser: false,
      //       },
      //       { merge: true },
      //     );
      //   }
      // } catch (error) {
      //   console.error('Error saving user data to Firestore:', error);

      //   // Provide fallback username if Firestore operation failed
      //   if (!username) {
      //     username = generate6DigitFromUID(uid);
      //     console.warn('Firestore failed, using fallback username:', username);
      //   }

      //   // Log specific error types for better debugging
      //   const errorWithCode = error as { code?: string };
      //   if (errorWithCode.code === 'firestore/permission-denied') {
      //     console.error('Firestore permission denied - check security rules');
      //   } else if (errorWithCode.code === 'firestore/unavailable') {
      //     console.error('Firestore service unavailable - network issue');
      //   } else if (errorWithCode.code === 'firestore/deadline-exceeded') {
      //     console.error('Firestore operation timed out');
      //   }

      //   // Don't throw the error - let the app continue with fallback data
      //   // The Redux dispatch will still work with the fallback username
      // }
      // // Update Redux
      // dispatch(
      //   addLoggedInUserData({
      //     isNewUser,
      //     username: username,
      //     uid,
      //     providerId: googleCreds.user.providerData[0]?.providerId ?? '',
      //     email,
      //     phoneNumber: '',
      //   }),
      // );

      // Navigate to the main screen
      // navigation.dispatch(
      //   CommonActions.reset({
      //     index: 0,
      //     routes: [{ name: ScreenNames.BottomTabNavigator }],
      //   }),
      // );
    } catch (error) {
      console.log('error while signing in to google', error);
    } finally {
      setLoadingData({
        isLoading: false,
        dataFor: LoadingDataFor.GOOGLE,
      });
    }
  };

  return (
    <LayoutScreen>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <FastImage
              source={require('../../assets/images/app_icon.png')}
              style={styles.appIcon}
            />
            <Text style={styles.appName}>Vibe</Text>
          </View>
          <Text style={styles.title}>{'TUNE IN \nTOGETHER'}</Text>
        </View>

        <FastImage
          style={styles.blobImage}
          source={require('../../assets/gifs/blob_image.gif')}
        />
        {/* User Signin Screen */}
        <View style={styles.signinContainer}>
          <AuthenticateBtn
            Icon={DevicePhoneMobileIcon}
            label="Phone"
            onPress={() => {
              setLoadingData({
                isLoading: true,
                dataFor: LoadingDataFor.PHONE,
              });
              setTimeout(() => {
                console.log('Phone Signin success');
                setLoadingData({
                  isLoading: false,
                  dataFor: LoadingDataFor.PHONE,
                });
              }, 2000);
              //   navigation.navigate(ScreenNames.PhoneAuthentication);
            }}
            disabled={loadingData.isLoading}
            showLoaderFor={loadingData.dataFor}
          />

          <AuthenticateBtn
            Icon={GoogleIcon}
            label="Google"
            onPress={handleGoogleLogin}
            disabled={loadingData.isLoading}
            showLoaderFor={loadingData.dataFor}
          />
        </View>
      </View>
    </LayoutScreen>
  );
};

export default LoginScreen;
