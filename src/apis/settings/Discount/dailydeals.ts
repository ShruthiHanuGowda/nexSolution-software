import { useMutation, useQueryClient } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { IDailyDeals } from 'types/Setting/Discount/DailyDeals';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddDailyDeals = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addDailyDeals,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (dailyDeals: IDailyDeals) =>
      axios.post(`${BASE_URL}/dailyDeals`, dailyDeals),
    onSuccess: () => {
      queryClient.invalidateQueries(['daily-deals']);
      setAlert({
        open: true,
        message: 'daily deals added successfully!',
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
    addDailyDeals,
    isLoading,
    isSuccess,
  };
};
