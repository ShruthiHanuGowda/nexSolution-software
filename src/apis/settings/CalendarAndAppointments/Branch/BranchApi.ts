import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  IDisplayPreferencesRes,
  IVisibleHour,
} from 'types/Setting/CalendarAndAppointments/CalendarAndAppointments';

import { BASE_URL } from '@flyksoft/helpers/constants';
export const useGetBranchDisplayPreferencesQuery = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<IDisplayPreferencesRes>(
    ['display-preferences'],
    () =>
      axios.get(`${BASE_URL}/branch/displayPreferences`).then((x) => x.data),
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useEditVisibleHours = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: handleEditVisibleHours, isLoading } = useMutation({
    mutationKey: ['display-preferences'],
    mutationFn: (body: IVisibleHour) =>
      axios.put(`${BASE_URL}/branch/visibleHours`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['visible']);
      setAlert({
        open: true,
        message: 'visible hours edited successfully!',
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
  return { handleEditVisibleHours, isLoading };
};
