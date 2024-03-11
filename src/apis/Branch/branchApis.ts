import { useQuery } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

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
