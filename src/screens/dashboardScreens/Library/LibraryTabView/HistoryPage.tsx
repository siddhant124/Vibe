/* eslint-disable react-native/no-inline-styles */
import { Pressable, Text, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { usePlayerStore } from '../../../../zustand/playerStore';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import SongsListComponent from '../../../../common/SongsListComponent';
import { SongResponseType } from '../../../../type/SearchSongByQueryType';
import { RBSheetRef } from '../../../../type/commonType';
import SongOptionsBottomSheet from '../../../../common/SongOptionsBottomSheet';
import FabMenu, { FabItemsType } from '../../../../common/FabMenu';
import TrackPlayer from 'react-native-track-player';
import { mapZustandSongRespToTrackPlayer } from '../../../../utils/Utility';
import {
  ChevronLeftIcon,
  TrashIcon,
  PlayIcon,
  ArrowPathRoundedSquareIcon,
} from 'react-native-heroicons/outline';
import { ColorList } from '../../../../constants/colors';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import {
  deleteSongsFromHistory,
  fetchFBSongHistory,
  fetchSongHistoryFromFirebase,
} from '../../../../services/addSongHistoryToFirebaseService';
import ShuffleIcon from '../../../../assets/vectorImages/ShuffleIcon';
import LayoutScreen from '../../../../common/LayoutScreen';

const shuffleArray = <T,>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const HistoryPage = () => {
  const refRBSheet = useRef<RBSheetRef>(null);
  const bsref = useRef<RBSheetRef>(null);

  const [selectedSong, setSelectedSong] = useState<SongResponseType>();
  const { songHistory, insertSongsInQueue, clearSongQueue, setSongHistory, appendSongHistory } =
    usePlayerStore();

  // const [visibleSongCount, setVisibleSongCount] = useState(3);
  const [totalSongsInFBHistory, setTotalSongsInFBHistory] = useState(0);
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

  // const handlePlayAllClicked = async () => {
  //   try {
  //     clearSongQueue();
  //     const data = await fetchFBSongHistory();
  //     if (!data || data.songList.length === 0) return;

  //     data.songList.forEach(item => insertSongsInQueue(item));
  //     await TrackPlayer.reset();
  //     await TrackPlayer.setQueue(mapZustandSongRespToTrackPlayer(data.songList));
  //     await TrackPlayer.play();
  //   } catch (error) {
  //     console.log('Error while fetching songs:', error);
  //   }
  // };

  // const handleShuffleAllClicked = async () => {
  //   clearSongQueue();
  //   const playList = shuffleArray(songHistory.list);
  //   playList.forEach(insertSongsInQueue);
  //   await TrackPlayer.reset();
  //   await TrackPlayer.setQueue(mapZustandSongRespToTrackPlayer(playList));
  //   await TrackPlayer.play();
  // };

  const handleDeleteFabItemClicked = () => {
    setDeleteSongsIndexList([]);
    setIsDeleteClicked(!isDeleteClicked);
  };

  const loadMore = () => {
    // setVisibleSongCount(prev => prev + 3);
    // here have to fetch more songs from firebase
    fetchFBSongHistory(songHistory.lastDoc)
      .then(data => {
        if (data) {
          appendSongHistory(
            [...songHistory.list, ...data.songList],
            data.total,
            data.lastDoc,
          );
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

  const fabItems: FabItemsType[] = [
    {
      icon: <ArrowPathRoundedSquareIcon color="#22C55E" size={22} />,
      onPress: handleRefreshClicked,
    },
    // {
    //   icon: <PlayIcon color="#22C55E" size={22} />,
    //   onPress: handlePlayAllClicked,
    // },
    // {
    //   icon: <ShuffleIcon color="#3B82F6" size={'22'} />,
    //   onPress: handleShuffleAllClicked,
    // },
    {
      icon: <TrashIcon size={22} color="#EF4444" />,
      onPress: handleDeleteFabItemClicked,
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        marginTop: 20,
      }}
    >
      {isDeleteClicked && (
        <View
          style={{
            marginBottom: 20,
            paddingRight: 16,
            paddingLeft: 10,
            flexDirection: 'row',
            width: '100%',
          }}
        >
          <ChevronLeftIcon
            color={ColorList.white}
            onPress={() => {
              setIsDeleteClicked(false);
            }}
          />
          <BouncyCheckbox
            isChecked={deleteSongsIndexList.length === songHistory.list.length}
            iconImageStyle={{
              tintColor: 'black',
            }}
            size={20}
            fillColor="#ffffffc4"
            unFillColor="#000"
            iconStyle={{ borderColor: 'red', marginLeft: 8 }}
            innerIconStyle={{ borderWidth: 2 }}
            onPress={() => {
              setDeleteSongsIndexList(
                deleteSongsIndexList.length === songHistory.list.length
                  ? [] // ✅ if all selected → deselect all
                  : songHistory.list.map(item => item.id), // ✅ select all indices
              );
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <Text
              style={{
                color: '#FFF',
                fontWeight: 'bold',
                fontSize: 14,
              }}
            >
              Select ({deleteSongsIndexList.length})
            </Text>
            {deleteSongsIndexList.length > 0 && (
              <Pressable
                onPress={handleDeleteSelectedSongs}
                style={({ pressed }) => [
                  { transform: [{ scale: pressed ? 0.95 : 1 }] },
                ]}
              >
                <TrashIcon color={'#EF4444'} size={20} />
              </Pressable>
            )}
          </View>
        </View>
      )}
      <SongsListComponent
        showHeader={false}
        songList={songHistory.list}
        showFooter={songHistory.list.length < songHistory.total}
        handleSongSelection={handleSongSelection}
        loadMore={loadMore}
        totalSongs={songHistory.total}
        showCheckBox={isDeleteClicked}
        deleteSongsIndexList={deleteSongsIndexList}
        setDeleteSongIndexList={setDeleteSongsIndexList}
      />

      <FabMenu fabBtnBgColor="#b48e4c" items={fabItems} />

      <SongOptionsBottomSheet
        refTrendingSongsBSheet={bsref}
        // setItem={setSelectedSong}
        refRBSheet={refRBSheet}
        item={selectedSong}
      />
    </View>
  );
};

export default HistoryPage;
