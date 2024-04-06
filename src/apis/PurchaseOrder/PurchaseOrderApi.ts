import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchPurchaseOrders = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/PurchaseOrders`, {
    headers: {
      token: token,
      branchId: branchId,
    },
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export const useGetPurchaseOrders = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'purchaseOrders',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseOrders(loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchPurchaseOrderDetails = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGePurchaseOrderDetails = (purchaseOrderId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['purchaseOrderDetails', purchaseOrderId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseOrderDetails(
        purchaseOrderId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!purchaseOrderId && !!loginResponse?.accessToken,
    }
  );
};

const createPurchaseOrder = async (purchaseOrder: any, token: string) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(purchaseOrder),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useCreatePurchaseOrder = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    (purchaseOrder: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createPurchaseOrder(purchaseOrder, loginResponse.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
        navigate('/en/product/purchase-order');
      },
    }
  );
};
