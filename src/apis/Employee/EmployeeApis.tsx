import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { INotificationOptions } from 'types';
import { TPaginatedAPIResult } from 'types/common';
import { TEmployee } from 'types/Employee/common';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const fetchEmployees = async (
  //   query: string,
  //   page: string,
  //   itemCount: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employees?showArchived=false&query=&page=1&itemCount=100`,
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
export const useGetEmployees = (query?: string, archived?: boolean) => {
  const selectebranchId = useAtomValue(selectedBranchIdAtom);
  return useQuery<TPaginatedAPIResult<TEmployee>>({
    queryKey: ['employees', archived, query],
    queryFn: () =>
      axios
        .get(
          `${BASE_URL}/employees?showArchived=${archived}&page=1&itemCount=100`,
          {
            params: { query: query || undefined },
          }
        )
        .then((x) => x.data),
  });
};

const fetchEmployeeDetails = async (employeeId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/employee/${employeeId}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetEmployeeDetails = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['employeeDetails', employeeId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeDetails(employeeId, loginResponse?.accessToken);
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const fetchEmployeeServices = async (employeeId: string, token: string) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/servicesInformation`,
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
export const useGetEmployeeServices = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['employeeServices', employeeId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeServices(employeeId, loginResponse?.accessToken);
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const fetchEmployeeLocations = async (
  employeeId: string | undefined,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/employee/${employeeId}/locations`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetEmployeeLocation = (employeeId: string | undefined) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['employeeLocations', employeeId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeLocations(employeeId, loginResponse?.accessToken);
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const fetchEmployeePermissions = async (
  employeeId: string | undefined,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/permissions`,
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

export const useGetEmployeePermissions = (employeeId: string | undefined) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['employeePermissions', employeeId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeePermissions(employeeId, loginResponse?.accessToken);
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const fetchEmployeeNotification = async (
  employeeId: string | undefined,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/notificationOptions`,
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

export const useGetEmployeeNotification = (employeeId: string | undefined) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['employeeNotification', employeeId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeNotification(employeeId, loginResponse?.accessToken);
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const updateEmployeeLocationStatus = async (
  employeeId: string,
  branchId: string,
  isActive: boolean,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/employee/${employeeId}/location`, {
    method: 'PATCH',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      isActive: isActive,
      branch: branchId,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useEmployeeLocationStatus = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    ({ branchId, isActive }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateEmployeeLocationStatus(
        employeeId,
        branchId,
        isActive,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('employeeLocations');
      },
    }
  );
};

const updateEmployeeNotificationOptions = async (
  employeeId: string,
  notifications: INotificationOptions,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/notificationOptions`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(notifications),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useEmployeeNotificationOptions = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    ({ notification }) => {
      console.log('notification: ', notification);
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateEmployeeNotificationOptions(
        employeeId,
        notification,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('employeeNotification');
      },
    }
  );
};

export const useGetUpdateEmployeePermissions = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  const {
    mutateAsync: updateEmployeePermissions,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['employee-permissions'],
    mutationFn: (permissions) =>
      axios.put(`${BASE_URL}/employee/${employeeId}/permissions`, permissions),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'employees permissions successfully updated!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['employeePermissions']);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });
  return { updateEmployeePermissions, isLoading, isSuccess };
};

export const useAddEmployee = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const {
    mutateAsync: addEmployee,
    isLoading,
    isError,
    isSuccess,
  } = useMutation({
    mutationKey: ['add-employee'],
    mutationFn: (employee: any) => axios.post(`${BASE_URL}/employee`, employee),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'employee successfully added!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['employees']);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });
  return { addEmployee, isLoading, isError, isSuccess };
};

export const useEditEmployee = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: editEmployee, isLoading } = useMutation({
    mutationKey: ['update-employee'],
    mutationFn: (body: any) => axios.put(`${BASE_URL}/employee`, body),
    onSuccess: () => {
      queryClient.refetchQueries(['employees']);
      queryClient.refetchQueries(['employee']);
      setAlert({
        open: true,
        message: 'Employee edited successfully!',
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
  return { editEmployee, isLoading };
};

export const useGetEmployee = (employeeId: string) => {
  const setAlert = useSetAtom(alertAtom);
  const {
    data: employeeDetails,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['employee', employeeId],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/employee/${employeeId}/details`)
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
  });
  return { employeeDetails, isLoading, isError };
};

const fetchEmployeesServiceQuery = async (
  employeeId: string,
  query: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/search/employee/${employeeId}/services/${query}`,
    {
      headers: {
        token: token,
        query: query,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetEmployeesServiceSearch = (
  query: string,
  employeeId: string
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchEmployeesService', query, employeeId],
    () => {
      if (!loginResponse?.accessToken || !query) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeesServiceQuery(
        employeeId,
        query,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!query && !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

export const useHandleArchiveEmployee = (archive: boolean) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: handleArchiveEmployee, isLoading } = useMutation({
    mutationKey: ['archie-employee'],
    mutationFn: (id: string) =>
      axios.patch(`${BASE_URL}/employee/${id}/archive`, {
        isArchived: archive,
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['employees']);
      queryClient.refetchQueries(['employee']);
      setAlert({
        open: true,
        message: `Employee ${archive ? 'archived' : 'unarchived'} successfully!`,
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
  return { handleArchiveEmployee, isLoading };
};

export const useGetWorkingHours = (
  employeeId: string,
  startDate: string,
  endDate: string
) => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const {
    data: employeeHours,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['workingHours', startDate, endDate],
    queryFn: () =>
      axios
        .get(
          `${BASE_URL}/employee/${employeeId}/workingHours?startDate=${startDate}&endDate=${endDate}`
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
    onSuccess: () => {
      queryClient.invalidateQueries('appointments'); // Invalidate the 'appointments' query on success
    },
  });
  return { employeeHours, isLoading, isError };
};

export const useGetWorkingHoursForDate = (employeeId: string, date: string) => {
  const setAlert = useSetAtom(alertAtom);
  const {
    data: allShiftsForDate,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['workingHoursForDate', date, employeeId],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/employee/${employeeId}/workingHour/${date}`)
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
  });
  return { allShiftsForDate, isLoading, isError };
};

export const useCreateWorkingHours = (id: string, date: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateWorkingHours,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-workinghours'],
    mutationFn: (body) => axios.post(`${BASE_URL}/employee/workingHours`, body),
    onSuccess: () => {
      queryClient.invalidateQueries(['workingHours', date, id]);
      queryClient.refetchQueries(['workingHours']);
      setAlert({
        open: true,
        message: `working hours created successfully!`,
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
  return { handleCreateWorkingHours, isLoading, isSuccess };
};
