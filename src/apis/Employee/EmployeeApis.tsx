import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { CreateWorkingHour } from '@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials/EmployeeInfo/partials/EmployeeWorkHours/partials/WorkHoursDateList/partials';
import { ROUTES } from '@flyksoft/routes/router';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import { INotificationOptions } from 'types';
import { TPaginatedAPIResult } from 'types/common';
import { TEmployee } from 'types/Employee/common';
import { TService } from 'types/TService';

interface GetEmployeeServicesResponse {
  results: {
    categoryName: string;
    services: {
      currencyType: string;
      directLink: string;
      duration: number;
      enableOnlineBooking: boolean;
      finishingTime: number;
      isActive: boolean;
      price: number;
      processingTime: number;
      service: {
        id: string;
        name: string;
      };

    }[];

  }[];

}

interface UpdateEmployeeRequest {
  birthday?: string;
  category: string;
  displayName?: string;
  email: string;
  enableOnlineBooking: boolean;
  firstName: string;
  gender?: 'female' | 'male' | 'nonBinary';
  id: string;
  isServiceProvider: boolean;
  lastName: string;
  phone: {
    number: string;
    prefix: string;
  };
  requireCreditCard: boolean;
  timeClockPin?: string;
  userType?: string;
}

interface AddEmployeeRequest {
  birthday?: string;
  category: string;
  displayName?: string;
  email: string;
  enableOnlineBooking: boolean;
  firstName: string;
  gender?: 'female' | 'male' | 'nonBinary';
  isServiceProvider: boolean;
  lastName: string;
  phone: {
    number: string;
    prefix: string;
  };
  requireCreditCard: boolean;
  timeClockPin?: string;
  userType?: string;

}


interface GetEmployeeDetailResponse {
  birthday?: string;
  category: {
    id: string;
    name: string;

  };
  directLink: string;
  displayName?: string;
  email: string;
  employeeSince: string;
  enableInOnlineBooking: boolean;
  enableLocation: boolean;
  firstName: string;
  gender?: 'female' | 'male' | 'nonBinary';
  id: string;
  image: string;
  isServiceProvider: boolean;
  lastName: string;
  phone: {
    number: string;
    prefix: string;
  };
  requireACreditCardInOnline: boolean;
  timeClockPin?: string;
  userType?: string;

}

export interface GetEmployeeWorkingHoursResponse {
  businessEndAt: string;
  businessStartAt: string;
  results: {
    date: string;
    isNotWorking: boolean;
    isOverridden: boolean;
    reason?: 'holiday' | 'other' | 'reqular' | 'sick' | 'vacation';
    times: {
      endAt: string;
      startAt: string;

    }[];
    type: 'dayOnly' | 'repeating';

  }[];

}

export interface GetEmployeeNotificationOptionsResponse {
  enableEmailForOnline: boolean;
  enableSMSForOnline: boolean;
  enableSMSForOther: boolean;
  enableWhatsappForNewMessages: boolean;

}

export interface GetEmployeeCompensationResponse {
  currencyType: string;
  hourlyCommission: {
    amount: number;
    isActive: boolean;
  };
  productCommission: {
    defaultPercentage: number;
    isActive: boolean;
  };
  salary: {
    amount: number;
    isActive: boolean;

  };
  serviceCommission: {
    basic: { defaultPercentage?: number; };
    isActive: boolean;
    serviceCommissionType?: 'basic' | 'slidingScale';
    sliding: {
      tiers: {
        id?: string | null;
        commission: number;
        from: number;
        to: number;

      }[];
      type: 'progressive' | 'zeroBased';

    };

  };

}

export interface SetEmployeeServiceCommissionRequest {
  basic?: {
    percent?: number;
  };
  serviceCommissionType?: 'basic' | 'slidingScale';
  sliding?: {
    tiers: {
      commission: number;
      from: number;
      to: number;
    }[];
    type: 'progressive' | 'zeroBased';
  };

}

export interface SetEmployeeProductCommissionRequest {
  percent: number;

}

