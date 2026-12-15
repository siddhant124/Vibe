import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { moderateScale } from 'react-native-size-matters';
import { CheckBadgeIcon, ChevronRightIcon } from 'react-native-heroicons/solid';
import { styles as libStyles } from '../../../../styles/LibraryScreen.styles';
import {
  FollowedArtistItem,
  useLibraryStore,
} from '../../../../zustand/libraryStore';
import { formatCompactNumber, getSongArtworkUrl } from '../../../../utils/Utility';
import { ScreenNames } from '../../../../common/ScreenNames';
import { useTabBarScroll } from '../../../../hooks/useTabBarScroll';
import { ColorList } from '../../../../constants/colors';

const localStyles = StyleSheet.create({
  listContent: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(150),
    gap: moderateScale(10),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(10),
    borderRadius: moderateScale(16),
    backgroundColor: 'rgba(255,255,255,0.045)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: moderateScale(12),
  },
  avatarFrame: {
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: 999,
    padding: moderateScale(2),
    borderWidth: 1.5,
    borderColor: 'rgba(245, 201, 139, 0.55)',
    backgroundColor: '#1E1C20',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
  info: {
    flex: 1,
    gap: moderateScale(3),
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
  },
  name: {
    color: ColorList.white,
    fontSize: moderateScale(14.5),
    fontWeight: '700',
    flexShrink: 1,
  },
  sub: {
    color: '#A59E9B',
    fontSize: moderateScale(11),
  },
});

const ArtistsPage = () => {
  const navigation = useNavigation<any>();
  const onScroll = useTabBarScroll();
  const followedArtists = useLibraryStore(state => state.followedArtists);

  if (followedArtists.length === 0) {
    return (
      <View style={libStyles.emptyCard}>
        <View style={libStyles.emptyIconWrap}>
          <FastImage
            source={require('../../../../assets/images/app_icon_no_bg.png')}
            style={{
              width: moderateScale(42),
              height: moderateScale(42),
              opacity: 0.9,
            } as any}
          />
        </View>
        <Text style={libStyles.emptyTitle}>Follow your favorites</Text>
        <Text style={libStyles.emptySubtitle}>
          Artists you follow will appear here for instant access to their music.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={followedArtists}
      keyExtractor={(item: FollowedArtistItem) => item.id}
      onScroll={onScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={localStyles.listContent}
      renderItem={({ item }) => {
        const uri = getSongArtworkUrl(item.image);
        return (
          <Pressable
            onPress={() =>
              navigation.navigate(ScreenNames.ArtistDetailsScreen, {
                artistId: item.id,
                artistName: item.name,
                artistImage: uri,
              })
            }
            style={({ pressed }) => [
              localStyles.card,
              pressed && { opacity: 0.8 },
            ]}
          >
            <View style={localStyles.avatarFrame}>
              <FastImage source={{ uri }} style={localStyles.avatar} />
            </View>
            <View style={localStyles.info}>
              <View style={localStyles.nameRow}>
                <Text numberOfLines={1} style={localStyles.name}>
                  {item.name}
                </Text>
                {item.isVerified && (
                  <CheckBadgeIcon size={moderateScale(15)} color="#7EE7FA" />
                )}
              </View>
              <Text numberOfLines={1} style={localStyles.sub}>
                {item.followerCount != null
                  ? `${formatCompactNumber(item.followerCount)} listeners`
                  : item.role || 'Artist'}
              </Text>
            </View>
            <ChevronRightIcon size={moderateScale(18)} color="#9A9497" />
          </Pressable>
        );
      }}
    />
  );
};

export default ArtistsPage;
