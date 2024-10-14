import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import {
  appointmentAtom,
  newAppintmentTimeAtom,
} from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';
import { appointmentInfoDrawerAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/AppointmentInfoDrawer';
import { ExistAppointmentNotifyModalAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/ExistAppointmentNotifyModal';
import { ExistAppointmentNotifyEditModalAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/WaitListDrawer/ExistAppointmentNotifyOnEditModal';

const createAppointment = async (
  branchId: string,
  appointment: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/appointment`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(appointment),
  });
  if (!response.ok) {
    throw new Error(response.status.toString());
  }
  return response.json() as Promise<{ id: string }>;
};
export const useCreateAppointment = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const [openModal, setOpenModal] = useAtom(ExistAppointmentNotifyModalAtom);
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);
  const setAppointmentModal = useSetAtom(newAppintmentTimeAtom);
  const setAppointmentInfo = useSetAtom(appointmentAtom);

  return useMutation(
    (appointment: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createAppointment(
        branchId!,
        appointment,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: (data) => {
        queryClient.refetchQueries('appointments');
        setAppointmentModal(false);
        setAppointmentInfoDrawer(data.id);
        setAppointmentInfo({});
      },
      onError: (error: Error) => {
        if (error.message === '412') {
          setOpenModal(true);
        }
      },
    }
  );
};


export interface GetAppointmentsResponse {
  businessWorkingHours: {
    specialHours: {
      date: string;
      endAt: string;
      isOpen: boolean;
      startAt: string;
      weekDay: number;
      [property: string]: any;
    }[];
    workingHours: {
      endAt: string;
      isOpen: boolean;
      startAt: string;
      weekDay: number;
      [property: string]: any;
    }[];
    [property: string]: any;
  };
  results: {
    employee?: {
      id: string;
      image?: string;
      name: string;
      workingHours: {
        date: string;
        isNotWorking: boolean;
        times: {
          endAt: string;
          startAt: string;
          [property: string]: any;
        }[];
        [property: string]: any;
      }[];
      [property: string]: any;
    };
    services?: {
      bufferTime?: {
        end: number;
        start: number;
        [property: string]: any;
      };
      customer: {
        image?: string;
        imageAlt: string;
        name: string;
        [property: string]: any;
      };
      date: string;
      endAt: string;
      finishingTime?: number;
      hasMembership: boolean;
      hasNote: boolean;
      hasRepeating: boolean;
      id: string;
      isOnline: boolean;
      item: string;
      processingTime?: number;
      service: string;
      startAt: string;
      status: "canceled" | "completed" | "confirmed" | "inService" | "waiting";
      [property: string]: any;
    }[];
    timeBlocks?: {
      date: string;
      endAt: string;
      id: string;
      isRepeat: boolean;
      reason: string;
      startAt: string;
      [property: string]: any;
    }[];
    [property: string]: any;
  }[];
  [property: string]: any;
}

const fetchAppointments = async (
  branchId: string,
  employeeIds: string[],
  resourceIds: string[],
  employeeCategoryIds: string[],
  startDate: string,
  endDate: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/get/appointments`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      employeeIds,
      resourceIds,
      employeeCategoryIds,
      startDate,
      endDate,
    }),
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<GetAppointmentsResponse>;
};


export const useGetAppointments = (
  employeeIds: string[],
  resourceIds: string[],
  employeeCategoryIds: string[],
  startDate: string,
  endDate: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    [
      'appointments',
      employeeIds,
      resourceIds,
      employeeCategoryIds,
      startDate,
      endDate,
      branchId,
    ],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchAppointments(
        branchId!,
        employeeIds,
        resourceIds,
        employeeCategoryIds,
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

export interface GetAppointmentResponse {
  addedBy: {
    firstName?: string;
    lastName?: string;
    [property: string]: any;
  };
  createdAt: string;
  customer?: {
    email?: string;
    firstName: string;
    id: string;
    image?: string;
    lastName: string;
    membership?: {
      expiersOn: string;
      id: string;
      name: string;
      [property: string]: any;
    }[];
    phone: {
      prefix: string,
      number: string,
    };
    [property: string]: any;
  };
  date: string;
  id: string;
  invoice: string;
  note?: string;
  repeating: {
    isActive: boolean;
    lastDate?: string;
    period?: number;
    [property: string]: any;
  };
  serviceAtHome?: boolean;
  services: {
    bufferTime?: {
      end: number;
      start: number;
      [property: string]: any;
    };
    currencyType: string;
    customizations?: {
      id?: string;
      max?: number;
      min?: number;
      options?: {
        duration?: number;
        id?: string;
        name?: string;
        price?: number;
        [property: string]: any;
      }[];
      required?: boolean;
      selectedOptions?: {
        currencyType?: string;
        description?: string;
        duration?: number;
        id?: string;
        name?: string;
        price?: number;
        [property: string]: any;
      }[];
      showIconOnCalendar?: boolean;
      [property: string]: any;
    }[];
    duration: number;
    employee: {
      firstName?: string;
      id?: string;
      lastName?: string;
      [property: string]: any;
    };
    endAt?: string;
    finishingTime?: number;
    id: string;
    price: number;
    processingTime?: number;
    resource: string;
    service: {
      id?: string;
      name?: string;
      [property: string]: any;
    };
    startAt?: string;
    [property: string]: any;
  }[];
  status: "completed" | "confirmed" | "inService" | "waiting";
  updatedAt?: string;
  updatedBy?: {
    firstName?: string;
    lastName?: string;
    [property: string]: any;
  };
  [property: string]: any;
}


const fetchAppointmentDetails = async (
  branchId: string,
  appointmentId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/details`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<GetAppointmentResponse>;
};
export const useGetAppointmentDetails = (appointmentId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['appointmentDetails', appointmentId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchAppointmentDetails(
        branchId!,
        appointmentId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!appointmentId && !!loginResponse?.accessToken,
    }
  );
};

const deleteAppointment = async (
  branchId: string,
  id: string,
  cancelType: string,
  isRepeating: string,
  cancelRepeatingType: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${id}?cancelType=${cancelType}&isRepeating=${isRepeating}&cancelRepeatingType=${cancelRepeatingType}`,
    {
      method: 'DELETE',
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteAppointment = (
  cancelType: string,
  isRepeating: string,
  cancelRepeatingType: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteAppointment(
        branchId!,
        id,
        cancelType,
        isRepeating,
        cancelRepeatingType,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const updateAppointmentStatus = async (
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (status: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateAppointmentStatus(
        branchId!,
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

const updateAppointment = async (
  branchId: string,
  appointment: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/appointment`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(appointment),
  });
  if (!response.ok) {
    throw new Error(response.status.toString());
  }
  return response.json();
};

export const useUpdateAppointment = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);
  const setOpenModal = useSetAtom(ExistAppointmentNotifyEditModalAtom);

  return useMutation(
    (appointment: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateAppointment(
        branchId!,
        appointment,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointmentDetails');
        queryClient.refetchQueries('appointments');
      },
      onError: (error: Error) => {
        if (error.message === '412') {
          setOpenModal(true);

        } else {
          setAlert({
            open: true,
            message: error instanceof Error ? error.message : 'An error occurred',
            severity: 'error',
          });
        }
      },
    }
  );
};

const updateAppointmentPosition = async (
  branchId,
  appointmentId: string,
  newPositionInfo: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/position`,
    {
      method: 'PUT',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPositionInfo),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useUpdateAppointmentPosition = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    ({
      appointmentId,
      newPositionInfo,
    }: {
      appointmentId: string;
      newPositionInfo: any;
    }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateAppointmentPosition(
        branchId,
        appointmentId,
        newPositionInfo,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('appointments');
        queryClient.invalidateQueries('appointmentDetails');
      },
      onError: (error) => {
        console.error('errrr2', error);
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );
};

const updateAppointmentDuration = async (
  branchId,
  appointmentId: string,
  itemId: string,
  duration: number,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/${itemId}/duration`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ duration }),
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useUpdateAppointmentDuration = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    ({
      appointmentId,
      itemId,
      duration,
    }: {
      appointmentId: string;
      itemId: string;
      duration: number;
    }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateAppointmentDuration(
        branchId,
        appointmentId,
        itemId,
        duration,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Successfully updated!',
          severity: 'success',
        });
        queryClient.invalidateQueries('appointments');
        queryClient.invalidateQueries('appointmentDetails');
      },
      onError: (error) => {
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );
};

const addRepeatingAppointment = async (
  branchId: string,
  appointmentId: string,
  repeatAppointment: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/appointment/${appointmentId}/repeating`,
    {
      method: 'POST',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(repeatAppointment),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useAddRepeatingAppointment = (appointmentId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (repeatAppointment: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addRepeatingAppointment(
        branchId!,
        appointmentId,
        repeatAppointment,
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

const fetchNotifications = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/notification`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as any;
};
export const useGetNotifications = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['notifications', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchNotifications(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
      refetchInterval: 1 * 60 * 1000, // Refetch every 1 minutes (60,000 milliseconds)
      refetchIntervalInBackground: true, // Optional: Refetch even when the tab is in the background
    }
  );
};

const acceptAppointment = async (
  branchId: string,
  appointmentId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/acceptAppointment`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: appointmentId,
    }),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};
export const useAcceptAppointment = (appointmentId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return acceptAppointment(
        branchId!,
        appointmentId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('notifications');
        queryClient.refetchQueries('appointments');
        setAlert({
          open: true,
          message: 'Appointment accepted!',
          severity: 'success',
        });
      },
      onError: (error) => {
        console.error('errrr2', error);
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );
};

const rejectAppointment = async (
  branchId: string,
  appointmentId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/rejectAppointment`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: appointmentId,
    }),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};
export const useRejectAppointment = (appointmentId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return rejectAppointment(
        branchId!,
        appointmentId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('notifications');
        setAlert({
          open: true,
          message: 'Appointment rejected!',
          severity: 'success',
        });
      },
      onError: (error) => {
        console.error('errrr2', error);
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );
};
