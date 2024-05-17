import { useMutation, useQuery, useQueryClient } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useCreatePackageSetup = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreatePackageSetup,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-package-setup'],
    mutationFn: (body) => axios.post(`${BASE_URL}/package`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['packages']);
      setAlert({
        open: true,
        message: `Package setup created successfully!`,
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
  return { handleCreatePackageSetup, isLoading, isSuccess };
};

export const useGetPackages = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['packages'],
    queryFn: () => axios.get(`${BASE_URL}/packages/`).then((x) => x.data),
  });

  return { data, isLoading };
};

export const useGetPackageSettingsDetails = (id?: string) => {
  const { data: packageDetail, isLoading } = useQuery({
    queryKey: ['package', id],
    queryFn: () =>
      axios.get(`${BASE_URL}/package/${id}/details`).then((x) => x.data),
    enabled: !!id,
  });

  return { packageDetail, isLoading };
};

export const useEditPackage = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: handleEditPackage, isLoading } = useMutation({
    mutationKey: ['update-package'],
    mutationFn: (body: any) => axios.put(`${BASE_URL}/package`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['packages']);
      queryClient.refetchQueries(['package']);
      setAlert({
        open: true,
        message: 'package edited successfully!',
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
  return { handleEditPackage, isLoading };
};
