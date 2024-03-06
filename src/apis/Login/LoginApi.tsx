import { useMutation, useQueryClient } from 'react-query';
import { atom, useSetAtom } from 'jotai';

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

export const loginResponseAtom = atom<LoginResponse | null>(null);
export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  const setLoginResponse = useSetAtom(loginResponseAtom);
  return useMutation<LoginResponse, Error, LoginData>(
    async (loginData) => {
      const response = await fetch('https://newadmin.flyksoft.com/login', {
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
