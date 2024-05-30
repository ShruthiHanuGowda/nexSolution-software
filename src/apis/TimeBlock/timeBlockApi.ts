import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const addTimeblock = async (timeblock: any, token: string) => {
  const response = await fetch(`${BASE_URL}/timeBlock`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(timeblock),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAddTimeblock = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (timeblock: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addTimeblock(timeblock, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const fetchTimeblockDetail = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/timeBlock/${id}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetTimeblockDetail = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['timeBlockDetail', id],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchTimeblockDetail(id, loginResponse?.accessToken);
    },
    {
      enabled: !!id && !!loginResponse?.accessToken,
    }
  );
};

const deleteTimeblock = async (
  id: string,
  isRepeating: boolean,
  cancelRepeatingType: string,
  token: string
) => {
  let url = `${BASE_URL}/timeBlock/${id}?isRepeating=${isRepeating}`;
  if (cancelRepeatingType) {
    url += `&cancelRepeatingType=${cancelRepeatingType}`;
  }
  const response = await fetch(url, {
    method: 'DELETE',
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteTimeblock = (id: string, isRepeating: boolean) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (cancelRepeatingType: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return deleteTimeblock(
        id,
        isRepeating,
        cancelRepeatingType,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const updateTimeblock = async (id: string, timeblock: any, token: string) => {
  const response = await fetch(`${BASE_URL}/timeBlock/${id}/repeat`, {
    method: 'PATCH',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(timeblock),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useUpdateTimeblock = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (timeblock: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateTimeblock(id, timeblock, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
    }
  );
};
