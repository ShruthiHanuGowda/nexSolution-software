import { useMutation, useQueryClient } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddBranch = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: addBranch, isLoading } = useMutation({
    mutationFn: (branch: Omit<TBranchUpload, 'id'>) =>
      axios.post(`${BASE_URL}/branch`, branch),
    onSuccess: () => {
      queryClient.refetchQueries(['branches']);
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
    addBranch,
    isLoading,
  };
};