export interface SetEmployeeHourlyCommissionRequest {
  amount: number;
}
export interface SetEmployeeSalaryCommissionRequest {
  amount: number;
}

interface ActiveCommissionTypes {
  enableServiceCommission: boolean,
  enableProductCommission: boolean,
  enableHourlyCommission: boolean,
  enableSalary: boolean,

}

async function employeeApis(
  //   query: string,
  //   page: string,
  //   itemCount: string,
  token: string
) {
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
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery<TPaginatedAPIResult<TEmployee>>({
    queryKey: ['employees', archived, query, branchId],
    queryFn: () =>
      axios
        .get(
          `${BASE_URL}/employees?showArchived=${archived}&page=1&itemCount=100`,
          {
            params: { query: query || undefined },
            headers: { branchId: branchId },
          }
        )
        .then((x) => x.data as TPaginatedAPIResult<TEmployee>),
  });
};

const fetchEmployeeDetails = async (
  branchId: string,
  employeeId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/employee/${employeeId}/details`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetEmployeeDetails = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['employeeDetails', employeeId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeDetails(
        branchId!,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const fetchEmployeeServices = async (
  branchId: string,
  employeeId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/servicesInformation`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<GetEmployeeServicesResponse>;
};

export const useGetAllServiceQueryUpdated = (employeeId: string, query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { data: dataResult, isLoading } = useQuery<{ results: TService[] }>(['employeeServicesQuery', query, branchId, employeeId], async () => {
    const response = await axios.get(`${BASE_URL}/employee/${employeeId}/servicesInformation?search=${query}`, {
      headers: {
        'Content-Type': 'application/json',
        branchId: branchId,
      },
    });
    return response.data;
  });
  return { dataResult, isLoading };
};

export const useGetEmployeeServices = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    ['employeeServices', employeeId, branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeServices(
        branchId!,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );

};

