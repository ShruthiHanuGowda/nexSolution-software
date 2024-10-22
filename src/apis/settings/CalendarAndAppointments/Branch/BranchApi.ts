import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  ICancellations,
  IDisplayPreferencesRes,
  INotWorking,
  ISchedulingOptions,
  IStartWeek,
  IVisibilityCanceledAppointments,
  IVisibleHour,
} from 'types/Setting/CalendarAndAppointments/CalendarAndAppointments';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { selectedBranchAtom } from 'store/jotai/branch';
export const useGetBranchDisplayPreferencesQuery = () => {
  const selectedBranch = useAtomValue(selectedBranchAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  return useQuery<IDisplayPreferencesRes>(
    ['display-preferences', selectedBranch],
    () =>
      axios.get(`${BASE_URL}/branch/displayPreferences`, {
        headers: {
          branchId: selectedBranch?.id,
        },
      }).then((x) => x.data),
    {
      enabled: !!loginResponse?.accessToken,
      onSuccess: () => {
        queryClient.invalidateQueries('appointments');
      },
    }
  );
};

export const useEditVisibleHours = () => {
  const queryClient = useQueryClient();
  const selectedBranch = useAtomValue(selectedBranchAtom);
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditVisibleHours,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['visible-hours'],
    mutationFn: (body: IVisibleHour) =>
      axios.put(`${BASE_URL}/branch/visibleHours`, body, {
        headers: {
          branchId: selectedBranch?.id,
        },
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['display-preferences'], { exact: false });
      queryClient.refetchQueries(['appointments'], { exact: false });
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
  return { handleEditVisibleHours, isLoading, isSuccess };
};

export const useEditBusinessStartWeek = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessStartWeek,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['business-start-week'],
    mutationFn: (body: IStartWeek) =>
      axios.patch(`${BASE_URL}/business/startWeek`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['display-preferences']);
      setAlert({
        open: true,
        message: 'start of week edited successfully!',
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
  return { handleEditBusinessStartWeek, isLoading, isSuccess };
};

export const useEditBusinessVisibilityCanceledAppointments = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessVisibilityCanceledAppointments,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['visible-hours'],
    mutationFn: (body: IVisibilityCanceledAppointments) =>
      axios.patch(`${BASE_URL}/business/visibilityCanceledAppointments`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['v-canceled-appointments']);
      setAlert({
        open: true,
        message: 'visibility canceled appointments edited successfully!',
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
    handleEditBusinessVisibilityCanceledAppointments,
    isLoading,
    isSuccess,
  };
};

export const useEditSpecialHours = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditSpecialHours,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['special-hours'],
    mutationFn: (body: IVisibilityCanceledAppointments) =>
      axios.put(`${BASE_URL}/branch/specialHours`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['display-preferences']);
      setAlert({
        open: true,
        message: 'special hours edited successfully!',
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
  return { handleEditSpecialHours, isLoading, isSuccess };
};

export const useGetSchedilingOptionsQuery = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<ISchedulingOptions>(
    ['scheduling-options'],
    () =>
      axios.get(`${BASE_URL}/business/schedulingOptions`).then((x) => x.data),
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useEditBusinessCalendarTimeSize = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessCalendarTimeSize,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['visible-hours'],
    mutationFn: (body: { calendarTimeSize: number }) =>
      axios.patch(`${BASE_URL}/business/CalendarTimeSize`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['scheduling-options'], { exact: false });
      setAlert({
        open: true,
        message: 'calendar time size edited successfully!',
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
    handleEditBusinessCalendarTimeSize,
    isLoading,
    isSuccess,
  };
};

export const useEditBusinessBufferTime = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessBufferTime,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['visible-hours'],
    mutationFn: (body: { isActive: boolean; showOnCalendar: boolean }) =>
      axios.patch(`${BASE_URL}/business/bufferTime`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['scheduling-options'], { exact: false });
      setAlert({
        open: true,
        message: 'buffer time edited successfully!',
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
    handleEditBusinessBufferTime,
    isLoading,
    isSuccess,
  };
};

export const useEditBusinessProcessingAndFinishingTime = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessProcessingAndFinishingTime,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['visible-hours'],
    mutationFn: (body: { isActive: boolean; showOnCalendar: boolean }) =>
      axios.patch(`${BASE_URL}/business/processingAndFinishingTime`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['scheduling-options'], { exact: false });
      setAlert({
        open: true,
        message: 'processing and finishing time edited successfully!',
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
    handleEditBusinessProcessingAndFinishingTime,
    isLoading,
    isSuccess,
  };
};

export const useEditBusinessCancellationPolicy = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessCancellationPolicy,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['cancellation-policy'],
    mutationFn: (body: { emailAndOnline: string; textMessage: string }) =>
      axios.patch(`${BASE_URL}/business/cancellationPolicy`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['cancellation-options']);
      setAlert({
        open: true,
        message: 'cancellation policy edited successfully!',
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
    handleEditBusinessCancellationPolicy,
    isLoading,
    isSuccess,
  };
};

export const useGetCancellationOptionsQuery = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<ICancellations>(
    ['cancellation-options'],
    () =>
      axios.get(`${BASE_URL}/business/cancellationOptions`).then((x) => x.data),
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useEditBusinessSelfCancellation = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessSelfCancellation,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['self-cancellation'],
    mutationFn: (body: { selfCancellationDuration: number }) =>
      axios.patch(`${BASE_URL}/business/selfCancellation`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['cancellation-options']);
      setAlert({
        open: true,
        message: 'self cancellation edited successfully!',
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
    handleEditBusinessSelfCancellation,
    isLoading,
    isSuccess,
  };
};

export const useEditBusinessLateCancellation = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleEditBusinessLateCancellation,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['late-cancellation'],
    mutationFn: (body: { lateCancellationDuration: number }) =>
      axios.patch(`${BASE_URL}/business/lateCancellation`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['cancellation-options']);
      setAlert({
        open: true,
        message: 'late cancellation edited successfully!',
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
    handleEditBusinessLateCancellation,
    isLoading,
    isSuccess,
  };
};

export const useCreateNotWorking = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateNotWorking,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-not-working'],
    mutationFn: (body: INotWorking) =>
      axios.post(`${BASE_URL}/quick/notWorking`, body),
    onSuccess: () => {
      setAlert({
        open: true,
        message: `not working created successfully!`,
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
  return { handleCreateNotWorking, isLoading, isSuccess };
};
