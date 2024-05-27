import { useMutation, useQueryClient } from 'react-query';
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
