import { useState } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth, { GoogleAuthProvider } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { CommonActions } from '@react-navigation/native';
import { useUserStore } from '../zustand/userData';
import { generate6DigitFromUID } from '../utils/Utility';
import { ScreenNames } from '../common/ScreenNames';
import { LoadingData, LoadingDataFor } from '../type/authentication/authTypes';

export const useGoogleAuth = (navigation: any) => {
  const { setUser } = useUserStore();

  const [loadingData, setLoadingData] = useState<LoadingData>({
    isLoading: false,
    dataFor: LoadingDataFor.GOOGLE,
  });

  const loginWithGoogle = async () => {
    try {
      setLoadingData({
        isLoading: true,
        dataFor: LoadingDataFor.GOOGLE,
      });

      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const signInResult = await GoogleSignin.signIn();
      const idToken = signInResult.data?.idToken;

      if (!idToken) {
        throw new Error('No ID token returned from Google');
      }

      const credential = GoogleAuthProvider.credential(idToken);
      const result = await auth().signInWithCredential(credential);

      console.log('resssssppp: ', result);

      const user = result.user;
      const provider = user.providerData?.[0];
      const isNewUser = result.additionalUserInfo?.isNewUser ?? false;

      const userDetails = firestore().collection('Users').doc(user.uid);
      const userDoc = await userDetails.get();

      const fallbackUsername = generate6DigitFromUID(user.uid);
      const username = isNewUser
        ? fallbackUsername
        : userDoc.data()?.username ?? fallbackUsername;

      await userDetails.set(
        {
          userID: user.uid,
          username,
          isNewUser,
          email: provider?.email ?? '',
          createdAt: isNewUser
            ? firestore.FieldValue.serverTimestamp()
            : userDoc.data()?.createdAt ??
              firestore.FieldValue.serverTimestamp(),
          providerId: 'google',
          phoneNumber: '',
          profilePic: provider?.photoURL ?? '',
          displayName: provider?.displayName ?? '',
        },
        { merge: true },
      );

      setUser({
        userID: user.uid,
        username,
        isNewUser,
        email: provider?.email ?? '',
        providerId: 'google',
        phoneNumber: '',
        profilePic: provider?.photoURL ?? '',
        displayName: provider?.displayName ?? '',
        createdAt: isNewUser
          ? firestore.FieldValue.serverTimestamp()
          : userDoc.data()?.createdAt ?? firestore.FieldValue.serverTimestamp(),
      });

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: ScreenNames.DashboardBottomTabNavigaror }],
        }),
      );
    } catch (error) {
      console.log('Google login failed:', error);
    } finally {
      setLoadingData({
        isLoading: false,
        dataFor: LoadingDataFor.GOOGLE,
      });
    }
  };

  return {
    loginWithGoogle,
    loadingData,
    isLoading: loadingData.isLoading,
  };
};
