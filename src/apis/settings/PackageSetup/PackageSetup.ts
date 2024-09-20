import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { IManualPackageDetail } from 'types/manualPackage/manualPackage';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useNavigate } from 'react-router-dom';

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


export interface PackageDetailsResponse {
  branch: {
    id: string,
    name: string,
  };
  description: string;
  currencyType: string;
  expireMonths: number;
  initialPayments: {
    discount?: number;
    isActive?: boolean;
    [property: string]: any;
  };
  items: {
    id: string;
    itemPrice: number;
    price: number;
    products: {
      id: string;
      name: string;
      [property: string]: any;
    }[];
    quantity: number;
    services: {
      id: string;
      name: string;
      [property: string]: any;
    }[];
    [property: string]: any;
  }[];
  name: string;
  pointsReward: number;
  price: number;
  showOnline: boolean;
  vat: {
    id: string,
    amount: number
  };
  [property: string]: any;
}



export const useGetPackageSettingsDetails = (id?: string) => {
  const { data: packageDetail, isLoading } = useQuery({
    queryKey: ['package', id],
    queryFn: () =>
      axios.get(`${BASE_URL}/package/${id}/details`).then((x) => x.data as PackageDetailsResponse),
    enabled: !!id,
  });

  return { packageDetail, isLoading };
};

export const useEditPackage = (id: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditPackage,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-package'],
    mutationFn: (body: any) => axios.put(`${BASE_URL}/package`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['packages']);
      queryClient.refetchQueries(['package', id]);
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
  return { handleEditPackage, isLoading, isSuccess };
};

export const useCreateManualPackage = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateManualPackage,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-manual-package'],
    mutationFn: (body) => axios.post(`${BASE_URL}/manualPackage`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['manual-packages']);
      setAlert({
        open: true,
        message: `Manual Package created successfully!`,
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
  return { handleCreateManualPackage, isLoading, isSuccess };
};

export const useGetManualPackages = (page: number) => {
  const { data, isLoading } = useQuery({
    queryKey: ['manual-packages', page],
    queryFn: () =>
      axios.get(`${BASE_URL}/manualPackages?page=${page}`).then((x) => x.data),
  });

  return { data, isLoading };
};

export const useDeleteManualPackage = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deleteManualPackageHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-manual-package'],
    mutationFn: (manualPId: string) =>
      axios.delete(`${BASE_URL}/manualPackage/${manualPId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['manual-packages']);
      setAlert({
        open: true,
        message: 'manual package deleted successfully!',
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
  return { deleteManualPackageHandler, isLoading, isSuccess };
};

export const useGetManualPackageDetails = (id?: string) => {
  const { data: manualPackageDetail, isLoading } =
    useQuery<IManualPackageDetail>({
      queryKey: ['manual-package', id],
      queryFn: () =>
        axios
          .get(`${BASE_URL}/manualPackage/${id}/details`)
          .then((x) => x.data),
      enabled: !!id,
    });

  return { manualPackageDetail, isLoading };
};

export const useDeletePackage = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const navigate = useNavigate();
  const {
    mutateAsync: deletePackageHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-package'],
    mutationFn: (PId: string) =>
      axios.delete(`${BASE_URL}/package/${PId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['packages']);
      setAlert({
        open: true,
        message: 'package deleted successfully!',
        severity: 'success',
      });
      navigate('/en/setting/package_setup');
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
  return { deletePackageHandler, isLoading, isSuccess };
};