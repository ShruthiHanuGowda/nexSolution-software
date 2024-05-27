import { useMutation } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { IDiscount } from 'types/Setting/Discount/Discount';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddDiscount = () => {
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addDiscount,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (discount: IDiscount) =>
      axios.post(`${BASE_URL}/discount`, discount),
    onSuccess: () => {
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
