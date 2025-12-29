import { useState } from 'react';
import { handleRequestOTP, verifyOTPAndLogin } from '../utils/PhoneAuthManager';
import { useUserStore } from '../zustand/useUserData';

export type ShowErrorModal = (title: string, message: string) => void;

export const usePhoneAuth = (navigation: any, showError: ShowErrorModal) => {
  const { setUser } = useUserStore();
  const [phone, setPhone] = useState('');
  const [confirm, setConfirm] = useState<any>(null);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const rawPhone = '+91' + phone.replace(/\s/g, '');
  const isPhoneValid = phone.replace(/\s/g, '').length === 10;
  const isCodeValid = code.length === 6;

  const requestOTP = () =>
    handleRequestOTP({
      rawPhone,
      showErrorModal: showError,
      setLoading,
      setConfirm,
    });

  const verifyOTP = () =>
    verifyOTPAndLogin({
      code,
      showErrorModal: showError,
      setLoading,
      confirm,
      navigation,
      setUser,
    });

  return {
    phone,
    setPhone,
    confirm,
    code,
    setCode,
    loading,
    rawPhone,
    isPhoneValid,
    isCodeValid,
    requestOTP,
    verifyOTP,
    reset: () => {
      setConfirm(null);
      setCode('');
    },
  };
};
