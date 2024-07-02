import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchOnlineBooking = async (
  serviceId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/service/${serviceId}/onlineBooking`,
    {
      headers: {
        token: token,
        branchId: branchId,
        id: serviceId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
const updateServiceResource = async (
  { serviceId, newService }: { serviceId: string; newService: any },
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/service/${serviceId}/onlineBooking`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId: branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newService),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetOnlineBooking = (serviceId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['onlineBooking', serviceId],
    () => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token is not available');
      }
      return fetchOnlineBooking(
        serviceId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!serviceId && !!loginResponse?.accessToken,
    }
  );
};

export const useUpdateOnlineBooking = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const mutation = useMutation(
    ({ serviceId, newService }) => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token is not available');
      }
      return updateServiceResource(
        { serviceId, newService },
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('onlineBooking');
        navigate(-1);
      },
    }
  );

  return mutation.mutate;
};
