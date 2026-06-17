import { View, TouchableOpacity } from 'react-native';
import React, { RefObject, useCallback, useRef, useState } from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import { RBSheetRef } from '../../type/commonType';
import { styles } from '../../styles/playlist/PlaylistSongsBottomSheet.styles';
import SongsListComponent from '../SongsListComponent';
import SheetHeader from '../components/SheetHeader';
import DeleteToolbar from '../components/DeleteToolbar';
import { HEIGHT } from '../../constants/constantValues';
import { XMarkIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../../constants/colors';
import SongOptionsBottomSheet from '../SongOptionsBottomSheet';
import { SongResponseType } from '../../type/SearchSongByQueryType';
import { PlayListState, usePlaylistStore } from '../../zustand/playlistStore';
import { fbRemoveSongsFromPlaylist } from '../../services/firebasePlaylistService';

const PlaylistSongsBottomSheet = ({
  playlistSongListBSRef,
  playListData,
}: {
  playlistSongListBSRef: RefObject<RBSheetRef | null>;
  playListData: PlayListState | null;
}) => {
  const playlistSongOptionBSRef = useRef<RBSheetRef>(null);
  const [selectedItemFrmPlaylist, setSelectedItemFrmPlaylist] =
    useState<SongResponseType>();
  const [selectedSongIdforDelete, setSelectedSongIdforDelete] = useState<
    string[]
  >([]);
  const [showDeleteSongFromPl, shetSowDeleteSongFromPl] = useState(false);
  const removeSongsFromPlaylist = usePlaylistStore(
    state => state.removeSongsFromPlaylist,
  );
  const currentPlaylist = usePlaylistStore(state =>
    state.playlists.find(p => p.id === playListData?.id),
  );
  const handleLongPressSongFromPl = () => {
    shetSowDeleteSongFromPl(true);
  };
  const handleCanclePress = useCallback(() => {
    shetSowDeleteSongFromPl(false);
    setSelectedSongIdforDelete([]);
  }, []);

  const handleDeleteSelectedPlSongs = async () => {
    if (playListData) {
      removeSongsFromPlaylist(playListData.id, selectedSongIdforDelete);
      await fbRemoveSongsFromPlaylist(playListData.id, selectedSongIdforDelete);
      setSelectedSongIdforDelete([]);
      shetSowDeleteSongFromPl(false);
    }
  };

  return (
    <RBSheet
      ref={playlistSongListBSRef}
      useNativeDriver={false}
      height={HEIGHT * 0.85}
      openDuration={250}
      closeDuration={200}
      closeOnPressMask={true}
      closeOnPressBack={true}
      customStyles={{
        wrapper: styles.rbSheetWrapper,
        container: styles.rbSheetContainer,
        draggableIcon: styles.rbSheetDraggableIcon,
      }}
      customModalProps={{
        animationType: 'fade',
        statusBarTranslucent: true,
      }}
      customAvoidingViewProps={{
        enabled: false,
      }}
    >
      <View style={styles.closeButtonContainer}>
        <TouchableOpacity
          onPress={() => {
            playlistSongListBSRef.current?.close();
            handleCanclePress();
          }}
          style={styles.closeButton}
        >
          <XMarkIcon size={22} color={ColorList.white} />
        </TouchableOpacity>
      </View>

      {!showDeleteSongFromPl && (
        <SheetHeader
          playListData={playListData}
          total={currentPlaylist?.songList.length}
        />
      )}

      {showDeleteSongFromPl && (
        <DeleteToolbar
          count={selectedSongIdforDelete.length}
          onCancel={handleCanclePress}
          onDelete={handleDeleteSelectedPlSongs}
        />
      )}

      <SongsListComponent
        songList={currentPlaylist?.songList ?? playListData?.songList ?? []}
        handleSongSelection={item => {
          if (showDeleteSongFromPl) {
            handleDeleteSelectedPlSongs();
          } else {
            setSelectedItemFrmPlaylist(item);
            playlistSongOptionBSRef.current?.open();
          }
        }}
        showHeader={false}
        showFooter={false}
        showCheckBox={showDeleteSongFromPl}
        handleLongPress={handleLongPressSongFromPl}
        deleteSongsIndexList={selectedSongIdforDelete}
        setDeleteSongIndexList={setSelectedSongIdforDelete}
        isLogPressAllowed={true}
      />

      <SongOptionsBottomSheet
        refRBSheet={playlistSongOptionBSRef}
        item={selectedItemFrmPlaylist}
        handlePlaySongClick={() => {
          playlistSongListBSRef.current?.close();
        }}
      />
    </RBSheet>
  );
};

export default PlaylistSongsBottomSheet;
