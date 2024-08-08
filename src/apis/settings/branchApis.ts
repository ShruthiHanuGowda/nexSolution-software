import { useMutation } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { TPhone } from 'types/common';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useVerifyMobile = () => {
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: requestMobileVerifyCode, isLoading } = useMutation({
    mutationFn: (phone: TPhone) =>
      axios.post(`${BASE_URL}/sendMobileCode`, { phone }),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'The validation code has been sent to the phone number',
        severity: 'success',
      });
    },
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    requestMobileVerifyCode,
    isLoading,
  };
};

export const useVerifyEmail = () => {
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: requestEmailVerifyCode, isLoading } = useMutation({
    mutationFn: (email: string) =>
      axios.post(`${BASE_URL}/sendEmailCode`, { email }),
    onSuccess:()=>{
      setAlert({
        open: true,
        message: 'The validation code has been sent to the email',
        severity: 'success',
      });
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    requestEmailVerifyCode,
    isLoading,
  };
};
