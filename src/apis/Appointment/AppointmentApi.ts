import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const createAppointment = async (appointment: any, token: string) => {
  const response = await fetch(`${BASE_URL}/appointment`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(appointment),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useCreateAppointment = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation(
    (appointment: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createAppointment(appointment, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('brands');
        // queryClient.refetchQueries('categories');
        // navigate('../add-product');
      },
      onError: (error) => {
        console.error('errrr2', error);
      },
    }
  );
};

const fetchAppointments = async (
  employeeIds,
  resourceIds,
  serviceCategoryIds,
  startDate,
  endDate,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/get/appointments`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      employeeIds,
      resourceIds,
      serviceCategoryIds,
      startDate,
      endDate,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetAppointments = (
  employeeIds,
  resourceIds,
  serviceCategoryIds,
  startDate,
  endDate
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    [
      'appointments',
      employeeIds,
      resourceIds,
      serviceCategoryIds,
      startDate,
      endDate,
    ],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchAppointments(
        employeeIds,
        resourceIds,
        serviceCategoryIds,
        startDate,
        endDate,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchAppointmentDetails = async (
  appointmentId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/details`,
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
export const useGetAppointmentDetails = (appointmentId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['appointmentDetails', appointmentId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchAppointmentDetails(appointmentId, loginResponse?.accessToken);
    },
    {
      enabled: !!appointmentId && !!loginResponse?.accessToken,
    }
  );
};
