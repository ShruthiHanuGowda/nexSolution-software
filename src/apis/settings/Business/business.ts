import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { TBusinessDetails, TBusinessImages } from 'types/business';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';

export const useBusinessDetails = () => {
  const auth = useAtomValue(loginResponseAtom);
  const setErrorMessage = useSetAtom(globalErrorAtom);
  const setSuccessMessage = useSetAtom(globalSuccessAtom);
  const {
    data: businessDetails,
    isLoading: businessDetailsLoading,
    refetch: refetchBusinessDetails,
  } = useQuery<TBusinessDetails>({
    queryKey: ['business-details', auth?.accessToken],
    queryFn: () => axios.get(`${BASE_URL}/business`).then((x) => x.data),
    enabled: !!auth?.accessToken,
  });

  const {
    mutateAsync: changeBusinessDetails,
    isLoading: changeBusinessDetailsLoading,
  } = useMutation({
    mutationFn: (values: TBusinessDetails) =>
      axios.put(`${BASE_URL}/business`, values),
    onSuccess: () => {
      setSuccessMessage('Business details updated');
      refetchBusinessDetails();
    },
    onError:(e)=>{
      if (isAxiosError(e)) {
        setErrorMessage(e.response?.data?.error);
      }
    }
  });

  return {
    businessDetails,
    businessDetailsLoading,
    changeBusinessDetails,
    changeBusinessDetailsLoading,
  };
};

export const useGetBusinessImages = () => {
  const { data: businessImages, isLoading } = useQuery<TBusinessImages>({
    queryKey: ['business-images'],
    queryFn: () => axios.get(`${BASE_URL}/business/images`).then((x) => x.data),
  });
  return { businessImages, isLoading };
};

export const useEditBusinessProfile = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: editBusinessProfile, isLoading } = useMutation({
    mutationKey: ['update-business-profile'],
    mutationFn: (profile: string) =>
      axios.patch(`${BASE_URL}/business/profile`, { profile }),
    onSuccess: () => {
      queryClient.invalidateQueries(['business-images']);
      setAlert({
        open: true,
        message: 'Profile updated successfully!',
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
  return { editBusinessProfile, isLoading };
};

export const useEditBusinessCover = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: editBusinessCover, isLoading } = useMutation({
    mutationKey: ['update-business-cover'],
    mutationFn: (cover: string) =>
      axios.patch(`${BASE_URL}/business/cover`, { cover }),
    onSuccess: () => {
      queryClient.invalidateQueries(['business-images']);
      setAlert({
        open: true,
        message: 'Cover updated successfully!',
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
  return { editBusinessCover, isLoading };
};
