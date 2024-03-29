import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchVendors = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/vendors`, {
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

export const useGetVendors = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'vendors',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchVendors(loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const createVendor = async (branchId: string, vendor: any, token: string) => {
  const response = await fetch(`${BASE_URL}/vendor`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(vendor),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useCreateVendor = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation(
    (vendor: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createVendor(branchId, vendor, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('vendors');
        navigate('../add-product');
      },
      onError: (error) => {
        console.error('errrr2', error);
      },
    }
  );
};
