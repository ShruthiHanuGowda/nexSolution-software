import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { TService } from 'types/TService';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import {
  Service,
  Time,
} from '@flyksoft/modules/screens/services/MainServicesScreen/AddService';
import { optionServiceAtom } from '@flyksoft/modules/screens/services/MainServicesScreen/partials/AddOptionGroup';

export interface ServiceResponse {
  code: string;
  name: string;
  description: string;
  category: { name: string; id: string };
  duration: number;
  price: number;
  branches: { name: string; id: string }[];
  vat: { amount: number; id: string };
  loyaltyPoint: number;
  processingTime: Time;
  bufferTime: Time;
  image: null;
  directLinkSlug: string;
  currencyType: string;
}

const createService = async (
  branchId: string,
  newService: Service,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newService),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json(); // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

const updateService = async (
  branchId: string,
  updatedService: Service,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedService),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const deleteService = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/service/${id}`, {
    method: 'DELETE',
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

const fetchServiceDetails = async (
  serviceId: string,
  token: string
): Promise<ServiceResponse> => {
  const response = await fetch(`${BASE_URL}/service/${serviceId}/details`, {
    headers: {
      token: token,
      branchId: '1',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<ServiceResponse>;
};

export const fetchServiceEmployees = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/service/${id}/employees`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const fetchServiceEmployeesQuery = async (
  id: string,
  token: string,
  query: string
) => {
  const response = await fetch(
    `${BASE_URL}/search/service/${id}/employees/${query}`,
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

const fetchServiceCustomization = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service/${id}/customization`, {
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

const updateEmployeesService = async (
  { employeeId, updatedService }: { employeeId: string; updatedService: any },
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/employee/${employeeId}/servicesInformation`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        token: token,
        branchId: branchId,
        id: employeeId,
      },
      body: JSON.stringify(updatedService),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
const fetchEmployeesQuery = async (
  query: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/search/employee/${query}`, {
    headers: {
      token: token,
      branchId: branchId,
      query: query,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const updateCustomizationOption = async (
  { serviceId, updatedOption }: { serviceId: string; updatedOption: any },
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/service/${serviceId}/customization`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        token: token,
        branchId: branchId,
        id: serviceId,
      },
      body: JSON.stringify(updatedOption),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const fetchServiceOnlineBooking = async (serviceId, token) => {
  const response = await fetch(
    `${BASE_URL}/service/${serviceId}/onlineBooking`,
    {
      headers: {
        token: token,
        branchId: '1',
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetServicesQuery = (query: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['services', query],
    () => axios.get(`${BASE_URL}/search/service/${query}`).then((x) => x.data),
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useGetAllServices = () => {
  const { data, isLoading } = useQuery<{
    enableProcessingAndFinishingTime: boolean;
    enableBufferTime: boolean;
    results: TService[];
  }>(['services'], () =>
    axios.get(`${BASE_URL}/services/`).then((x) => x.data)
  );
  return { data, isLoading };
};
export const useGetAllServicesQuery = (query: string) => {
  const { data, isLoading } = useQuery<{
    enableProcessingAndFinishingTime: boolean;
    enableBufferTime: boolean;
    results: TService[];
  }>(['servicesQuery', query], () =>
    axios.get(`${BASE_URL}/services?query=${query}`).then((x) => x.data)
  );
  return { data, isLoading };
};

export const useCreateServiceMutation = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const navigate = useNavigate();
  return useMutation(
    (newService: Service) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createService(branchId!, newService, loginResponse.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        queryClient.refetchQueries('servicesQuery');
        navigate('../');
        setAlert({
          open: true,
          message: 'Service successfully added!',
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

export const useUpdateServiceMutation = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation(
    (updatedService: Service) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateService(
        branchId!,
        updatedService,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('serviceDetails');
        queryClient.invalidateQueries('services');
        navigate(-1);
      },
    }
  );

  return mutation.mutate;
};

export const useDeleteServiceMutation = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteService(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        queryClient.refetchQueries('servicesQuery');
        navigate('/en/services');
      },
    }
  );
};

export const useGetServiceDetailsQuery = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<ServiceResponse>(
    ['serviceDetails', serviceId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceDetails(serviceId, loginResponse?.accessToken);
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken,
    }
  );
};

export const useGetServicesEmployeeQuery = (
  serviceId: string,
  query: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['serviceEmployees', serviceId, query],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceEmployeesQuery(
        serviceId,
        loginResponse?.accessToken,
        query
      );
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken,
    }
  );
};

export const useGetServiceEmployees = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['serviceEmployees', serviceId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceEmployees(serviceId, loginResponse?.accessToken);
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken,
    }
  );
};

export const useUpdateEmployeesService = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  const mutation = useMutation(
    ({ employeeId, updatedService }) => {
      if (!loginResponse?.accessToken || !employeeId) {
        throw new Error('Access token is not available');
      }
      return updateEmployeesService(
        { employeeId, updatedService },
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('serviceEmployees');
        queryClient.refetchQueries('employeeServices');
      },
    }
  );

  return mutation.mutate;
};

export const useGetServicesOnlineBookingQuery = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(['serviceOnlineBooking', serviceId], () =>
    fetchServiceOnlineBooking(serviceId, loginResponse?.accessToken)
  );
};

export const useGetServicesCustomization = (serviceId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const setNewOptionService = useSetAtom(optionServiceAtom);
  return useQuery(
    ['serviceCustomization', serviceId],
    () => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token is not available');
      }
      return fetchServiceCustomization(
        branchId!,
        serviceId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

export const useUpdateCustomizationOption = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation(
    ({ serviceId, updatedOption }) => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token is not available');
      }
      return updateCustomizationOption(
        { serviceId, updatedOption },
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('serviceCustomization');
        // queryClient.refetchQueries('services');
        // navigate(-1);
      },
    }
  );

  return mutation.mutate;
};

export const useGetEmployeesSearch = (query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchEmployees', query],
    () => {
      if (!loginResponse?.accessToken || !query) {
        throw new Error('Access token is not available');
      }
      return fetchEmployeesQuery(query, branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!query && !!loginResponse?.accessToken,
    }
  );
};

export const useGetSearchServiceQuery = (query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchService', query],
    () =>
      axios
        .get(`${BASE_URL}/search/service/${query}`, {
          headers: {
            token: loginResponse!.accessToken,
            branchId: branchId,
            query: query,
          },
        })
        .then((x) => x.data),
    {
      enabled: !!query && !!loginResponse?.accessToken,
    }
  );
};
