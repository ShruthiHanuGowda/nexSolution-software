import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { IResource } from 'types/Resource/Resource';

export const useAddResource = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: addResourceHandler, isLoading , isSuccess } = useMutation({
    mutationFn: (resource: IResource) =>
      axios.post(`${BASE_URL}/resource`, resource),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-resources']);
      setAlert({
        open: true,
        message: 'resource added successfully!',
        severity: 'success',
      });
    },
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    addResourceHandler,
    isLoading,
    isSuccess
  };
};

const fetchResources = async (
  page: number,
  token: string,
  branchId: string
) => {
  const response = await fetch(
    `${BASE_URL}/dailyDeals?page=${page}&itemCount=10`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetResource = (page: number) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    ['setting-resources', page],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchResources(page, loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};



const fetchGroupResources = async (
  token: string,
  branchId: string
) => {
  const response = await fetch(
    `${BASE_URL}/resourceGroups`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetGroupResource = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    ['setting-group-resources'],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchGroupResources( loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};



export const useAddResourceGroup = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: addResourceGroupHandler, isLoading , isSuccess } = useMutation({
    mutationFn: (resourceGroup: string) =>
      axios.post(`${BASE_URL}/resourceGroup`, {name: resourceGroup}),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      setAlert({
        open: true,
        message: 'resource group added successfully!',
        severity: 'success',
      });
    },
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    addResourceGroupHandler,
    isLoading,
    isSuccess
  };
};

