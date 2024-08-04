import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import dayjs from 'dayjs';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import {
  initialPurchaseOrder,
  purchaseOrderAtom,
} from '@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/NewPurchaseOrder';


export interface PurchaseOrderListsResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    currencyType: string;
    id: string;
    number: string;
    orderDate: string;
    received: number;
    status: Status;
    total: number;
    vendor: {
      id: string;
      name: string;
      [property: string]: any;
    };
    [property: string]: any;
  }[];
  [property: string]: any;
}
export enum Status {
  Close = "close",
  Open = "open",
  Received = "received",
}

const fetchPurchaseOrders = async (
  branchId: string,
  vendorId: string,
  poNumber: string,
  status: string,
  startDate: string,
  endDate: string,
  page: number,
  itemCount: number,
  accessToken: string
) => {
  const token = accessToken;

  // Construct the base URL
  let url = `${BASE_URL}/PurchaseOrders?${vendorId && 'vendor=' + vendorId + '&'}${poNumber && 'po=' + poNumber + '&'}${startDate && 'startDate=' + startDate + '&'}${endDate && 'endDate=' + endDate + '&'}${page && 'page=' + page + '&'}${itemCount && 'itemCount=' + itemCount + '&'}`;

  // Conditionally append the status parameter to the URL
  if (status !== '') {
    url += `&status=${status}`;
  }

  const response = await fetch(url, {
    headers: {
      token: token,
      branchId,
    },
    method: 'GET',
  });

  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }

  return response.json() as Promise<PurchaseOrderListsResponse>;
};

export const useGetPurchaseOrders = (
  vendorId: string,
  poNumber: string,
  status: string,
  startDate: string,
  endDate: string,
  page: number,
  itemCount: number,
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    [
      'purchaseOrders',
      vendorId,
      poNumber,
      status,
      startDate,
      endDate,
      branchId,
      page,
      itemCount
    ],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseOrders(
        branchId!,
        vendorId,
        poNumber,
        status,
        startDate,
        endDate,
        page,
        itemCount,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export interface PurchaseOrderDetailsResponse {
  currencyType: string;
  id: string;
  number: string;
  orderDate: string;
  products: {
    barcode: string;
    brand: string;
    id: string;
    name: string;
    price: number;
    quantity: number;
    receivedQuantity: number;
    total: number;
    vat: number;
    [property: string]: any;
  }[];
  recipientAddress: {
    address: string;
    email: string;
    name: string;
    phone: string;
    [property: string]: any;
  };
  subTotal?: number;
  supplierReceiptNumber?: string;
  totalPrice: number;
  totalVat: number;
  vendor: {
    address: string;
    email: string;
    id: string;
    name: string;
    phone: string;
    [property: string]: any;
  };
  [property: string]: any;
}




export const fetchPurchaseOrderDetails = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/details`, {
    headers: {
      token: token,
      branchId,
    },
  });

  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<PurchaseOrderDetailsResponse>;
};
export const useGePurchaseOrderDetails = (purchaseOrderId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['purchaseOrderDetails', purchaseOrderId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseOrderDetails(
        branchId!,
        purchaseOrderId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!purchaseOrderId && !!loginResponse?.accessToken,
    }
  );
};

const createPurchaseOrder = async (
  branchId: string,
  purchaseOrder: any,
  token: string
) => {
  const validpurchaseOrder = {
    ...purchaseOrder,
    orderDate: dayjs(purchaseOrder.orderDate).format('YYYY-MM-DD'),
  };
  const response = await fetch(`${BASE_URL}/purchaseOrder`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(validpurchaseOrder),
  });
  if (!response.ok) {
    const errorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useCreatePurchaseOrder = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const setPurchaseOrder = useSetAtom(purchaseOrderAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (purchaseOrder: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createPurchaseOrder(
        branchId!,
        purchaseOrder,
        loginResponse.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
        navigate('/en/product/purchase-order');
        setPurchaseOrder(initialPurchaseOrder);
        setAlert({
          open: true,
          message: 'Purchase order successfully created!',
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

const deletePurchaseOrder = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deletePurchaseOrder(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
      },
    }
  );
};


const sendPurchaseOrder = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/send`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useSendPurchaseOrder = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return sendPurchaseOrder(branchId!, id, loginResponse?.accessToken);
    },
  );
};

const updatePurchaseOrderReceive = async (
  branchId: string,
  id: string,
  receive: { id: string, receivedQuantity: number }[],
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/receive`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (receive: { id: string, receivedQuantity: number }[]) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updatePurchaseOrderReceive(
        branchId!,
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

const fetchPurchaseReorder = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/reorder`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseReorder(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
      },
    }
  );
};

const updateSupplierReceiptNumberApi = async (
  branchId: string,
  id: string,
  supplierReceiptNumber: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/purchaseOrder/${id}/supplierReceiptNumber`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ supplierReceiptNumber })
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useUpdateSupplierReceiptNumberApi = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    ({ id, supplierReceiptNumber }: { id: string, supplierReceiptNumber: string }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateSupplierReceiptNumberApi(branchId!, id, supplierReceiptNumber, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('purchaseOrderDetails');
      },
    }
  );
};



const fetchPurchaseChangeStatus = async (
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (status: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPurchaseChangeStatus(
        branchId!,
        id,
        status,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('purchaseOrders');
      },
    }
  );
};
