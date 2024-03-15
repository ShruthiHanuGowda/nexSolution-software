import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

const createCustomer = async (
  branchId: string,
  newCustomer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newCustomer),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const fetchFilteredCustomers = async (
  branchId: string,
  filter: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customers`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(filter),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useCreateCustomer = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation(
    (newService: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createCustomer(branchId, newService, loginResponse.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('filteredCustomers');
        navigate('/en/customer');
      },
    }
  );
};

const updateCustomer = async (
  branchId: string,
  updatedCustomer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedCustomer),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetFilteredCustomer = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const filter = useAtomValue(customerQuerySearch);
  const query = useQuery(
    ['filteredCustomers', branchId, filter],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchFilteredCustomers(
        branchId,
        filter,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {},
      enabled: !!loginResponse?.accessToken,
    }
  );

  return query;
};

export const useUpdateCustomerMutation = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation(
    (updatedCustomer: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateCustomer(
        branchId,
        updatedCustomer,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('filteredCustomers');
        queryClient.refetchQueries('customerDetails');
        navigate(-1);
      },
    }
  );

  return mutation.mutate;
};

const fetchCustomerDetails = async (customerId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/details`, {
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
export const useGetCustomerDetails = (customerId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerDetails', customerId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerDetails(customerId, loginResponse?.accessToken);
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken,
    }
  );
};

const deleteCustomer = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/customer/${id}`, {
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

export const useDeleteCustomerMutation = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  // const navigate = useNavigate();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteCustomer(branchId, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('filteredCustomers');
        // navigate('/en/services');
      },
    }
  );
};
