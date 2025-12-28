import { Keyboard } from 'react-native';
import auth from '@react-native-firebase/auth';
import { Dispatch, SetStateAction } from 'react';
import { CommonActions } from '@react-navigation/native';
import { ScreenNames } from '../common/ScreenNames';

if (__DEV__) {
  auth().settings.appVerificationDisabledForTesting = true;
}

export const handleRequestOTP = async ({
  rawPhone,
  showErrorModal,
  setLoading,
  setConfirm,
}: {
  rawPhone: string;
  showErrorModal: (title: string, message: string) => void;
  setLoading: Dispatch<SetStateAction<boolean>>;
  setConfirm: Dispatch<any>;
}) => {
  Keyboard.dismiss();
  if (rawPhone.length !== 13) {
    showErrorModal(
      'Invalid Phone Number',
      'Please enter a valid 10-digit phone number to receive your verification code.',
    );
    return;
  }
  try {
    setLoading(true);
    const confirmation = await auth().signInWithPhoneNumber(rawPhone);
    setConfirm(confirmation);
  } catch (error: any) {
    let errorTitle = '';
    let errorMessage = '';

    switch (error.code) {
      case 'auth/invalid-phone-number':
        errorTitle = 'Invalid Phone Number';
        errorMessage =
          'The phone number format is incorrect. Please check and try again.';
        break;
      case 'auth/missing-phone-number':
        errorTitle = 'Phone Number Required';
        errorMessage = 'Please enter your phone number to continue.';
        break;
      case 'auth/too-many-requests':
        errorTitle = 'Too Many Attempts';
        errorMessage =
          'You have made too many requests. Please wait a moment before trying again.';
        break;
      case 'auth/quota-exceeded':
        errorTitle = 'Service Temporarily Unavailable';
        errorMessage =
          'SMS quota exceeded. Please try again later or contact support.';
        break;
      case 'auth/user-disabled':
        errorTitle = 'Account Disabled';
        errorMessage =
          'This account has been disabled. Please contact support.';
        break;
      case 'auth/operation-not-allowed':
        errorTitle = 'Sign-in Not Allowed';
        errorMessage = 'Phone sign-in is not enabled. Please contact support.';
        break;
      case 'auth/code-expired':
        errorTitle = 'Code Expired';
        errorMessage =
          'The SMS verification code has expired. Please request a new one.';
        break;
      case 'auth/invalid-verification-code':
        errorTitle = 'Incorrect Code';
        errorMessage =
          'The verification code entered is incorrect. Please try again.';
        break;
      case 'auth/missing-verification-code':
        errorTitle = 'Verification Code Required';
        errorMessage = 'Please enter the verification code sent to your phone.';
        break;
      case 'auth/invalid-verification-id':
        errorTitle = 'Invalid Verification';
        errorMessage =
          'The verification ID is invalid. Please restart the sign-in process.';
        break;
      case 'auth/missing-verification-id':
        errorTitle = 'Missing Verification';
        errorMessage = 'Verification ID is missing. Please try again.';
        break;
      case 'auth/network-request-failed':
        errorTitle = 'Network Error';
        errorMessage = 'Please check your internet connection and try again.';
        break;
      case 'auth/app-not-authorized':
        errorTitle = 'App Not Authorized';
        errorMessage =
          'This app is not authorized to use Firebase Authentication.';
        break;
      case 'auth/billing-not':
        errorTitle = 'Billing Expired';
        errorMessage = 'Billing expired for account using to send SMS.';
        break;

      case 'auth/app-closed-by-user':
        errorTitle = 'App closed by user';
        errorMessage = 'Process interrupted by user';
        break;
      default:
        errorTitle = 'Authentication Error';
        errorMessage = `${error}`;
        break;
    }

    showErrorModal(errorTitle, errorMessage);
  } finally {
    setLoading(false);
  }
};

