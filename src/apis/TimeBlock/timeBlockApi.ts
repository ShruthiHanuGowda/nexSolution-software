import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';


const addTimeblock = async (
  branchId: string,
  timeblock: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/timeBlock`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(timeblock),
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useAddTimeblock = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (timeblock: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addTimeblock(branchId!, timeblock, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const fetchTimeblockDetail = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/timeBlock/${id}/details`, {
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

export const useGetTimeblockDetail = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['timeBlockDetail', id, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchTimeblockDetail(branchId!, id, loginResponse?.accessToken);
    },
    {
      enabled: !!id && !!loginResponse?.accessToken,
    }
  );
};

const deleteTimeblock = async (
  branchId: string,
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
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (cancelRepeatingType: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return deleteTimeblock(
        branchId!,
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

const updateTimeblock = async (
  branchId: string,
  id: string,
  timeblock: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/timeBlock/${id}/repeat`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (timeblock: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateTimeblock(
        branchId!,
        id,
        timeblock,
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
