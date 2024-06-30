import { useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { useSetAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
type LoginData = {
  username: string;
  password: string;
  device: string;
};

type LoginResponse = {
  refreshToken: string;
  accessToken: string;
  username: string;
};

export const loginResponseAtom = atomWithStorage<LoginResponse | null>(
  'loginData',
  null
);
export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  const setLoginResponse = useSetAtom(loginResponseAtom);
  return useMutation<LoginResponse, Error, LoginData>(
    async (loginData) => {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      return response.json() as Promise<LoginResponse>;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.setQueryData('user', () => ({
          ...data,
          username: variables.username,
        }));
        setLoginResponse({
          ...data,
          username: variables.username,
        });
      },
    }
  );
};
