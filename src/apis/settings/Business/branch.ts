import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { TBranch, TBranchUpload } from 'types/business';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useGetBranches = () => {
  const { data: branches, isLoading } = useQuery<TBranch[]>({
    queryKey: ['branches'],
    queryFn: () =>
      axios.get(`${BASE_URL}/branches`).then((x) => x.data.results),
  });

  return { branches, isLoading };
};
export const useGetBranchesList = () => {
  const { data: branches, isLoading } = useQuery<TBranch[]>({
    queryKey: ['branchesList'],
    queryFn: () =>
      axios.get(`${BASE_URL}/branches/list`).then((x) => x.data.results),
  });

  return { branches, isLoading };
};

export const useEditBranch = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: editBranch, isLoading } = useMutation({
    mutationFn: (branch: TBranchUpload) =>
      axios.put(`${BASE_URL}/branch`, branch),
    onSuccess: () => {
      queryClient.refetchQueries(['branches']);
      queryClient.refetchQueries(['branch']);
      setAlert({
        open: true,
        message: 'Branch updated successfully',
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
    editBranch,
    isLoading,
  };
};

export const useGetServiceID = (branchId?: string) => {
  console.log("branchId", branchId)
  const setAlert = useSetAtom(alertAtom);
  const { data: branch, isLoading } = useQuery({
    queryKey: ['branch', branchId],
    queryFn: () =>
      axios.get(`${BASE_URL}/service/${branchId}/details`).then((x) => x.data),
    enabled: !!branchId,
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

  console.log("branchbranch", branch)

  return {
    branch,
    isLoading,
  };
};

export const useAddBranch = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: addBranch, isLoading } = useMutation({
    mutationFn: (branch: Omit<TBranchUpload, 'id'>) =>
      axios.post(`${BASE_URL}/branch`, branch),
    onSuccess: () => {
      queryClient.refetchQueries(['branches']);
      setAlert({
        open: true,
        message: 'Branch added successfully',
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
    addBranch,
    isLoading,
  };
};


export const useGetBranch = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);
  const { data: branch, isLoading } = useQuery({
    queryKey: ['branch', branchId],
    queryFn: () =>
      axios.get(`${BASE_URL}/branch/${branchId}/details`).then((x) => x.data),
    enabled: !!branchId,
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
    branch,
    isLoading,
  };
};
export const useGetBranchID = (branchId?: string) => {
  const setAlert = useSetAtom(alertAtom);
  const { data: branch, isLoading } = useQuery({
    queryKey: ['branch', branchId],
    queryFn: () =>
      axios.get(`${BASE_URL}/branch/${branchId}/details`).then((x) => x.data),
    enabled: !!branchId,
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
    branch,
    isLoading,
  };
};

export const useToggleBranchActivation = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: toggleBranchActivation, isLoading } = useMutation({
    mutationFn: (data: { branchID: TBranch['id']; isActive: boolean }) =>
      axios.patch(`${BASE_URL}/branch/${data.branchID}/active`, {
        isActive: data.isActive,
      }),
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
    toggleBranchActivation,
    isLoading,
  };
};
