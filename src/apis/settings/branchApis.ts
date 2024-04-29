import { useMutation, useQuery } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { TPhone } from 'types/common';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const fetchBranches = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/branches/list`, {
    headers: {
      token: token,
      branchId: branchId,
    },
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export const useGetBranchesQuery = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'branches',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchBranches(loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useVerifyMobile = () => {
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: requestMobileVerifyCode, isLoading } = useMutation({
    mutationFn: (phone: TPhone) =>
      axios.post(`${BASE_URL}/sendMobileCode`, { phone }),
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
