import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { View } from 'react-native';
import React, { useRef, useState } from 'react';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import SongsListComponent from '../../../../common/SongsListComponent';
import { SongResponseType } from '../../../../type/SearchSongByQueryType';
import { RBSheetRef } from '../../../../type/commonType';
import SongOptionsBottomSheet from '../../../../common/SongOptionsBottomSheet';
import FabMenu, { FabItemsType } from '../../../../common/FabMenu';
import {
  ArrowPathRoundedSquareIcon,
  TrashIcon,
} from 'react-native-heroicons/outline';
import {
  deleteSongsFromHistory,
  fetchFBSongHistory,
} from '../../../../services/addSongHistoryToFirebaseService';
import HistoryDeleteToolbar from './HistoryDeleteToolbar';
import { styles } from './HistoryPage.styles';
import { useHistoryStore } from '../../../../zustand/historyStore';
import { useTabBarScroll } from '../../../../hooks/useTabBarScroll';

const HistoryPage = () => {
  const onScroll = useTabBarScroll();
  const refRBSheet = useRef<RBSheetRef>(null);
  const bsref = useRef<RBSheetRef>(null);

  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const { songHistory, setSongHistory, appendSongHistory } = useHistoryStore();

  const [isDeleteClicked, setIsDeleteClicked] = useState(false);
  const [deleteSongsIndexList, setDeleteSongsIndexList] = useState<string[]>(
    [],
  );

  // const visibleSongs = songHistory.list.slice(0, visibleSongCount);

  if (songHistory.list.length === 0)
    return <NoSongFoundView title="Vibe hai" />;

  const handleSongSelection = (item: SongResponseType) => {
    refRBSheet.current?.open();
    setSelectedSong(item);
  };

  const handleRefreshClicked = () => {
    fetchFBSongHistory()
      .then(data => {
        if (data) {
          // clearSongHistory();
          appendSongHistory(data.songList, data.total, data.lastDoc);
        }
      })
      .catch(() => {
        console.log('Error while fetching songs');
      });
  };

  const handleDeleteFabItemClicked = () => {
    setDeleteSongsIndexList([]);
    setIsDeleteClicked(!isDeleteClicked);
  };

  const loadMore = () => {
    // fetch next page from firebase and append only the new songs
    fetchFBSongHistory(songHistory.lastDoc)
      .then(data => {
        if (data) {
          appendSongHistory(data.songList, data.total, data.lastDoc);
        }
      })
      .catch(() => {
        console.log('Error while fetching songs');
      });
  };

  const handleDeleteSelectedSongs = () => {
    const result = songHistory.list.filter(
      item => !deleteSongsIndexList.includes(item.id),
    );
    setSongHistory({
      ...songHistory,
      list: result,
      total: Math.max(0, songHistory.total - deleteSongsIndexList.length),
    });
    deleteSongsFromHistory(deleteSongsIndexList);
    setIsDeleteClicked(false);
    setDeleteSongsIndexList([]);
  };

  const handleAddPlaylistClicked = () => {
    console.log('clicked add playlist from History page');
  };

  const fabItems: FabItemsType[] = [
    {
      icon: <ArrowPathRoundedSquareIcon color="#22C55E" size={moderateScale(22)} />,
      onPress: handleRefreshClicked,
    },
    // {
    //   icon: <PlayIcon color="#22C55E" size={moderateScale(22)} />,
    //   onPress: handlePlayAllClicked,
    // },
    // {
    //   icon: <ShuffleIcon color="#3B82F6" size={'22'} />,
    //   onPress: handleShuffleAllClicked,
    // },
    {
      icon: <TrashIcon size={moderateScale(22)} color="#EF4444" />,
      onPress: handleDeleteFabItemClicked,
    },
  ];

  return (
    <View style={styles.pageContainer}>
      {isDeleteClicked && (
        <HistoryDeleteToolbar
          selectedCount={deleteSongsIndexList.length}
          totalCount={songHistory.list.length}
          onCancel={() => setIsDeleteClicked(false)}
          onToggleSelectAll={() => {
            setDeleteSongsIndexList(
              deleteSongsIndexList.length === songHistory.list.length
                ? []
                : songHistory.list.map(item => item.id),
            );
          }}
          onDeleteSelected={handleDeleteSelectedSongs}
        />
      )}

      <SongsListComponent
        showHeader={false}
        songList={songHistory.list}
        showFooter={songHistory.list.length < songHistory.total}
        handleSongSelection={handleSongSelection}
        loadMore={loadMore}
        totalSongs={songHistory.total}
        onScroll={onScroll}
        showCheckBox={isDeleteClicked}
        deleteSongsIndexList={deleteSongsIndexList}
        setDeleteSongIndexList={setDeleteSongsIndexList}
      />

      <FabMenu fabBtnBgColor="#b48e4c" items={fabItems} />

      <SongOptionsBottomSheet
        refRBSheet={refRBSheet}
        item={selectedSong}
      />
    </View>
  );
};

export default HistoryPage;
