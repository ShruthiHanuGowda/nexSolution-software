import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchBrands = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/brands`, {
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

export const useGetBrands = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    'brands',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchBrands(loginResponse?.accessToken, branchId!);
    },
    {
      enabled: !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const createBrand = async (branchId: string, name: string, token: string) => {
  const response = await fetch(`${BASE_URL}/brand`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: name,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useCreateBrand = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation(
    (name: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createBrand(branchId!, name, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('brands');
        // queryClient.refetchQueries('categories');
        navigate('../add-product');
      },
      onError: (error) => {
        console.error('errrr2', error);
      },
    }
  );
};

const updateBrand = async (newBrand: any, branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/brand`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newBrand),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useUpdateBrand = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (newBrand) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateBrand(newBrand, branchId!, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('brands');
      },
    }
  );
};

const deleteBrand = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/brand/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteBrand = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteBrand(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('brands');
      },
    }
  );
};
