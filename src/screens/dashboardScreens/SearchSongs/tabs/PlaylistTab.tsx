import { moderateScale } from "react-native-size-matters";
import { Text, FlatList, Pressable, View, StyleSheet } from 'react-native';
import React from 'react';
import { GlobalSearchPlaylistType } from '../../../../type/GlobalSearchRespType';
import FastImage from '@d11/react-native-fast-image';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { ColorList } from '../../../../constants/colors';

const PlaylistTab = ({ data }: { data: GlobalSearchPlaylistType[] }) => {
  if (!data?.length) {
    return <NoSongFoundView title={'No Playlist Found'} />;
  }

  return (
    <FlatList
      nestedScrollEnabled
      data={data}
      style={styles.flatList}
      keyExtractor={item => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.flatListContent}
      columnWrapperStyle={styles.columnWrapper}
      numColumns={2}
      renderItem={({ item }) => (
        <Pressable
          android_ripple={{
            color: 'rgba(255, 255, 255, 0.1)',
            borderless: false,
            radius: 300,
          }}
          style={({ pressed }) => [
            styles.pressableBase,
            pressed && styles.pressablePressed,
          ]}
          onPress={() => {
            console.log('Song pressed:', item.title);
          }}
        >
          <FastImage
            source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
            resizeMode="cover"
            style={styles.playlistImage}
          />

          {/* Content Container */}
          <View style={styles.contentContainer}>
            <Text style={styles.playlistTitle} numberOfLines={2}>
              {item.title.replaceAll('&quot;', '"')}
            </Text>

            <Text style={styles.playlistDescription} numberOfLines={2}>
              {item.description}
            </Text>

            {item.language !== '' && (
              <View style={styles.languageBadge}>
                <Text style={styles.languageText}>
                  {item.language.toUpperCase()}
                </Text>
              </View>
            )}
          </View>
        </Pressable>
      )}
    />
  );
};

export default PlaylistTab;

const styles = StyleSheet.create({
  flatList: {
    paddingHorizontal: moderateScale(16),
  },
  flatListContent: {
    paddingBottom: moderateScale(20),
  },
  columnWrapper: {
    gap: moderateScale(12),
    justifyContent: 'space-between',
  },
  pressableBase: {
    backgroundColor: 'rgba(45, 45, 45, 0.95)',
    borderRadius: moderateScale(20),
    padding: moderateScale(8),
    marginVertical: moderateScale(6),
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: moderateScale(8) },
    shadowOpacity: 0.25,
    width: '48%',
    paddingVertical: moderateScale(10),
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    transform: [{ scale: 1 }],
  },
  pressablePressed: {
    backgroundColor: '#333333',
    transform: [{ scale: 0.98 }],
  },
  playlistImage: {
    width: moderateScale(150),
    aspectRatio: 1,
    borderRadius: moderateScale(14),
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    zIndex: 1,
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: moderateScale(4) },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  contentContainer: {
    flex: 1,
    marginTop: moderateScale(6),
    paddingLeft: moderateScale(8),
  },
  playlistTitle: {
    color: ColorList.white,
    fontSize: moderateScale(16),
    fontWeight: '700',
    marginBottom: moderateScale(4),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: moderateScale(1) },
    textShadowRadius: 2,
    textAlign: 'center',
  },
  playlistDescription: {
    color: '#C4C4C4',
    fontSize: moderateScale(15),
    fontWeight: '500',
    marginBottom: moderateScale(2),
    letterSpacing: moderateScale(0.2),
  },
  languageBadge: {
    backgroundColor: 'rgba(103, 126, 234, 0.2)',
    borderColor: 'rgba(103, 126, 234, 0.4)',
    borderWidth: 1,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(12),
    alignSelf: 'flex-start',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
    marginTop: moderateScale(15),
  },
  languageText: {
    color: '#A5B4FC',
    fontSize: moderateScale(11),
    fontWeight: '600',
    letterSpacing: moderateScale(0.5),
  },
});