export const verifyOTPAndLogin = async ({
  code,
  showErrorModal,
  setLoading,
  confirm,
  navigation,
}: //   dispatch,
{
  code: string;
  showErrorModal: (title: string, message: string) => void;
  setLoading: Dispatch<SetStateAction<boolean>>;
  confirm: any;
  navigation: any;
  //   dispatch: Dispatch<UnknownAction>;
}) => {
  if (code.length !== 6) {
    showErrorModal(
      'Invalid Verification Code',
      'Please enter the complete 6-digit verification code sent to your phone.',
    );
    return;
  }

  try {
    setLoading(true);
    const data = await confirm.confirm(code);
    console.log('Phone user data: ', data);
    // Save user data to Firestore
    // const { uid } = data.user;
    // const isNewUser = data.additionalUserInfo?.isNewUser ?? false;
    // let username = '';

    // try {
    //   const userRef = firestore().collection('Users').doc(uid);
    //   const userDoc = await userRef.get();

    //   if (isNewUser) {
    //     // Generate a new 6-digit username for new users
    //     username = generate6DigitFromUID(uid);
    //     await firestore()
    //       .collection('Users')
    //       .doc(uid)
    //       .set(
    //         {
    //           uid: uid,
    //           isNewUser: data.additionalUserInfo.isNewUser ?? false,
    //           username: username,
    //           userEmail: '',
    //           createdAt: firestore.FieldValue.serverTimestamp(),
    //           providerId: data.additionalUserInfo.providerId ?? 'phone',
    //           phoneNumber: data.user.providerData[0].phoneNumber,
    //         },
    //         { merge: true }, // prevent overwriting if the doc exists
    //       );
    //   } else {
    //     // Existing user: fetch existing username
    //     username = userDoc.data()?.username ?? '';

    //     // Only update if we have a username, otherwise generate one
    //     if (!username) {
    //       username = generate6DigitFromUID(uid);
    //       console.warn(
    //         'No username found for existing user, generating new one:',
    //         username,
    //       );
    //     }

    //     await firestore()
    //       .collection('Users')
    //       .doc(uid)
    //       .set(
    //         {
    //           uid: uid,
    //           isNewUser: data.additionalUserInfo.isNewUser ?? false,
    //           username: username,
    //           userEmail: '',
    //           createdAt: firestore.FieldValue.serverTimestamp(),
    //           providerId: data.additionalUserInfo.providerId ?? 'phone',
    //           phoneNumber: data.user.providerData[0].phoneNumber,
    //         },
    //         { merge: true },
    //       );
    //   }
    // } catch (error) {
    //   console.error('Error saving user data to Firestore:', error);
    // }

    // login success --> store data to redux
    // dispatch(
    //   addLoggedInUserData({
    //     isNewUser: data.additionalUserInfo.isNewUser,
    //     uid: data.user.uid,
    //     username: username,
    //     providerId: data.additionalUserInfo.providerId,
    //     email: '',
    //     phoneNumber: data.user.providerData[0].phoneNumber,
    //   }),
    // );

    // Navigate to home screen and clear all previous stack
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: ScreenNames.MainScreen }],
      }),
    );
  } catch (error: any) {
    let errorTitle = 'Verification Failed';
    let errorMessage =
      'The verification code you entered is incorrect. Please check and try again.';

    if (error.code === 'auth/invalid-verification-code') {
      errorTitle = 'Invalid Code';
      errorMessage =
        'The verification code is invalid. Please check the code and try again.';
    } else if (error.code === 'auth/code-expired') {
      errorTitle = 'Code Expired';
      errorMessage =
        'The verification code has expired. Please request a new code and try again.';
    } else if (error.code === 'auth/session-expired') {
      errorTitle = 'Session Expired';
      errorMessage =
        'Your verification session has expired. Please start over with a new code.';
    }
    showErrorModal(errorTitle, errorMessage);
  } finally {
    setLoading(false);
  }
};
