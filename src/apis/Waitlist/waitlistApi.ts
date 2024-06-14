import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';

const createWaitlist = async (
  branchId: string,
  waitlist: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/waitlist`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (waitlist: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createWaitlist(branchId!, waitlist, loginResponse?.accessToken);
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

const fetchWaitlists = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/waitlists`, {
    method: 'Get',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['waitlists', branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchWaitlists(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchWaitlistDetails = async (
  branchId: string,
  waitlistId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/waitlist/${waitlistId}/details`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetWaitlistDetails = (waitlistId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['waitlistDetails', waitlistId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchWaitlistDetails(
        branchId!,
        waitlistId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!waitlistId && !!loginResponse?.accessToken,
    }
  );
};

const deleteWaitlist = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/waitlist/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteWaitlist(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('waitlists');
      },
    }
  );
};
