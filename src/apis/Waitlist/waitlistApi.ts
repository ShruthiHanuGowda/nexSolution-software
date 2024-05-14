import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const createWaitlist = async (waitlist: any, token: string) => {
  const response = await fetch(`${BASE_URL}/waitlist`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(waitlist),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useCreateWaitlist = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  return useMutation(
    (waitlist: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createWaitlist(waitlist, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('waitlists');
      },
      onError: (error) => {
        console.error('errrr2', error);
      },
    }
  );
};

const fetchWaitlists = async (token: string) => {
  const response = await fetch(`${BASE_URL}/waitlists`, {
    method: 'Get',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetWaitlists = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'waitlists',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchWaitlists(loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchWaitlistDetails = async (waitlistId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/waitlist/${waitlistId}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetWaitlistDetails = (waitlistId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['waitlistDetails', waitlistId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchWaitlistDetails(waitlistId, loginResponse?.accessToken);
    },
    {
      enabled: !!waitlistId && !!loginResponse?.accessToken,
    }
  );
};

const deleteWaitlist = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/waitlist/${id}`, {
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

export const useDeleteWaitlist = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteWaitlist(id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('waitlists');
      },
    }
  );
};
