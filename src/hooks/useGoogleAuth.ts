import { useState } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  getAuth,
  signInWithCredential,
  GoogleAuthProvider,
} from '@react-native-firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';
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

      const authInstance = getAuth();
      const credential = GoogleAuthProvider.credential(idToken);
      const result = await signInWithCredential(authInstance, credential);

      const user = result.user;
      const provider = user.providerData?.[0];
      const isNewUser = result.additionalUserInfo?.isNewUser ?? false;

      const db = getFirestore();
      const userDetails = doc(db, 'Users', user.uid);
      const userDoc = await getDoc(userDetails);

      const fallbackUsername = generate6DigitFromUID(user.uid);
      const username = isNewUser
        ? fallbackUsername
        : userDoc.data()?.username ?? fallbackUsername;

      await setDoc(
        userDetails,
        {
          userID: user.uid,
          username,
          isNewUser,
          email: provider?.email ?? '',
          createdAt: isNewUser
            ? serverTimestamp()
            : userDoc.data()?.createdAt ?? serverTimestamp(),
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
          ? serverTimestamp()
          : userDoc.data()?.createdAt ?? serverTimestamp(),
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
