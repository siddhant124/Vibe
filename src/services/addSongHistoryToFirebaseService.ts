import {
  getFirestore,
  doc,
  collection,
  setDoc,
  getDocs,
  writeBatch,
  query,
  orderBy,
  limit,
  getCountFromServer,
  startAfter,
  serverTimestamp,
  QueryDocumentSnapshot,
} from '@react-native-firebase/firestore';

import { useUserStore } from '../zustand/userData';
import { SongResponseType } from '../type/SearchSongByQueryType';

const db = getFirestore();

export const addSongHistoryToFirebase = async (song: SongResponseType) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const songRef = doc(db, 'Users', userId, 'SongHistory', song.id);

  await setDoc(songRef, {
    ...song,
    playedAt: serverTimestamp(),
  });
};

const chunkArray = (arr: string[], size = 500) => {
  const chunks = [];

  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }

  return chunks;
};

export const deleteSongsFromHistory = async (songIds: string[]) => {
  const userId = useUserStore.getState().user?.userID;

  if (!userId || !songIds?.length) return;

  const chunks = chunkArray(songIds, 500);

  for (const chunk of chunks) {
    const batch = writeBatch(db);

    chunk.forEach(id => {
      const docRef = doc(db, 'Users', userId, 'SongHistory', id);

      batch.delete(docRef);
    });

    await batch.commit();
  }
};

export const fetchSongHistoryFromFirebase = async (pageSize = 3) => {
  const userId = useUserStore.getState().user?.userID;

  if (!userId) return;

  const historyCollection = collection(db, 'Users', userId, 'SongHistory');

  const songsQuery = query(
    historyCollection,
    orderBy('playedAt', 'desc'),
    limit(pageSize),
  );

  const [songsSnapshot, countSnapshot] = await Promise.all([
    getDocs(songsQuery),
    getCountFromServer(historyCollection),
  ]);

  const songHistoryFromFirebase = songsSnapshot.docs.map(
    docSnap => docSnap.data() as SongResponseType,
  );

  return {
    songHistoryFromFirebase,
    total: countSnapshot.data().count,
  };
};

export const fetchFBSongHistory = async (
  lastDocId: QueryDocumentSnapshot | null = null,
  pageSize = 10,
) => {
  const userId = useUserStore.getState().user?.userID;

  if (!userId) return;

  const historyCollection = collection(db, 'Users', userId, 'SongHistory');

  let historyQuery = query(
    historyCollection,
    orderBy('playedAt', 'desc'),
    limit(pageSize),
  );

  if (lastDocId) {
    historyQuery = query(
      historyCollection,
      orderBy('playedAt', 'desc'),
      startAfter(lastDocId),
      limit(pageSize),
    );
  }

  const [songsSnapshot, totalCountSnapshot] = await Promise.all([
    getDocs(historyQuery),
    getCountFromServer(historyCollection),
  ]);

  const lastDoc = songsSnapshot.docs[songsSnapshot.docs.length - 1];

  const songHistoryFromFirebase = songsSnapshot.docs.map(
    docSnap => docSnap.data() as SongResponseType,
  );

  return {
    songList: songHistoryFromFirebase,
    lastDoc: lastDoc || null,
    total: totalCountSnapshot.data().count,
  };
};
