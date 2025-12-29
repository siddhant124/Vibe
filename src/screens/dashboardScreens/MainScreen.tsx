/* eslint-disable react-native/no-inline-styles */
import { View, Text, Pressable } from 'react-native';
import React from 'react';
import { ColorList } from '../../constants/colors';
import LayoutScreen from '../../common/LayoutScreen';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { CommonActions } from '@react-navigation/native';
import { ScreenNames } from '../../common/ScreenNames';
import { useUserStore } from '../../zustand/useUserData';

const MainScreen = ({ navigation }: { navigation: any }) => {
  const auth = getAuth();
  const { user } = useUserStore();

  const handleUserSignOut = async () => {
    try {
      // Only revoke Google access if user signed in with Google
      if (auth.currentUser?.providerData[0]?.providerId === 'google.com') {
        await GoogleSignin.revokeAccess();
      }
    } catch (error) {
      console.log('Error revoking Google access:', error);
    }

    await signOut(auth)
      .then(() => {
        console.log('signout successful');
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: ScreenNames.LoginScreen }],
          }),
        );
      })
      .catch((error: any) => {
        console.log('Error while logging out: ', error);
      });
  };

  return (
    <LayoutScreen>
      <View
        style={{
          flex: 1,
        }}
      >
        <Text
          style={{
            color: ColorList.white,
          }}
        >
          Logout here
        </Text>
        <Pressable
          onPress={handleUserSignOut}
          style={({ pressed }) => ({
            alignItems: 'center',
            backgroundColor: ColorList.white,
            borderRadius: 10,
            alignSelf: 'center',
            paddingHorizontal: 16,
            paddingVertical: 12,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          })}
        >
          <Text
            style={{
              color: ColorList.black,
              fontWeight: 'bold',
            }}
          >
            SignOut
          </Text>
        </Pressable>

        <Text
          style={{
            color: ColorList.white,
          }}
        >
          {JSON.stringify(user)}
        </Text>
      </View>
    </LayoutScreen>
  );
};

export default MainScreen;
