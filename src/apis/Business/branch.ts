import { useMutation, useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { TBranch } from 'types/business';

import { BASE_URL } from '@flyksoft/helpers/constants';

export const useGetBranchs = () => {
  const { data: branches, isLoading } = useQuery<TBranch[]>({
    queryKey: ['branches'],
    queryFn: () =>
      axios.get(`${BASE_URL}/branches`).then((x) => x.data.results),
  });

  return { branches, isLoading };
};

export const useEditBranch = () => {
  const queryClient = useQueryClient();
  const { mutateAsync: editBranch, isLoading } = useMutation({
    mutationFn: (branch: TBranch) => axios.put(`${BASE_URL}/branch`, branch),
    onSuccess: () => {
      queryClient.refetchQueries(['branches']);
    },
  });

  return {
    editBranch,
    isLoading,
  };
};

export const useToggleBranchActivation = () => {
  const queryClient = useQueryClient();
  const { mutateAsync: toggleBranchActivation, isLoading } = useMutation({
    mutationFn: (data: { branchID: TBranch['id']; isActive: boolean }) =>
      axios.patch(`${BASE_URL}/branch/${data.branchID}/active`, {
        isActive: data.isActive,
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['branches']);
    },
  });

  return {
    toggleBranchActivation,
    isLoading,
  };
};
