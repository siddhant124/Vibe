import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';
import { generate6DigitFromUID } from './Utility';

const db = getFirestore();

export const updateUserProfileToStore = async (
  data: any,
  updateFirebase: boolean,
) => {
  const userDetails = data.user;
  const provider = userDetails.providerData?.[0];

  const uid = userDetails.uid;
  const phoneNumber = provider?.phoneNumber ?? '';
  const isNewUser = data.additionalUserInfo?.isNewUser ?? false;

  const userRef = doc(db, 'Users', uid);

  const userDoc = await getDoc(userRef);

  const fallbackUsername = generate6DigitFromUID(uid);

  const username = isNewUser
    ? fallbackUsername
    : userDoc.data()?.username ?? fallbackUsername;

  const userData = {
    userID: uid,
    username,
    isNewUser,
    email: '',
    providerId: 'phone',
    phoneNumber,
    profilePic: '',
    displayName: '',
    createdAt: isNewUser
      ? serverTimestamp()
      : userDoc.data()?.createdAt ?? serverTimestamp(),
  };

  if (updateFirebase) {
    await setDoc(userRef, userData, { merge: true });
  }

  return userData;
};
