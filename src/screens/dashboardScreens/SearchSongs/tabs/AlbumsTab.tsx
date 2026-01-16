import { Text, FlatList, Pressable, View, StyleSheet } from 'react-native';
import React from 'react';
import { GlobalSearchAlbumType } from '../../../../type/GlobalSearchRespType';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import FastImage from '@d11/react-native-fast-image';
import { ColorList } from '../../../../constants/colors';

const AlbumsTab = ({ data }: { data: GlobalSearchAlbumType[] }) => {
  if (!data?.length) {
    return <NoSongFoundView title="No Albums found" />;
  }

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContainer}
      columnWrapperStyle={styles.columnWrapper}
      numColumns={2}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [
            styles.albumCard,
            pressed && styles.albumCardPressed,
          ]}
          onPress={() => {
            console.log('Album pressed:', item.title);
          }}
        >
          {/* Album Cover with Overlay */}
          <View style={styles.imageContainer}>
            <FastImage
              source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
              style={styles.albumImage}
              resizeMode="cover"
            />
          </View>

          {/* Album Info */}
          <View style={styles.infoContainer}>
            <View>
              <Text style={styles.albumTitle} numberOfLines={2}>
                {item.title.replaceAll('"', '"')}
              </Text>

              <Text style={styles.albumDescription} numberOfLines={1}>
                {item.description}
              </Text>
            </View>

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

export default AlbumsTab;

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  columnWrapper: {
    gap: 12,
    justifyContent: 'space-between',
  },
  albumCard: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 0.5,
    borderColor: ColorList.white,
  },
  albumCardPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    position: 'relative',
  },
  albumImage: {
    width: '100%',
    height: '100%',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  infoContainer: {
    padding: 12,
    paddingTop: 8,
    flex: 1,
    justifyContent: 'space-between',
  },
  albumTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ColorList.white,
    marginBottom: 4,
    lineHeight: 20,
  },
  albumDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
    lineHeight: 18,
  },
  languageBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    borderColor: 'rgba(99, 102, 241, 0.3)',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  languageText: {
    color: '#a5b4fc',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
});
