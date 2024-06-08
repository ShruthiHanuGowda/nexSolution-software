import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { IResource, IResourceWorkingHours } from 'types/Resource/Resource';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddResource = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addResourceHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (resource: IResource) =>
      axios.post(`${BASE_URL}/resource`, resource),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-resources']);
      queryClient.refetchQueries(['resources']);
      setAlert({
        open: true,
        message: 'resource added successfully!',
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
    addResourceHandler,
    isLoading,
    isSuccess,
  };
};

const fetchGroupResources = async (token: string, branchId: string) => {
  const response = await fetch(`${BASE_URL}/resourceGroups`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetGroupResource = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    ['setting-group-resources'],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchGroupResources(loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useAddResourceGroup = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addResourceGroupHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (resourceGroup: string) =>
      axios.post(`${BASE_URL}/resourceGroup`, { name: resourceGroup }),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resources']);
      setAlert({
        open: true,
        message: 'resource group added successfully!',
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
    addResourceGroupHandler,
    isLoading,
    isSuccess,
  };
};

const fetchResources = async (token: string, branchId: string | undefined) => {
  const response = await fetch(`${BASE_URL}/resources`, {
    headers: {
      token: token,
      branchId: branchId || '',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetResources = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    ['resources'],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchResources(loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchResourceGroupDetail = async (resourceID: string, token: string) => {
  const response = await fetch(
    `${BASE_URL}/resourceGroup/${resourceID}/details`,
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

export const useGetResourceGroupDetails = (resourceID: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<{ name: string; id: string; showInCalendar: boolean }>(
    ['resource-details', resourceID],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchResourceGroupDetail(resourceID, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useDeleteResourceGroup = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deleteResourceGroupHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-setting-group-resources'],
    mutationFn: (resourceID: string) =>
      axios.delete(`${BASE_URL}/resourceGroup/${resourceID}`),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resource-details']);
      queryClient.refetchQueries(['resources']);
      setAlert({
        open: true,
        message: 'resource group deleted successfully!',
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
  return { deleteResourceGroupHandler, isLoading, isSuccess };
};

export const useEditResourceGroup = (resGrpId: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: editResourceGroupHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-resource-group'],
    mutationFn: (resourceGroupName: string) =>
      axios.patch(`${BASE_URL}/resourceGroup/${resGrpId}/name`, {
        name: resourceGroupName,
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resource-details']);
      queryClient.refetchQueries(['resources']);
      setAlert({
        open: true,
        message: 'resource group updated successfully!',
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
  return { editResourceGroupHandler, isLoading, isSuccess };
};

export const useEditResourceGroupShowInCalendar = (resGrpId: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: editResourceGroupShowInCalendarHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-resource-group'],
    mutationFn: (show: boolean) =>
      axios.patch(`${BASE_URL}/resourceGroup/${resGrpId}/showInCalendar`, {
        showInCalendar: show,
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resource-details']);
      queryClient.refetchQueries(['resources']);
      setAlert({
        open: true,
        message: 'resource group show in calendar updated successfully!',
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
  return { editResourceGroupShowInCalendarHandler, isLoading, isSuccess };
};

export const useEditResourceUseType = (resId: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: editResourceUseType,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-resource-group'],
    mutationFn: (useTypeBody: { useType: string; numberAtATime: number }) =>
      axios.patch(`${BASE_URL}/resource/${resId}/useType`, useTypeBody),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resource-details']);
      queryClient.refetchQueries(['setting-resource-details']);
      setAlert({
        open: true,
        message: 'resource use type updated successfully!',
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
  return { editResourceUseType, isLoading, isSuccess };
};

export const useEditResourceAvailableType = (resId: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: editResourceAvailableType,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-resource-group-available-type'],
    mutationFn: (useTypeBody: string) =>
      axios.patch(`${BASE_URL}/resource/${resId}/availableType`, {
        availableType: useTypeBody,
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resource-details']);
      queryClient.refetchQueries(['setting-resource-details']);
      setAlert({
        open: true,
        message: 'resource available type updated successfully!',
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
  return { editResourceAvailableType, isLoading, isSuccess };
};

export const useDeleteResource = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deleteResourceHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-setting-resources'],
    mutationFn: (resourceID: string) =>
      axios.delete(`${BASE_URL}/resource/${resourceID}`),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-group-resources']);
      queryClient.refetchQueries(['resource-details']);
      queryClient.refetchQueries(['resources']);
      setAlert({
        open: true,
        message: 'resource deleted successfully!',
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
  return { deleteResourceHandler, isLoading, isSuccess };
};

const fetchResourceDetail = async (resourceID: string, token: string) => {
  const response = await fetch(`${BASE_URL}/resource/${resourceID}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetResourceDetails = (resourceID: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<{ name: string; id: string; showInCalendar: boolean }>(
    ['setting-resource-details', resourceID],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchResourceDetail(resourceID, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useGetResourceWorkingHours = (
  resourceID: string,
  startDate: string,
  endDate: string
) => {
  const setAlert = useSetAtom(alertAtom);
  const {
    data: resourceWorkingHours,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['workingHours', startDate, endDate],
    queryFn: () =>
      axios
        .get(
          `${BASE_URL}/resource/${resourceID}/workingHours?startDate=${startDate}&endDate=${endDate}`
        )
        .then((x) => x.data),
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
    onSuccess: () => {},
  });
  return { resourceWorkingHours, isLoading, isError };
};

export const useGetResourceWorkingHoursOfDate = (
  resourceID: string,
  date: string
) => {
  const setAlert = useSetAtom(alertAtom);
  const {
    data: resourceWorkingHoursOfDate,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['date-workingHours', date],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/resource/${resourceID}/workingHour/${date}`)
        .then((x) => x.data),
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
    onSuccess: () => {},
  });
  return { resourceWorkingHoursOfDate, isLoading, isError };
};

export const useAddResourceWorkingHours = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addResourceWorkingHours,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (resWrkHours: IResourceWorkingHours) =>
      axios.post(`${BASE_URL}/resource/workingHours`, resWrkHours),
    onSuccess: () => {
      queryClient.refetchQueries(['date-workingHours']);
      queryClient.refetchQueries(['workingHours']);
      setAlert({
        open: true,
        message: 'resource working hours added successfully!',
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
    addResourceWorkingHours,
    isLoading,
    isSuccess,
  };
};

export const useEditResource = (resourceId: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditResource,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-package'],
    mutationFn: (body: any) => axios.put(`${BASE_URL}/resource`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['setting-resources']);
      queryClient.refetchQueries(['resources']);
      queryClient.refetchQueries(['setting-resource-details', resourceId]);
      setAlert({
        open: true,
        message: 'resource edited successfully!',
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
  return { handleEditResource, isLoading, isSuccess };
};

export const useGetResourceService = (resourceID: string) => {
  const setAlert = useSetAtom(alertAtom);
  const {
    data: resourceServices,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['resource-service'],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/resource/${resourceID}/services`)
        .then((x) => x.data),
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
    onSuccess: () => {},
  });
  return { resourceServices, isLoading, isError };
};

export const useDeleteWorkingHour = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deleteResourceWorkingHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-setting-resources-workinghour'],
    mutationFn: (resourceID: string, date: string) =>
      axios.delete(`${BASE_URL}/resource/${resourceID}/workingHour/${date}`),
    onSuccess: () => {
      queryClient.refetchQueries(['date-workingHours']);
      queryClient.refetchQueries(['workingHours']);
      setAlert({
        open: true,
        message: 'resource working hour deleted successfully!',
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
  return { deleteResourceWorkingHandler, isLoading, isSuccess };
};
