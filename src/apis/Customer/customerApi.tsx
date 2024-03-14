import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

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
        // queryClient.refetchQueries('services');
        // navigate('../');
      },
    }
  );
};

// export const useGetFilteredCustomer = (branchId: string) => {
//   const loginResponse = useAtomValue(loginResponseAtom);
//   const queryClient = useQueryClient();

//   const mutation = useMutation(
//     (filter) => {
//       if (!loginResponse?.accessToken) {
//         throw new Error('Access token is not available');
//       }
//       return fetchFilteredCustomers(
//         branchId,
//         filter,
//         loginResponse?.accessToken
//       );
//     },
//     {
//       onSuccess: () => {
//         // queryClient.refetchQueries('serviceEmployees');
//       },
//     }
//   );

//   return mutation;
// };
export const useGetFilteredCustomer = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);

  const query = useQuery(
    ['filteredCustomers', branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchFilteredCustomers(
        branchId,
        { page: 1, itemCount: 100 },
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        // queryClient.refetchQueries('serviceEmployees');
      },
    }
  );

  return query;
};
