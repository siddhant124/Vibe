// services/songHistoryService.js
import firestore, {
  FirebaseFirestoreTypes,
} from '@react-native-firebase/firestore';
import { useUserStore } from '../zustand/userData';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { usePlayerStore } from '../zustand/playerStore';

export const addSongHistoryToFirebase = async (song: SongResponseType) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;
  const userRef = firestore().collection('Users').doc(userId);

  await userRef
    .collection('SongHistory')
    .doc(song.id)
    .set({
      ...song,
      playedAt: firestore.FieldValue.serverTimestamp(),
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

  const db = firestore();
  const userRef = db.collection('Users').doc(userId);
  const chunks = chunkArray(songIds, 500);

  for (const chunk of chunks) {
    const batch = db.batch();
    chunk.forEach(id => {
      const docRef = userRef.collection('SongHistory').doc(id);
      batch.delete(docRef);
    });
    await batch.commit();
  }
};

export const fetchSongHistoryFromFirebase = async (pageSize = 3) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  const [songsSnapshot, countSnapshot] = await Promise.all([
    firestore()
      .collection('Users')
      .doc(userId)
      .collection('SongHistory')
      .orderBy('playedAt', 'desc')
      .limit(pageSize)
      .get(),

    firestore()
      .collection('Users')
      .doc(userId)
      .collection('SongHistory')
      .count()
      .get(),
  ]);
  const songHistoryFromFirebase = songsSnapshot.docs.map(
    doc => doc.data() as SongResponseType,
  );

  return { songHistoryFromFirebase, total: countSnapshot.data().count };
};

export const fetchFBSongHistory = async (
  lastDocId: FirebaseFirestoreTypes.QueryDocumentSnapshot | null = null,
  pageSize = 10,
) => {
  const userId = useUserStore.getState().user?.userID;
  if (!userId) return;

  let query = firestore()
    .collection('Users')
    .doc(userId)
    .collection('SongHistory')
    .orderBy('playedAt', 'desc')
    .limit(pageSize);

  if (lastDocId) {
    query = query.startAfter(lastDocId);
  }

  const [songsSnapshot, totalCountSnapshot] = await Promise.all([
    query.get(),
    firestore()
      .collection('Users')
      .doc(userId)
      .collection('SongHistory')
      .count()
      .get(),
  ]);

  const lastDoc = songsSnapshot.docs[songsSnapshot.docs.length - 1];
  const songHistoryFromFirebase = songsSnapshot.docs.map(
    doc => doc.data() as SongResponseType,
  );
  
  return {
    songList: songHistoryFromFirebase,
    lastDoc: lastDoc || null,
    total: totalCountSnapshot.data().count,
  };
};
