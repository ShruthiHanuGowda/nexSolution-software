import { useMutation, useQuery, useQueryClient } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { CampaignFormValues } from 'types/Campaign/Campaign';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useCreateCampaign = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateCampaign,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-campaign-setup'],
    mutationFn: (body: CampaignFormValues) =>
      axios.post(`${BASE_URL}/campaign`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['campaigns']);
      setAlert({
        open: true,
        message: `campaign created successfully!`,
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
  return { handleCreateCampaign, isLoading, isSuccess };
};

export const useGetCampaigns = (page: number, query: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ['campaigns', page, query],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/campaigns?page=${page}&itemCount=10&query=${query}`)
        .then((x) => x.data),
  });

  return { data, isLoading };
};

export const useGetCampaignDetails = (id?: string) => {
  const { data: campaignDetail, isLoading } = useQuery({
    queryKey: ['campaign-detail', id],
    queryFn: () =>
      axios.get(`${BASE_URL}/campaign/${id}/details`).then((x) => x.data),
    enabled: !!id,
  });
  return { campaignDetail, isLoading };
};

export const useDuplicateCampaign = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleDuplicateCampaign,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['duplicate-campaign-setup'],
    mutationFn: (campaignId: string) =>
      axios.post(`${BASE_URL}/duplicateCampaign`, { id: campaignId }),
    onSuccess: () => {
      queryClient.refetchQueries(['campaigns']);
      setAlert({
        open: true,
        message: `campaign created successfully!`,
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
  return { handleDuplicateCampaign, isLoading, isSuccess };
};

export const useCreatePhotoCampaign = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreatePhoto,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-photo-campaign'],
    mutationFn: (image: File) => {
      const form = new FormData();
      form.append('image', image);
      return axios.post(`${BASE_URL}/photo`, form, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    },
    onSuccess: () => {
      queryClient.refetchQueries(['photos']);
      setAlert({
        open: true,
        message: `photo created successfully!`,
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
  return { handleCreatePhoto, isLoading, isSuccess };
};

export const useGetPhotos = (page: number) => {
  const { data, isLoading } = useQuery({
    queryKey: ['photos', page],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/photos?page=${page}&itemCount=10`)
        .then((x) => x.data),
  });

  return { data, isLoading };
};

export const useDeletePhoto = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deletePhotoHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-photo'],
    mutationFn: (photoID: string) =>
      axios.delete(`${BASE_URL}/photo/${photoID}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['photos']);
      setAlert({
        open: true,
        message: 'photo deleted successfully!',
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
  return { deletePhotoHandler, isLoading, isSuccess };
};

export const useEditCampaign = (id: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditCampaign,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-campaign'],
    mutationFn: (body: CampaignFormValues & { id: string }) =>
      axios.put(`${BASE_URL}/campaign`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['campaigns']);
      queryClient.refetchQueries(['campaign-detail', id]);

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
  return { handleEditCampaign, isLoading, isSuccess };
};
