import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  deleteReceiptDetialsImage,
  getReceiptDetials,
  receiptDetilasProps,
  updateReceiptDetials,
  updateReceiptDetialsImage,
} from './receiptApi';

export const useupdateReceiptDetials = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['setting', 'ReceiptDetials', 'update'],
    mutationFn: async (data: receiptDetilasProps) => {
      await updateReceiptDetials(data);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'ReceiptDetials'],
      });
      setAlert({
        open: true,
        message: `Receipt  update successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'Receipt  update  unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const useReceiptDetials = (options?: any) => {
  const result = useQuery<receiptDetilasProps>(
    ['setting', 'ReceiptDetials'],
    async () => await getReceiptDetials(),
    options
  );
  return result;
};

export const useupdateImageReceiptDetials = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['setting', 'ReceiptDetials', 'update', 'image'],
    mutationFn: async (image: string) => {
      await updateReceiptDetialsImage(image);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'ReceiptDetials'],
      });
      setAlert({
        open: true,
        message: `Receipt image  update successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'Receipt image update  unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const usedeleteImageReceiptDetials = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['setting', 'ReceiptDetials', 'delete', 'image'],
    mutationFn: async () => {
      await deleteReceiptDetialsImage();
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'ReceiptDetials'],
      });
      setAlert({
        open: true,
        message: `Receipt image  delete successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'Receipt image delete  unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};
