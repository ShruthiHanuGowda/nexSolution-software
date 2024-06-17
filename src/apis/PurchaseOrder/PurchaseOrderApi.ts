import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';
import {
  initialPurchaseOrder,
  purchaseOrderAtom,
} from '@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/NewPurchaseOrder';

const fetchPurchaseOrders = async (
  vendorId: string,
  poNumber: number,
  status: string,
  startDate: string,
  endDate: string,
  accessToken: string
) => {
  const token = accessToken;

  // Construct the base URL
  let url = `${BASE_URL}/PurchaseOrders?vendor=${vendorId}&po=${poNumber}&startDate=${startDate}&endDate=${endDate}`;

  // Conditionally append the status parameter to the URL
  if (status !== '') {
    url += `&status=${status}`;
  }

  const response = await fetch(url, {
    headers: {
      token: token,
    },
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export const useGetPurchaseOrders = (
  vendorId: string,
  poNumber: number,
  status: string,
  startDate: string,
  endDate: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['purchaseOrders', vendorId, poNumber, status, startDate, endDate],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseOrders(
        vendorId,
        poNumber,
        status,
        startDate,
        endDate,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchPurchaseOrderDetails = async (
  id: string,
  token: string
): Promise<any> => {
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
  return useQuery<any>(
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
  const setPurchaseOrder = useSetAtom(purchaseOrderAtom);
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
        setPurchaseOrder(initialPurchaseOrder);
      },
    }
  );
};

const deletePurchaseOrder = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeletePurchaseOrder = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deletePurchaseOrder(id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
      },
    }
  );
};

const updatePurchaseOrderReceive = async (
  id: string,
  receive: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/receive`, {
    method: 'PATCH',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      products: receive,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const usePurchaseOrderReceive = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    (receive) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updatePurchaseOrderReceive(
        id,
        receive,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
        queryClient.invalidateQueries('purchaseOrderDetails');
        navigate('/en/product/purchase-order');
      },
    }
  );
};

const fetchPurchaseReorder = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/reorder`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const usePurchaseReorder = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseReorder(id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
      },
    }
  );
};

const fetchPurchaseChangeStatus = async (
  id: string,
  status: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/purchaseOrder/${id}/changeStatus/${status}`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const usePurchaseChangeStatus = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (status: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseChangeStatus(id, status, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
      },
    }
  );
};
