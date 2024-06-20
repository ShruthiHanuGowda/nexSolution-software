import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  allBackbarProps,
  allBackbarResult,
  createBackBar,
  createBackBarProps,
  deleteBackBar,
  detailsBackBar,
  getAllBackBar,
  searchBackBarEmploee,
  searchBackBarEmploeeProps,
  searchBackBarProduct,
  searchBackBarProductResult,
  updateBackBar,
  updateBackBarProps,
} from './backBarApi';

export const useCreateBackBar = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateBackBar,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['setting', 'backBar', 'new'],
    mutationFn: async (body: createBackBarProps) => {
      await createBackBar(body);
    },
    onSuccess: () => {
      // queryClient.refetchQueries({
      //   queryKey: ['setting', 'backBar', '1'],
      // });
      setAlert({
        open: true,
        message: `BackBar created successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e.response.data.error);
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : 'BackBar created unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { handleCreateBackBar, isLoading, isSuccess };
};

export const useBackBarDetails = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync, data } = useMutation({
    mutationKey: ['giftCard', 'backbar', 'details'],
    mutationFn: async (id: string) => {
      await detailsBackBar(id);
    },
    //   onSuccess: () => {
    //     // queryClient.refetchQueries({
    //     //   queryKey: ['setting', 'backBar', '1'],
    //     // });
    //     setAlert({
    //       open: true,
    //       message: `BackBar delete successfully!`,
    //       severity: 'success',
    //     });
    //   },
    //   onError: (e) => {
    //     console.log(e)
    //     setAlert({
    //       open: true,
    //       message: `BackBar delete unsuccessfully!`,
    //       severity: 'error',
    //     });
    //   },
  });
  return { isLoading, isSuccess, mutateAsync, data };
};

export const useUpdateBackBar = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['giftCard', 'backbar', 'update'],
    mutationFn: async (body: updateBackBarProps) => {
      await updateBackBar(body);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['setting', 'backBar', 'details'],
      });
      setAlert({
        open: true,
        message: `BackBar update successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : 'BackBar update unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const useDeleteBackBar = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: ['giftCard', 'backbar', 'delete'],
    mutationFn: async (id: string) => {
      await deleteBackBar(id);
    },
    onSuccess: () => {
      // queryClient.refetchQueries({
      //   queryKey: ['setting', 'backBar', '1'],
      // });
      setAlert({
        open: true,
        message: `BackBar delete successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'BackBar delete unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const useAllBackBar = (data: allBackbarProps, options?: any) => {
  const result = useQuery<allBackbarResult>(
    ['setting', 'backBar', data],
    async () => await getAllBackBar(data),
    options
  );
  return result;
};

export const useSearchBackBarProduct = (
  query: string,
  page?: number,
  itemCount?: number,
  options?: any
) => {
  const result = useQuery<searchBackBarProductResult>(
    ['setting', 'backBar', 'products', query, page, itemCount],
    async () => await searchBackBarProduct(query, page, itemCount),
    options
  );
  return result;
};

export const useSearchBackBarEmploee = (query: string, options?: any) => {
  const result = useQuery<searchBackBarEmploeeProps>(
    ['setting', 'backBar', 'emploee', query],
    async () => await searchBackBarEmploee(query),
    options
  );
  return result;
};
