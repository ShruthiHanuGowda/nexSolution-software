import { useMutation, useQuery, useQueryClient } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { Service } from '@flyksoft/modules/screens/services/MainServicesScreen/AddService';

const fetchServices = async (token: string) => {
  const response = await fetch(`${BASE_URL}/services`, {
    headers: {
      token: token,
      branchId: '1',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const createService = async (newService: Service, token: string) => {
  const response = await fetch('https://newadmin.flyksoft.com/service', {
    method: 'POST',
    headers: {
      token: token,
      branchId: '1',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newService),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const updateService = async ({ id, updatedService }, token) => {
  const response = await fetch(`https://newadmin.flyksoft.com/service/${id}`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: '1',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedService),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const deleteService = async (id, token) => {
  const response = await fetch(`https://newadmin.flyksoft.com/service/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId: '1',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const fetchServiceDetails = async (serviceId, token) => {
  const response = await fetch(
    `https://newadmin.flyksoft.com/service/${serviceId}/details`,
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

const fetchServiceEmployees = async (serviceId, token) => {
  const response = await fetch(
    `https://newadmin.flyksoft.com/service/${serviceId}/employees`,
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

const fetchServiceOnlineBooking = async (serviceId, token) => {
  const response = await fetch(
    `https://newadmin.flyksoft.com/service/${serviceId}/onlineBooking`,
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

export const useGetServicesQuery = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'services',
    () => {
      if (loginResponse?.accessToken) {
        return fetchServices(loginResponse.accessToken);
      } else {
        throw new Error('Access token is not available');
      }
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useCreateServiceMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (newService) => createService(newService, loginResponse?.accessToken),
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
      },
    }
  );
};

export const useUpdateServiceMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useMutation(({ id, updatedService }) =>
    updateService({ id, updatedService }, loginResponse?.accessToken)
  );
};

export const useDeleteServiceMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useMutation((id) => deleteService(id, loginResponse?.accessToken));
};

export const useGetServiceDetailsQuery = (serviceId) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(['serviceDetails', serviceId], () =>
    fetchServiceDetails(serviceId, loginResponse?.accessToken)
  );
};

export const useGetServicesEmployeeQuery = (serviceId) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(['serviceEmployees', serviceId], () =>
    fetchServiceEmployees(serviceId, loginResponse?.accessToken)
  );
};

export const useGetServicesOnlineBookingQuery = (serviceId) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(['serviceOnlineBooking', serviceId], () =>
    fetchServiceOnlineBooking(serviceId, loginResponse?.accessToken)
  );
};