const fetchEmployeeLocations = async (
  branchId: string,
  employeeId: string | undefined,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/employee/${employeeId}/locations`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetEmployeeLocation = (employeeId: string | undefined) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const { data, isError, isLoading }: {
    data: any,
    isError: boolean,
    isLoading: boolean
  } = useQuery(
    ['employeeLocations', employeeId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeLocations(
        branchId!,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
  return { data, isError, isLoading };
};

const fetchEmployeePermissions = async (
  branchId: string,
  employeeId: string | undefined,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/permissions`,
    {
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

export const useGetEmployeePermissions = (employeeId: string | undefined) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['employeePermissions', employeeId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeePermissions(
        branchId!,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!employeeId && !!loginResponse?.accessToken,
    }
  );
};

const fetchEmployeeNotification = async (
  branchId: string,
  employeeId: string | undefined,
  token: string
): Promise<GetEmployeeNotificationOptionsResponse> => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/notificationOptions`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<GetEmployeeNotificationOptionsResponse>;
};

export const useGetEmployeeNotification = (employeeId: string | undefined) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['employeeNotification', employeeId, branchId],

    (): Promise<GetEmployeeNotificationOptionsResponse> => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeeNotification(
        branchId!,
        employeeId,
        loginResponse?.accessToken
      );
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
      branchId,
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

  const [, setSuccessMessage] = useAtom(globalSuccessAtom);
  const [, setErrorMessage] = useAtom(globalErrorAtom);

  return useMutation(
    ({ branchId, isActive }: { branchId: string, isActive: boolean }) => {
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
        setSuccessMessage('employee locations successfully updated!')

        queryClient.refetchQueries(['employeeLocations'], { exact: false });
        queryClient.refetchQueries(["appointments"], { exact: false });
      },
      onError: (e: Error) => {
        setErrorMessage(e.message);
      }
    }
  );
};

const updateEmployeeNotificationOptions = async (
  branchId: string,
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
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(notifications),
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }

  return response.json();
};

export const useEmployeeNotificationOptions = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  const [, setSuccessMessage] = useAtom(globalSuccessAtom);
  const [, setErrorMessage] = useAtom(globalErrorAtom);

  return useMutation(
    ({ notification }: {
      notification: {
        enableSMSForOnline: boolean,
        enableSMSForOther: boolean,
        enableEmailForOnline: boolean,
        enableWhatsappForNewMessages: boolean
      }
    }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateEmployeeNotificationOptions(
        branchId!,
        employeeId,
        notification,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        setSuccessMessage('employees notification option successfully updated!')
        queryClient.refetchQueries('employeeNotification');
      },
      onError: (e: Error) => {
        setErrorMessage(e.message);
      }
    }
  );
};

export const useGetUpdateEmployeePermissions = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    mutateAsync: updateEmployeePermissions,
    isLoading,
    isSuccess,
  }: {
    mutateAsync: any,
    isLoading: boolean,
    isSuccess: boolean,
  } = useMutation({
    mutationKey: ['employee-permissions', branchId],
    mutationFn: (permissions) =>
      axios.put(`${BASE_URL}/employee/${employeeId}/permissions`, permissions, {
        headers: {
          branchId: branchId,
        },
      }),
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
  const branchId = useAtomValue(selectedBranchIdAtom);
  const navigate = useNavigate();

  const {
    mutateAsync: addEmployee,
    isLoading,
    isError,
    isSuccess,
    data, // Capture response data
  } = useMutation({
    mutationKey: ['add-employee', branchId],
    mutationFn: async (employee: AddEmployeeRequest) => {
      const response = await axios.post(`${BASE_URL}/employee`, employee, {
        headers: {
          branchId: branchId,
        },
      });

      return response.data; // Return the response data
    },
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Employee successfully added!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['employees', 'appointments', branchId]);
      navigate(ROUTES.EMPLOYEES.main.href);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error || 'An error occurred',
          severity: 'error',
        });
      } else {
        setAlert({
          open: true,
          message: 'An unexpected error occurred',
          severity: 'error',
        });
      }
    },
  });

  return { addEmployee, isLoading, isError, isSuccess, data }; // Return response data
};

export const useGetEmployeePayRoll = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    mutateAsync: getPayRoll,
    isLoading,
    isError,
    isSuccess,
    data, // Capture response data
  } = useMutation({
    mutationKey: ['get-payroll', branchId],
    mutationFn: async (filter: any) => {
      const response = await axios.post(`${BASE_URL}/payroll`, filter, {
        headers: {
          branchId: branchId,
        },
      });

      return response.data; // Return the response data
    },
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Payroll successfully generated!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['employees', 'appointments', branchId]);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error || 'An error occurred',
          severity: 'error',
        });
      } else {
        setAlert({
          open: true,
          message: 'An unexpected error occurred',
          severity: 'error',
        });
      }
    },
  });

  return { getPayRoll, isLoading, isError, isSuccess, data }; // Return response data
};

export const usePayAdjustment = () => {
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    mutateAsync: setAdjustment,
    isLoading,
    isError,
    isSuccess,
    data, // Capture response data
  } = useMutation({
    mutationKey: ['set-adjustment', branchId],
    mutationFn: async (body: any) => {
      const response = await axios.post(`${BASE_URL}/payroll/payAdjustment`, body, {
        headers: {
          branchId: branchId,
        },
      });

      return response.data; // Return the response data
    },
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Adjustment successfully added!',
        severity: 'success',
      });
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error || 'An error occurred',
          severity: 'error',
        });
      } else {
        setAlert({
          open: true,
          message: 'An unexpected error occurred',
          severity: 'error',
        });
      }
    },
  });

  return { setAdjustment, isLoading, isError, isSuccess, data }; // Return response data
};

export const useEditEmployee = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const { mutateAsync: editEmployee, isLoading } = useMutation({
    mutationKey: ['update-employee', branchId],
    mutationFn: (body: UpdateEmployeeRequest) =>
      axios.put(`${BASE_URL}/employee`, body, {
        headers: {
          branchId: branchId,
        },
      }),
    onSuccess: () => {
      queryClient.refetchQueries(['employees']);
      queryClient.invalidateQueries(['appointments']);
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    data: employeeDetails,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['employee', employeeId, branchId],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/employee/${employeeId}/details`, {
          headers: {
            branchId: branchId,
          },
        })
        .then((x) => x.data as GetEmployeeDetailResponse),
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

