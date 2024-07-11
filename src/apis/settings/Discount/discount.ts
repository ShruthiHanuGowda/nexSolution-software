import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import dayjs from 'dayjs';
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
    mutationFn: (discount: IDiscount) => {
      // alert("ss")
      const discountTemp = {
        ...discount,
        startDate: dayjs(discount.startDate).format('YYYY-MM-DD'),
        expires: {
          ...discount.expires,
          date: discount.expires?.date
            ? dayjs(discount.expires?.date).format('YYYY-MM-DD')
            : discount.expires?.date,
        },
      };
      return axios.post(`${BASE_URL}/discount`, discountTemp);
    },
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

const fetchDiscounts = async (page: number, token: string) => {
  const response = await fetch(
    `${BASE_URL}/discounts?page=${page}&itemCount=10`,
    {
      headers: {
        token: token,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetDiscounts = (page: number) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['discounts', page],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchDiscounts(page, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchDiscountDetail = async (
  discountID: string,
  token: string
): Promise<{}> => {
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
    ['discount-details', discountID],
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
    mutationFn: (discount: IDiscount) => {
      const discountTemp = {
        ...discount,
        startDate: discount.startDate
          ? dayjs(String(discount.startDate)).format('YYYY-MM-DD')
          : discount.startDate,
        expires: {
          ...discount.expires,
          date:
            discount.expires?.date !== ''
              ? dayjs(String(discount.expires?.date)).format('YYYY-MM-DD')
              : null,
        },
      };
      alert(dayjs(discount.startDate));
      return axios.put(`${BASE_URL}/discount`, discountTemp);
    },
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

export const useDuplicateDiscount = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: duplicateDiscountHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['duplicate-discount'],
    mutationFn: (discountID: string) =>
      axios.post(`${BASE_URL}/duplicateDiscount`, { id: discountID }),
    onSuccess: () => {
      queryClient.invalidateQueries(['discounts']);
      queryClient.invalidateQueries(['discount-details']);
      setAlert({
        open: true,
        message: 'discount duplicated successfully!',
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
  return { duplicateDiscountHandler, isLoading, isSuccess };
};
