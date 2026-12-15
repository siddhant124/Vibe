import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { moderateScale } from 'react-native-size-matters';
import { styles as libStyles } from '../../../../styles/LibraryScreen.styles';
import { useLibraryStore, SavedAlbumItem } from '../../../../zustand/libraryStore';
import { getSongArtworkUrl } from '../../../../utils/Utility';
import { ScreenNames } from '../../../../common/ScreenNames';
import { useTabBarScroll } from '../../../../hooks/useTabBarScroll';
import { ColorList } from '../../../../constants/colors';

const localStyles = StyleSheet.create({
  listContent: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(150),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: moderateScale(16),
  },
  card: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#222',
  },
  meta: {
    padding: moderateScale(10),
    gap: moderateScale(3),
  },
  title: {
    color: ColorList.white,
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  artist: {
    color: '#A59E9B',
    fontSize: moderateScale(11),
  },
  sub: {
    color: '#F5C98B',
    fontSize: moderateScale(9.5),
    fontWeight: '700',
    marginTop: moderateScale(2),
  },
});

const AlbumsPage = () => {
  const navigation = useNavigation<any>();
  const onScroll = useTabBarScroll();
  const likedAlbums = useLibraryStore(state => state.likedAlbums);

  if (likedAlbums.length === 0) {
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
        <Text style={libStyles.emptyTitle}>No albums saved</Text>
        <Text style={libStyles.emptySubtitle}>
          Tap the heart on any album to keep your favorites right here.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={likedAlbums}
      numColumns={2}
      keyExtractor={(item: SavedAlbumItem) => item.id}
      onScroll={onScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={localStyles.columnWrapper}
      contentContainerStyle={localStyles.listContent}
      renderItem={({ item }) => (
        <Pressable
          onPress={() =>
            navigation.navigate(ScreenNames.AlbumDetailsScreen, {
              albumId: item.id,
            })
          }
          style={({ pressed }) => [
            localStyles.card,
            pressed && { opacity: 0.8 },
          ]}
        >
          <FastImage
            source={{ uri: getSongArtworkUrl(item.image) }}
            style={localStyles.cover}
            resizeMode="cover"
          />
          <View style={localStyles.meta}>
            <Text numberOfLines={1} style={localStyles.title}>
              {item.name}
            </Text>
            <Text numberOfLines={1} style={localStyles.artist}>
              {item.artists}
            </Text>
            {(item.year || item.songCount) && (
              <Text style={localStyles.sub}>
                {[
                  item.year,
                  item.songCount ? `${item.songCount} tracks` : '',
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
            )}
          </View>
        </Pressable>
      )}
    />
  );
};

export default AlbumsPage;
