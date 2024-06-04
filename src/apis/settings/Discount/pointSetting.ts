import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { useMutation, useQueryClient } from 'react-query';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { IPointSetting } from 'types/Setting/Discount/PointSetting';

export const useAddPointSetting = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addPointSetting,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (pointsetting: IPointSetting) =>
    axios.post(`${BASE_URL}/point`, pointsetting),
    onSuccess: () => {
      queryClient.invalidateQueries(['point-setting']);
      setAlert({
        open: true,
        message: 'point setting added successfully!',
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
    addPointSetting,
    isLoading,
    isSuccess,
  };
};