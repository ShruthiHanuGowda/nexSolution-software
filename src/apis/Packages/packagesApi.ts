import { useQuery } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchSearchPackages = async (query: string, token: string) => {
  const response = await fetch(`${BASE_URL}/search/packages/${query}`, {
    headers: {
      token: token,
      query: query,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useSearchPackages = (query: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchPackages', query],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchSearchPackages(query, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchPackages = async (token: string) => {
  const response = await fetch(`${BASE_URL}/packages`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const usePackages = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'packages',

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPackages(loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};
