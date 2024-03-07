import { useQuery } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchVats = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/vats`, {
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

export const useGetVatsQuery = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery('vats', () =>
    fetchVats(loginResponse?.accessToken, branchId)
  );
};
