/* eslint-disable react-native/no-inline-styles */
import { Text, View } from 'react-native';
import React, { useState } from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { CommonActions } from '@react-navigation/native';
import { ScreenNames } from '../../../common/ScreenNames';
import { useUserStore } from '../../../zustand/userData';
import FastImage from '@d11/react-native-fast-image';
import {
  PencilSquareIcon,
  BellIcon,
  Cog6ToothIcon,
  ArrowRightStartOnRectangleIcon,
  CameraIcon,
} from 'react-native-heroicons/outline';
import { styles } from '../../../styles/ProfileScreen.style';
import { ErrorModal } from '../../../common/CustomModal';
import { ColorList } from '../../../constants/colors';
import UserProfileInfo from '../../../common/UserProfileInfo';
import { usePlayerStore } from '../../../zustand/playerStore';
import TrackPlayer from 'react-native-track-player';

const ProfileScreen = ({ navigation }: { navigation: any }) => {
  const auth = getAuth();
  const { user, clearUser } = useUserStore();
  const { clearAllData } = usePlayerStore();

  const [isSignOutModalVisible, setIsSignOutModalVisible] = useState(false);

  const handleUserSignOut = async () => {
    try {
      // Only revoke Google access if user signed in with Google
      if (user?.providerId === 'google') {
        await GoogleSignin.revokeAccess();
      }
    } catch (error) {
      console.log('Error revoking Google access:', error);
    }

    await signOut(auth)
      .then(async () => {
        console.log('signout successful');
        clearAllData();
        await TrackPlayer.reset();
        clearUser();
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
      <View style={styles.flexOne}>
        {/* Header section edit profile, notificatoin and settings */}
        <View style={styles.profileHeader}>
          <PencilSquareIcon color={ColorList.white} size={25} />
          <BellIcon color={ColorList.white} size={25} />
          <Cog6ToothIcon color={ColorList.white} size={25} />
          <ArrowRightStartOnRectangleIcon
            onPress={() => setIsSignOutModalVisible(true)}
            color={ColorList.white}
            size={25}
          />
        </View>

        {/* User profile and bio */}
        <View style={styles.userProfileView}>
          {user?.profilePic ? (
            <FastImage
              source={{ uri: user.profilePic }}
              style={styles.profileIcon}
            />
          ) : (
            <FastImage
              source={require('../../../assets/images/user_profile_default.png')}
              style={styles.profileIcon}
            />
          )}

          <View style={styles.cameraIcon}>
            <CameraIcon color={ColorList.white} size={30} />
          </View>
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <Text
            style={{
              fontSize: 16,
              color: ColorList.white,
              fontWeight: 'semibold',
              textAlign: 'center',
            }}
          >
            {user?.username}
          </Text>

          <UserProfileInfo
            label={'Name'}
            value={
              user?.displayName === ''
                ? 'Jhon Doe'
                : user?.displayName ?? 'Jhon Doe'
            }
          />
          <UserProfileInfo
            label={'Bio'}
            value={'Their is so much noise outside so plug in your earphone🎧'}
          />
          <UserProfileInfo
            label={user?.providerId === 'google' ? 'Email' : 'Phone'}
            value={
              user?.providerId === 'google'
                ? user?.email ?? 'NA'
                : user?.phoneNumber.slice(0, 3) +
                  ' ' +
                  user?.phoneNumber.slice(3, 8) +
                  ' ' +
                  user?.phoneNumber.slice(8)
            }
          />
        </View>
      </View>

      <ErrorModal
        visible={isSignOutModalVisible}
        title={'Sign Out'}
        requiredFor="signout"
        positiveCTATitle={'Sign Out'}
        message={'Are you sure you want to Sign Out?'}
        showNegativeCTA={true}
        negativeCTA={() => setIsSignOutModalVisible(false)}
        positiveCTA={handleUserSignOut}
      />
    </LayoutScreen>
  );
};

export default ProfileScreen;
