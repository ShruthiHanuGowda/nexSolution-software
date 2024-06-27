import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  MSABSendForAllBookingsEmailOptionsApi,
  MSABSendForAllBookingsEmailOptionsRequest,
  MSABSendForAllBookingsTextOptionsApi,
  MSABSendForAllBookingsTextOptionsRequest,
  appointmentBookedResponse,
  messageSettingsAppointmentBookedApi,
} from './AppointmentBookedApi';

export const useMessageSettingsAppointmentBooked = (options?: any) => {
  const result = useQuery<appointmentBookedResponse>(
    ['messageSettings', 'AppointmentBooked'],
    async () => await messageSettingsAppointmentBookedApi(),
    options
  );
  return result;
};

export const useMSABSendForAllBookingsEmailOptions = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: [
      'messageSettings',
      'AppointmentBooked',
      'MSABSendForAllBookingsEmailOptionsApi',
    ],
    mutationFn: async (data: MSABSendForAllBookingsEmailOptionsRequest) => {
      await MSABSendForAllBookingsEmailOptionsApi(data);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['messageSettings', 'AppointmentBooked'],
      });
      setAlert({
        open: true,
        message: `AppointmentBooked update successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'AppointmentBooked update unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};

export const useMSABSendForAllBookingsTextOptions = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationKey: [
      'messageSettings',
      'AppointmentBooked',
      'MSABSendForAllBookingsTextOptionsApi',
    ],
    mutationFn: async (data: MSABSendForAllBookingsTextOptionsRequest) => {
      await MSABSendForAllBookingsTextOptionsApi(data);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['messageSettings', 'AppointmentBooked'],
      });
      setAlert({
        open: true,
        message: `AppointmentBooked update successfully!`,
        severity: 'success',
      });
    },
    onError: (e: any) => {
      console.log(e);
      setAlert({
        open: true,

        message: `${e.response.data.error ? e.response.data.error : 'AppointmentBooked update unsuccessfully!'}`,
        severity: 'error',
      });
    },
  });
  return { isLoading, isSuccess, mutateAsync };
};
