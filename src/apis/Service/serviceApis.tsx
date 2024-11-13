import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import {
  Service,
  Time,
} from '@flyksoft/modules/screens/services/MainServicesScreen/AddService';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import { TService } from 'types/TService';

export interface ServiceResponse {
  images: any;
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
  serviceAtHome: boolean;
  serviceAtHomePrice?: number;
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
    const errorResponse: ErrorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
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
  branchId: string,
  serviceId: string,
  token: string
): Promise<ServiceResponse> => {
  const response = await fetch(`${BASE_URL}/service/${serviceId}/details`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<ServiceResponse>;
};

export interface ServiceEmployeesDetailsResponse {
  results: {
    currencyType: string;
    directLinkSlug: string;
    duration: number;
    employee: {
      id: string;
      name: string;
      [property: string]: any;
    };
    enableOnlineBooking: boolean;
    finishingTime?: number;
    isActive: boolean;
    price: number;
    processingTime?: number;
    [property: string]: any;
  }[];
  [property: string]: any;
}






export const fetchServiceEmployees = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service/${id}/employees`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<{ results: any[] }>;
};

export interface SearchServiceEmployeeResponse {
  results: {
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
}


export const fetchServiceEmployeesQuery = async (
  branchId: string,
  id: string,
  token: string,
  query: string
) => {
  const response = await fetch(
    `${BASE_URL}/search/service/${id}/employees/${query}`,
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
  return response.json() as Promise<SearchServiceEmployeeResponse>;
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

export interface SearchEmployeeResponse {
  results: {
    id: string;
    name: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}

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
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<SearchEmployeeResponse>;
};

export interface SetServiceCustomizationRequest {
  customerPrompt: string;
  /**
   * customization id
   */
  customization: string;
  internalOnly?: boolean;
  name: string;
  optional?: {
    isActive: boolean;
    selectAtMost?: number;
    [property: string]: any;
  };
  options?: {
    addAResource?: {
      isActive: boolean;
      resourceGroup: string[];
      [property: string]: any;
    }
    ;
    changeDuration?: {
      isActive: boolean;
      type?: 'increase' | "decrease";
      [property: string]: any;
    };
    changePrice?: {
      amount: number;
      isActive: boolean;
      type?: "increase" | "decrease";
      [property: string]: any;
    };
    description?: string;
    enableCommissionDeduction?: boolean;
    excludeEmployees?: {
      employees: string[];
      isActive: boolean;
      [property: string]: any;
    }
    ;
    name?: string;
    [property: string]: any;
  };
  required?: {
    isActive: boolean;
    selectAtLeast: number;
    selectAtMost?: number;
    [property: string]: any;
  };
  showDurationChanges?: boolean;
  showIconOnCalendar?: boolean;
  showOptionAsBasePrice?: boolean;
  showOptionPrice?: boolean;
  [property: string]: any;
}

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

const fetchServiceOnlineBooking = async (branchId, serviceId, token) => {
  const response = await fetch(
    `${BASE_URL}/service/${serviceId}/onlineBooking`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};


export interface SearchServiceResponse {
  results: {
    id: string;
    name: string;
    services: {
      currencyType: string;
      id: string;
      name: string;
      price: number;
      [property: string]: any;
    }[];
    [property: string]: any;
  }[];
  [property: string]: any;
}

export const useGetServicesQuery = (query: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['services', query, branchId],
    () =>
      axios
        .get(`${BASE_URL}/search/service/${query}`, {
          headers: {
            branchId: branchId,
          },
        })
        .then((x) => x.data as SearchServiceResponse),
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useGetAllServices = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);

  const { data, isLoading } = useQuery<{
    enableProcessingAndFinishingTime: boolean;
    enableBufferTime: boolean;
    results: TService[];
  }>(['services', branchId], () =>
    axios
      .get(`${BASE_URL}/services/`, {
        headers: {
          branchId: branchId,
        },
      })
      .then((x) => x.data)
  );
  return { data, isLoading };
};
export const useGetAllServicesQuery = (query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);

  const { data, isLoading } = useQuery<{
    enableProcessingAndFinishingTime: boolean;
    enableBufferTime: boolean;
    results: TService[];
  }>(['servicesQuery', query, branchId], () =>
    axios
      .get(`${BASE_URL}/services?query=${query}`, {
        headers: {
          branchId: branchId,
        },
      })
      .then((x) => x.data)
  );
  return { data, isLoading };
};

export const useGetAllEmployeeQuery = (query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  console.log("branchIdssss", branchId, query)
  const { dataResult, isLoading }: any = useQuery<{
    enableProcessingAndFinishingTime: boolean;
    enableBufferTime: boolean;
    results: TService[];
  }>(['servicesQuery', query, branchId], () =>
    axios
      .get(`${BASE_URL}/search/employee?query=${query}`, {
        headers: {
          branchId: branchId,
        },
      })
      .then((x) => x.data)
  );
  return { dataResult, isLoading };
};

export const useGetAllEmployeeQueryUpdated = (query: string, extractedId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { data: dataResult, isLoading } = useQuery<{
    enableProcessingAndFinishingTime: boolean;
    enableBufferTime: boolean;
    results: TService[];
  }>(['servicesQuery', query, branchId], async () => {
    if (!query) return; // Prevent fetching when query is empty
    const response = await axios.get(`${BASE_URL}/service/${extractedId}/employees?search=${query}`, {
      headers: {
        'Content-Type': 'application/json',
        branchId: branchId,
      },
    });
    return response.data;
  }, {
    enabled: !!query // Only run if query is truthy
  });

  console.log("dataResult:", dataResult, "isLoading:", isLoading); // Debugging state
  return { dataResult, isLoading };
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

export const useUpdateServiceMutation = (extractFileName) => {
  console.log("am i called")
  console.log("extractFileNamessss", extractFileName)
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
        loginResponse?.accessToken,
        extractFileName
      );
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('serviceDetails');
        queryClient.invalidateQueries('services');
        queryClient.refetchQueries('servicesQuery');
        navigate(-1);
      },
    }
  );

  return mutation.mutate;
};

const updateService = async (
  branchId: string,
  updatedService: Service,
  token: string,
  extractFileName: string
) => {
  console.log("extractFileNameextractFileName", extractFileName)
  const serviceToUpdate = {
    ...updatedService, // Spread the existing properties of updatedService
    images: [extractFileName], // Add extractFileName to the object
  };
  const response = await fetch(`${BASE_URL}/service`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(serviceToUpdate),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery<ServiceResponse>(
    ['serviceDetails', serviceId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceDetails(
        branchId!,
        serviceId,
        loginResponse?.accessToken
      );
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['serviceEmployees', serviceId, query, branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceEmployeesQuery(
        branchId!,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['serviceEmployees', serviceId, branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceEmployees(
        branchId!,
        serviceId,
        loginResponse?.accessToken
      );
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
  const [, setErrorMessage] = useAtom(globalErrorAtom);
  const [, setSuccessMessage] = useAtom(globalSuccessAtom);

  const mutation = useMutation(
    ({ employeeId, updatedService }: { employeeId: string, updatedService: { items: { service: string, duration: number, price: number, enableOnlineBooking: boolean, finishingTime?: number, processingTime?: number, isActive: boolean }[] } }) => {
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
        setSuccessMessage('Success updated');
      },
      onError: (error: any) => {
        setErrorMessage(error.message);
      }
    }
  );

  return mutation;
};

export const useGetServicesOnlineBookingQuery = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(['serviceOnlineBooking', serviceId, branchId], () =>
    fetchServiceOnlineBooking(branchId!, serviceId, loginResponse?.accessToken)
  );
};

export const useGetServicesCustomization = (serviceId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['serviceCustomization', serviceId, branchId],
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

  const mutation = useMutation(
    ({ serviceId, updatedOption }: { serviceId: string, updatedOption: any }) => {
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
      },
    }
  );

  return mutation.mutate;
};

export const useGetEmployeesSearch = (query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchEmployees', query, branchId],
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
    ['searchService', query, branchId],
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

export const exportServicetApi = async (): Promise<any> => {
  const response = await axios.get(`${BASE_URL}/export/service`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const importServiceApi = async (file: FormData): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/import/service`, file, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface IServiceLocations {
  results: {
    id: string,
    name: string,
    price: number,
    currencyType: string,
    isActive: boolean,
  }[];
}

export const fetchServiceLocations = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service/${id}/locations`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<IServiceLocations>;
};
export const useGetServiceLocations = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['serviceLocations', serviceId, branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceLocations(
        branchId!,
        serviceId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken,
    }
  );
};

const updateServiceLocation = async (
  serviceId: string,
  location: any,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service/${serviceId}/location`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      token: token,
      branchId: branchId,
    },
    body: JSON.stringify(location),
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useUpdateServiceLocation = (serviceId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const [, setErrorMessage] = useAtom(globalErrorAtom);
  const [, setSuccessMessage] = useAtom(globalSuccessAtom);

  return useMutation(
    (location: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateServiceLocation(
        serviceId,
        location,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        setSuccessMessage('Service locations were updated');
        queryClient.refetchQueries('serviceLocations');
        queryClient.invalidateQueries('services');
        queryClient.invalidateQueries('serviceDetails');
        queryClient.invalidateQueries('servicesQuery');
      },
      onError: (error: any) => {
        setErrorMessage(error.message);
      }
    }
  );
};

const fetchServiceResources = async (
  branchId: string,
  serviceId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service/${serviceId}/resources`, {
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
export const useGetServiceResources = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['serviceResources', serviceId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchServiceResources(
        branchId!,
        serviceId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken,
    }
  );
};

const deleteServiceResource = async (branchId: string, serviceId: string, resourceId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/service/${serviceId}/resource/${resourceId}`, {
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

export const useDeleteServiceResource = (serviceId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (resourceId: string) => {
      if (!loginResponse?.accessToken || !resourceId) {
        throw new Error('Access token is not available');
      }
      return deleteServiceResource(branchId!, serviceId, resourceId, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('serviceResources');
        setAlert({
          open: true,
          message: 'Resource successfully deleted',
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