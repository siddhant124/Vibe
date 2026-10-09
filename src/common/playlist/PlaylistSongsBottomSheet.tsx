import { ActivityIndicator } from 'react-native';
import React, { RefObject, useCallback, useMemo, useRef, useState } from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { RBSheetRef } from '../../type/commonType';
import { styles } from '../../styles/playlist/PlaylistSongsBottomSheet.styles';
import SongsListComponent from '../SongsListComponent';
import SheetHeader from '../components/SheetHeader';
import DeleteToolbar from '../components/DeleteToolbar';
import { ColorList } from '../../constants/colors';
import SongOptionsBottomSheet from '../SongOptionsBottomSheet';
import { SongResponseType } from '../../type/SearchSongByQueryType';
import { PlayListState, usePlaylistStore } from '../../zustand/playlistStore';
import { fbRemoveSongsFromPlaylist } from '../../services/firebasePlaylistService';

const PlaylistSongsBottomSheet = ({
  playlistSongListBSRef,
  playListData,
  isLoadingSongs,
  onSheetChange,
}: {
  playlistSongListBSRef: RefObject<BottomSheetModal | null>;
  playListData: PlayListState | null;
  isLoadingSongs: boolean;
  onSheetChange: (index: number) => void;
}) => {
  const snapPoints = useMemo(() => ['50%', '80%'], []);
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

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <BottomSheetModal
      ref={playlistSongListBSRef}
      index={0}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enablePanDownToClose
      enableDismissOnClose
      backdropComponent={renderBackdrop}
      onChange={onSheetChange}
      onDismiss={() => onSheetChange(-1)}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.bottomSheetHandle}
      style={styles.bottomSheet}
    >
      {isLoadingSongs ? (
        <BottomSheetView style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={ColorList.white} />
        </BottomSheetView>
      ) : (
        <>
          {!showDeleteSongFromPl && (
            <SheetHeader
              playListData={playListData}
              total={currentPlaylist?.songList.length}
              onClose={() => {
                playlistSongListBSRef.current?.close();
                handleCanclePress();
              }}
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
            useBottomSheetScrollable
          />
        </>
      )}

      <SongOptionsBottomSheet
        refRBSheet={playlistSongOptionBSRef}
        item={selectedItemFrmPlaylist}
        handlePlaySongClick={() => {
          playlistSongListBSRef.current?.close();
        }}
      />
    </BottomSheetModal>
  );
};

export default PlaylistSongsBottomSheet;
