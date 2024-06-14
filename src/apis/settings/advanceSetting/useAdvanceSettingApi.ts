import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  VAtResult,
  createVAT,
  deleteVAT,
  getAdvancedSettingResult,
  getVATList,
  getadvancedSetting,
  updateVAT,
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
