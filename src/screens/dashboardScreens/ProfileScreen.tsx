import {
  View,
  Text,
  useWindowDimensions,
  ScrollView,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import LayoutScreen from '../../common/LayoutScreen';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { CommonActions } from '@react-navigation/native';
import { ScreenNames } from '../../common/ScreenNames';
import { useUserStore } from '../../zustand/useUserData';
import FastImage from '@d11/react-native-fast-image';
import {
  PencilSquareIcon,
  BellIcon,
  Cog6ToothIcon,
  ArrowRightStartOnRectangleIcon,
  CameraIcon,
} from 'react-native-heroicons/outline';
import AlbumsPage from './profilePagerView/AlbumsPage';
import ArtistsPage from './profilePagerView/ArtistsPage';
import DownloadsPage from './profilePagerView/DownloadsPage';
import HistoryPage from './profilePagerView/HistoryPage';
import LikedSongsPage from './profilePagerView/LikedSongsPage';
import { TabView, SceneMap } from 'react-native-tab-view';
import { styles } from '../../styles/ProfileScreen.style';
import { ErrorModal } from '../../common/ErrorModal';
import { ColorList } from '../../constants/colors';
import UserProfileInfo from '../../common/UserProfileInfo';

const renderScene = SceneMap({
  liked: LikedSongsPage,
  albums: AlbumsPage,
  artists: ArtistsPage,
  downloads: DownloadsPage,
  history: HistoryPage,
});

const routes = [
  { key: 'liked', title: 'Liked Songs' },
  { key: 'albums', title: 'Albums' },
  { key: 'artists', title: 'Artists' },
  { key: 'downloads', title: 'Downloads' },
  { key: 'history', title: 'History' },
];

const ProfileScreen = ({ navigation }: { navigation: any }) => {
  const auth = getAuth();
  const { user } = useUserStore();

  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);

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
      <View style={styles.flexOne}>
        {/* Header section edit profile, notificatoin and settings */}
        <View style={styles.profileHeader}>
          <PencilSquareIcon color={ColorList.white} size={25} />
          <BellIcon color={ColorList.white} size={25} />
          <Cog6ToothIcon color={ColorList.white} size={25} />
          <ArrowRightStartOnRectangleIcon
            onPress={() => setIsSignOutModalVisible(true)}
            color={ColorList.white}
            size={28}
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
              source={require('../../assets/images/user_profile_default.png')}
              style={styles.profileIcon}
            />
          )}

          <View style={styles.cameraIcon}>
            <CameraIcon color={ColorList.white} size={20} />
          </View>
          <Text style={styles.bioTextStyle}>
            Their is so much noise outside so plug in your earphone🎧
          </Text>
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <UserProfileInfo
            label="Name"
            value={
              user?.displayName === ''
                ? user?.username ?? 'NA'
                : user?.displayName ?? 'NA'
            }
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

        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabContainer}
          >
            {routes.map((route, i) => (
              <Pressable
                key={route.key}
                style={({ pressed }) => [
                  styles.tab,
                  index === i && styles.activeTab,
                  { transform: [{ scale: pressed ? 0.9 : 1 }] },
                ]}
                onPress={() => setIndex(i)}
              >
                <Text
                  style={[styles.tabText, index === i && styles.activeTabText]}
                >
                  {route.title}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          lazy
          lazyPreloadDistance={0}
          renderLazyPlaceholder={() => <View />}
          renderTabBar={() => null}
        />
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
