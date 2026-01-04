import firestore from '@react-native-firebase/firestore';
import { generate6DigitFromUID } from './Utility';

export const updateUserProfileToStore = async (
  data: any,
  updateFirebase: boolean,
) => {
  const userDetails = data.user;

  const provider = userDetails.providerData?.[0];

  const uid = userDetails.uid;
  const phoneNumber = provider?.phoneNumber ?? '';
  const isNewUser = data.additionalUserInfo?.isNewUser ?? false;

  const userRef = firestore().collection('Users').doc(uid);
  const userDoc = await userRef.get();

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
      ? firestore.FieldValue.serverTimestamp()
      : userDoc.data()?.createdAt ?? firestore.FieldValue.serverTimestamp(),
  };

  if (updateFirebase) {
    await userRef.set(userData, { merge: true });
  }

  return userData;
};
