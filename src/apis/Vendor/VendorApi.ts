import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';

const fetchVendors = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/vendors`, {
    headers: {
      token: token,
      branchId: branchId,
    },
    method: 'GET',
  });

  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }

  return response.json() as Promise<{ results: { id: string, name: string }[] }>;
};

export const useGetVendors = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);

  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['vendors', branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchVendors(loginResponse?.accessToken, branchId!);
    },
    {
      enabled: !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const createVendor = async (branchId: string, vendor: any, token: string) => {
  const response = await fetch(`${BASE_URL}/vendor`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(vendor),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};
export const useCreateVendor = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const navigate = useNavigate();
  return useMutation(
    (vendor: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createVendor(branchId!, vendor, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('vendors');
        navigate('../add-product');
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

export interface VendorDetailsResponse {
  address?: string;
  email?: string;
  firstName: string;
  id: string;
  lastName: string;
  phone: string;
  vatNumber?: string;
  website?: string;
  [property: string]: any;
}

const fetchVendorDetails = async (
  vendorId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/vendor/${vendorId}/details`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<VendorDetailsResponse>;
};
export const useGetVendorDetails = (vendorId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['vendorDetails', vendorId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchVendorDetails(
        vendorId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!vendorId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const updateVendor = async (
  newVendor: any,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/vendor`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newVendor),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useUpdateVendor = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (newVendor) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateVendor(newVendor, branchId!, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('vendors');
        queryClient.invalidateQueries('vendorDetails');
        navigate('../add-product');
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

const deleteVendor = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/vendor/${id}`, {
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

export const useDeleteVendor = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteVendor(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('vendors');
      },
    }
  );
};

export interface GetVendorProductsListResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    barcode: string;
    brand: string;
    businessCost: number;
    categoryName: string;
    currencyType: string;
    id: string;
    name: string;
    orderLevel: number;
    quantity: number;
    size: string;
    vat: number;
    [property: string]: any;
  }[];
  [property: string]: any;
}



const fetchVendorProducts = async (
  branchId: string,
  vendorId: string,
  query: string,
  page: number,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/vendor/${vendorId}/products?query=${query}&page=${page}`,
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
  return response.json() as Promise<GetVendorProductsListResponse>;
};

export const useGetVendorProducts = (
  vendorId: string,
  page: number,
  query: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['vendorProducts', vendorId, page, query, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchVendorProducts(
        branchId!,
        vendorId,
        query,
        page,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!vendorId && !!loginResponse?.accessToken,
    }
  );
};

const fetchVendorCategories = async (
  branchId: string,
  vendorId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/vendor/${vendorId}/categories`, {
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
export const useGetVendorCategories = (vendorId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['vendorCategories', vendorId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchVendorCategories(
        branchId!,
        vendorId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!vendorId && !!loginResponse?.accessToken,
    }
  );
};

const fetchVendorBrands = async (
  branchId: string,
  vendorId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/vendor/${vendorId}/brands`, {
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
export const useGetVendorBrands = (vendorId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['vendorBrands', vendorId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchVendorBrands(branchId!, vendorId, loginResponse?.accessToken);
    },
    {
      enabled: !!vendorId && !!loginResponse?.accessToken,
    }
  );
};
