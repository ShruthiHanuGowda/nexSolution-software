import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { IDiscount } from 'types/Setting/Discount/Discount';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddDiscount = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addDiscount,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (discount: IDiscount) =>
      axios.post(`${BASE_URL}/discount`, discount),
    onSuccess: () => {
      queryClient.invalidateQueries(['discounts']);
      setAlert({
        open: true,
        message: 'discount added successfully!',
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
    addDiscount,
    isLoading,
    isSuccess,
  };
};

const fetchDiscounts = async (token: string) => {
  const response = await fetch(`${BASE_URL}/discounts?page=1&itemCount=100`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetDiscounts = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['discounts'],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchDiscounts(loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchDiscountDetail = async (discountID: string, token: string) => {
  const response = await fetch(`${BASE_URL}/discount/${discountID}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetDiscountDetails = (discountID: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['discount-details'],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchDiscountDetail(discountID, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useEditDiscount = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: editDiscountHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-discount'],
    mutationFn: (discount: IDiscount) =>
      axios.put(`${BASE_URL}/discount`, discount),
    onSuccess: () => {
      queryClient.invalidateQueries(['discounts']);
      queryClient.invalidateQueries(['discount-details']);
      setAlert({
        open: true,
        message: 'discount updated successfully!',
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
  return { editDiscountHandler, isLoading, isSuccess };
};

export const useDeleteDiscount = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deleteDiscountHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-discount'],
    mutationFn: (discountId: string) =>
      axios.delete(`${BASE_URL}/discount/${discountId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['discounts']);
      queryClient.invalidateQueries(['discount-details']);
      setAlert({
        open: true,
        message: 'discount deleted successfully!',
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
  return { deleteDiscountHandler, isLoading, isSuccess };
};
