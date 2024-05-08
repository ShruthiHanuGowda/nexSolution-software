import { useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { getErrorText } from 'helpers/timeclock';
import { useSetAtom } from 'jotai';
import { TAddMembership } from 'types/membership';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddMembership = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: addMembership } = useMutation({
    mutationKey: ['addMembership'],
    mutationFn: (data: TAddMembership) => {
      return axios.post(`${BASE_URL}/membership`, data);
    },
    onSuccess: () => {
      setAlert({
        open: true,
        severity: 'success',
        message: 'Membership added successfully!',
      });
      queryClient.invalidateQueries(['memberships']);
      queryClient.invalidateQueries(['membership']);
    },
    onError: (e) => {
      setAlert({
        open: true,
        severity: 'error',
        message: getErrorText(e),
      });
    },
  });

  return { addMembership };
};
