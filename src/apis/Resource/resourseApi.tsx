import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { useNavigate } from 'react-router-dom';

export interface GetResourceGroupListResponse {
  results: {
    id: string;
    name: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}


const fetchResourceGroups = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/resourceGroups`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<GetResourceGroupListResponse>;
};
const fetchResourceGroupItems = async (
  resourceGroupId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/resourceGroup/${resourceGroupId}/resources`,
    {
      headers: {
        token: token,
        branchId: branchId,
        id: resourceGroupId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};


const updateServiceResource = async (
  { serviceId, newResource }: {
    serviceId: string; newResource: {
      resourceGroups: {
        group: string;
        resources?: string[];
        type: "all" | "specific";
        [property: string]: any;
      };
      [property: string]: any;
    }
  },
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/service/${serviceId}/resource`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newResource),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetResourcesGroups = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'resourceGroups',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchResourceGroups(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useGetResourceGroupItems = (resourceGroupId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['resourceGroupItems', resourceGroupId, branchId],
    () => {
      if (!loginResponse?.accessToken || !resourceGroupId) {
        throw new Error('Access token is not available');
      }
      return fetchResourceGroupItems(
        resourceGroupId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!resourceGroupId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

export const useUpdateServiceResource = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation(
    ({ serviceId, newResource }) => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token is not available');
      }
      return updateServiceResource(
        { serviceId, newResource },
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: (_, { serviceId }) => {
        // Refetch queries to ensure data consistency
        queryClient.invalidateQueries('serviceResources');

        // Navigate to the new route using serviceId
        navigate(`/en/services/categories/${serviceId}/resources`);
      },
    }
  );

  return mutation.mutate;
};