export interface SearchEmployeeServicesResponse {
  results: {
    name: string;
    services: {
      currencyType: string;
      duration: number;
      finishingTime?: number;
      id: string;
      name: string;
      price: number;
      processingTime?: number;
      [property: string]: any;
    }[];
    [property: string]: any;
  }[];
  [property: string]: any;
}

const fetchEmployeesServiceQuery = async (
  branchId: string,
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
        branchId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<SearchEmployeeServicesResponse>;
};
export const useGetEmployeesServiceSearch = (
  query: string,
  employeeId: string
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchEmployeesService', query, employeeId, branchId],
    () => {
      if (!loginResponse?.accessToken || !query) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeesServiceQuery(
        branchId!,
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
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { mutateAsync: handleArchiveEmployee, isLoading } = useMutation({
    mutationKey: ['archie-employee', branchId],
    mutationFn: (id: string) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/archive`,
        {
          isArchived: archive,
        },
        {
          headers: {
            branchId: branchId,
          },
        }
      ),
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    data: employeeHours,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['workingHours', startDate, endDate, employeeId, branchId],
    queryFn: () =>
      axios
        .get(
          `${BASE_URL}/employee/${employeeId}/workingHours?startDate=${startDate}&endDate=${endDate}`,
          {
            headers: {
              branchId: branchId,
            },
          }
        )
        .then((x) => x.data as GetEmployeeWorkingHoursResponse),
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
  const branchId = useAtomValue(selectedBranchIdAtom);
  const {
    data: allShiftsForDate,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['workingHoursForDate', date, employeeId, branchId],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/employee/${employeeId}/workingHour/${date}`, {
          headers: {
            branchId: branchId,
          },
        })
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
export const useGetEmployeeCompensation = (employeeId: string) => {
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    data: employeeCompensation,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['employeeCompensation', employeeId, branchId],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/employee/${employeeId}/compensation`, {
          headers: {
            branchId: branchId,
          },
        })
        .then((x) => x.data as GetEmployeeCompensationResponse),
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
  return { employeeCompensation, isLoading, isError };
};

export const useCreateWorkingHours = (id: string, date: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    mutateAsync: handleCreateWorkingHours,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['create-workinghours', branchId],
    mutationFn: (body: CreateWorkingHour) =>
      axios.post(`${BASE_URL}/employee/workingHours`, body, {
        headers: {
          branchId: branchId,
        },
      }),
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

const enableAllServiceEmployees = async (
  branchId: string,
  serviceId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/enableAll/service/${serviceId}/employees`,
    {
      method: 'PUT',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: true,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useEnableAllServiceEmployees = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return enableAllServiceEmployees(
        branchId!,
        serviceId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('serviceEmployees');
        setAlert({
          open: true,
          message: 'Service employees updated!',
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

const enableAllEmployeesService = async (
  branchId: string,
  employeeId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/enableAll/employee/${employeeId}/services`,
    {
      method: 'PUT',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: true,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useEnableAllEmployeesService = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return enableAllEmployeesService(
        branchId!,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('employeeServices');
        setAlert({
          open: true,
          message: 'Employee services updated!',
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

const updateEmployeePassword = async (
  employeeId: string,
  password: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/employee/${employeeId}/password`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      password: password,
    }),
  });
  if (!response.ok) {
    const errorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useEmployeePassword = (employeeId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (password: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateEmployeePassword(
        employeeId,
        password,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('employeeDetails');
        setAlert({
          open: true,
          message: 'Employee password updated!',
          severity: 'success',
        });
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



export const useUpdateImageEmployee = (id: string) => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    mutateAsync: handleUpdateImage,
    isLoading,
    isSuccess,
    isError
  } = useMutation({
    mutationKey: ['image-employee', branchId],
    mutationFn: (image: any) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/image`,
        image,
        {
          headers: {
            branchId: branchId,
            "Content-Type": "multipart/form-data"

          },
        }
      ),
    onSuccess: () => {
      queryClient.refetchQueries(['employees']);
      queryClient.refetchQueries(['employee']);
      setAlert({
        open: true,
        message: 'Employee Image updated!',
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
    handleUpdateImage,
    isLoading,
    isSuccess,
    isError
  };
};

export const useUpdateActiveCommissionTypesEmployee = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const mutation = useMutation({
    mutationKey: ['commission-employee', branchId],
    mutationFn: ({ id, body }: { id: string, body: ActiveCommissionTypes }) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/activeCommissionTypes`, body,
        {
          headers: {
            branchId: branchId,
          },
        }
      ),
    onSuccess: () => {
      queryClient.refetchQueries(['employeeCompensation']);
      setAlert({
        open: true,
        message: 'Employee Commission updated!',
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
  return mutation;
};

export const useHandleServiceCommission = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const mutation = useMutation({
    mutationKey: ['commission-employee', branchId],
    mutationFn: ({ id, body }: { id: string, body: SetEmployeeServiceCommissionRequest }) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/serviceCommission`, body,
        {
          headers: {
            branchId: branchId,
          },
        }
      ),
    onSuccess: () => {
      queryClient.refetchQueries(['employeeCompensation']);
      setAlert({
        open: true,
        message: 'Employee Commission updated!',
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
  return mutation;
};


export const useHandleProductCommission = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const mutation = useMutation({
    mutationKey: ['commission-employee', branchId],
    mutationFn: ({ id, body }: { id: string, body: SetEmployeeProductCommissionRequest }) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/productCommission`, body,
        {
          headers: {
            branchId: branchId,
          },
        }
      ),
    onSuccess: () => {
      queryClient.refetchQueries(['employeeCompensation']);

      setAlert({
        open: true,
        message: 'Employee Commission updated!',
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
  return mutation;
};
export const useHandleHourlyCommission = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const mutation = useMutation({
    mutationKey: ['commission-employee', branchId],
    mutationFn: ({ id, body }: { id: string, body: SetEmployeeHourlyCommissionRequest }) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/hourlyCommission`, body,
        {
          headers: {
            branchId: branchId,
          },
        }
      ),
    onSuccess: () => {
      queryClient.refetchQueries(['employeeCompensation']);

      setAlert({
        open: true,
        message: 'Employee Commission updated!',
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
  return mutation;
};
export const useHandleSalaryCommission = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const mutation = useMutation({
    mutationKey: ['commission-employee', branchId],
    mutationFn: ({ id, body }: { id: string, body: SetEmployeeSalaryCommissionRequest }) =>
      axios.patch(
        `${BASE_URL}/employee/${id}/salaryCommission
`, body,
        {
          headers: {
            branchId: branchId,
          },
        }
      ),
    onSuccess: () => {
      queryClient.refetchQueries(['employeeCompensation']);

      setAlert({
        open: true,
        message: 'Employee Commission updated!',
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
  return mutation;
};

export const useBatchEmployee = () => {
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  const {
    mutateAsync: patchBatchEmployee,
    isLoading,
    isError,
    isSuccess,
    data, // Capture response data
  } = useMutation({
    mutationKey: ['update-batch-employ', branchId],
    mutationFn: async (data: any) => {
      const response = await axios.patch(`${BASE_URL}/batchToggle/employeeServices`, data, {
        headers: {
          branchId: branchId,
        },
      });
      return response.data; // Return the response data
    },
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'updated successfully!',
        severity: 'success',
      });
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error || 'An error occurred',
          severity: 'error',
        });
      } else {
        setAlert({
          open: true,
          message: 'An unexpected error occurred',
          severity: 'error',
        });
      }
    },
  });
  return { patchBatchEmployee, isLoading, isError, isSuccess, data }; // Return response data
};