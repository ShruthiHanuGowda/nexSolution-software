import { useMutation, useQuery, useQueryClient } from 'react-query';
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
  return useMutation(
    (appointment: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createAppointment(appointment, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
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

const deleteAppointment = async (id: string, token: string) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${id}?cancelType=delete&isRepeating=false`,
    {
      method: 'DELETE',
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

export const useDeleteAppointment = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteAppointment(id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const updateAppointmentStatus = async (
  status: string,
  appointmentId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/status`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        appointmentStatus: status,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAppointmentStatusUpdate = (appointmentId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (status: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateAppointmentStatus(
        status,
        appointmentId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointmentDetails');
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const updateAppointment = async (appointment: any, token: string) => {
  const response = await fetch(`${BASE_URL}/appointment`, {
    method: 'PUT',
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

export const useUpdateAppointment = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (appointment: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateAppointment(appointment, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointmentDetails');
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const updateEmployeeAppointment = async (
  appointmentId: string,
  itemId: string,
  employeeId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/${itemId}/employee`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        employee: employeeId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useUpdateAppointmentEmployee = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  return useMutation(
    ({
      appointmentId,
      itemId,
      employeeId,
    }: {
      appointmentId: string;
      itemId: string;
      employeeId: string;
    }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateEmployeeAppointment(
        appointmentId,
        itemId,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
      onError: (error) => {
        console.error('errrr2', error);
      },
    }
  );
};
