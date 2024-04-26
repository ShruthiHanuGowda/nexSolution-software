import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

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
export const useGetEmployees = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'employees',

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchEmployees(loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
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
