import { useMutation, useQuery, useQueryClient } from 'react-query';
import { ErrorResponse } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue, useSetAtom } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import {
  createVAT,
  deleteVAT,
  getadvancedSetting,
  getAdvancedSettingResult,
  getVATList,
  updateVAT,
  VAtResult,
} from './advanceSettingApi';

export const useGetAdvancedSetting = (options?: any) => {
  const result = useQuery<getAdvancedSettingResult>(
    ['setting', 'advanced', 'setting'],
    async () => await getadvancedSetting(),
    options
  );
  return result;
};

export const useGetVATList = (options?: any) => {
  const result = useQuery<VAtResult>(
    ['setting', 'advanced', 'vatList'],
    async () => await getVATList(),
    options
  );
  return result;
};

export const useDeleteVAT = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['setting', 'advanced', 'vatList', 'delete'],
    mutationFn: async (id: string) => {
      await deleteVAT(id);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'advanced', 'vatList'],
      });
      setAlert({
        open: true,
        message: `VAT delete successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'VAT delete unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const useCreateVAT = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['setting', 'advanced', 'vatList', 'create'],
    mutationFn: async (amount: number) => {
      await createVAT(amount);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'advanced', 'vatList'],
      });
      setAlert({
        open: true,
        message: `VAT Create successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'VAT Create unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const useUpdateVAT = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['setting', 'advanced', 'vatList', 'update'],
    mutationFn: async ({ id, amount }: { id: string; amount: number }) => {
      await updateVAT({ id, amount });
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'advanced', 'vatList'],
      });
      setAlert({
        open: true,
        message: `VAT update successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'VAT update unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

const updateLineUp = async (branchId: string, lineUp: any, token: string) => {
  const response = await fetch(`${BASE_URL}/employees/lineUp`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      lineUp: lineUp,
    }),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json(); // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useUpdateLineUp = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (lineUp: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateLineUp(branchId!, lineUp, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('display-preferences');
        setAlert({
          open: true,
          message: 'Employees reorder successfully updated!',
          severity: 'success',
        });
      },
      onError: (error) => {
        console.error('errrr2', error);
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );
};
