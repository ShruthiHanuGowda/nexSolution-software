import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import axios from 'axios';

const createProduct = async (
  branchId: string,
  newProduct: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/product`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newProduct),
  });
  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage);
  }
  return response.json();
};

export const useCreateProduct = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (newProduct: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createProduct(branchId!, newProduct, loginResponse.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('products');
        queryClient.invalidateQueries('vendorProducts');
        navigate('/en/product/products');
      },
      onError: (error: any) => {
        setAlert({
          open: true,
          message: error.message,
          severity: 'error',
        });
      },
    }
  );
};

const fetchProducts = async (
  branchId: string,
  vendorId: string,
  categoryId: string,
  sortBy: string,
  query: string,
  page: number,
  itemCount: number,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/products?query=${query}&vendor=${vendorId}&category=${categoryId}&sortBy=${sortBy}&page=${page}&itemCount=${itemCount}`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<{ lastPage: number, currentPage: number, maxItemsCount: number, results: any[] }>;
};
export const useGetProducts = (
  vendorId: string,
  categoryId: string,
  sortBy: string,
  query: string,
  page: number,
  itemCount: number,
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['products', vendorId, categoryId, sortBy, query, branchId, page, itemCount],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchProducts(
        branchId!,
        vendorId,
        categoryId,
        sortBy,
        query,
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

const fetchSearchProducts = async (
  branchId: string,
  query: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/search/products/${query}`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<{
    currencyType: string, results: {
      id: string,
      name: string,
      price: number
    }[]
  }>;
};
export const useSearchProducts = (
  query: string,
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['products', query, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchSearchProducts(
        branchId!,
        query,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchProductDetails = async (
  productId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/product/${productId}/details`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as any;
};
export const useGetProductDetails = (productId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['productDetails', productId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchProductDetails(
        productId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!productId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const createInventoryChanges = async (
  branchId: string,
  productId: string,
  newInventory: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/product/${productId}/inventoryChanges`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId: branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newInventory),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useCreateInventoryChanges = (productId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  return useMutation(
    (newInventory: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createInventoryChanges(
        branchId!,
        productId,
        newInventory,
        loginResponse.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('productDetails');
      },
    }
  );
};

const updateProduct = async (
  newProduct: any,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/product`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newProduct),
  });
  if (!response.ok) {
    const errorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useGetUpdateProduct = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    (newProduct) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateProduct(newProduct, branchId!, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('products');
        queryClient.invalidateQueries('productDetails');
        navigate(-1);
      },
    }
  );
};

const deleteProduct = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/product/${id}`, {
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

export const useDeleteProduct = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteProduct(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('products');
        navigate('/en/product/products');
      },
    }
  );
};

const deleteProductImage = async (
  branchId: string,
  productId: string,
  image: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/product/${productId}/image`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(image),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteProductImage = (productId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (image: any) => {
      if (!loginResponse?.accessToken || !productId) {
        throw new Error('Access token is not available');
      }
      return deleteProductImage(
        branchId!,
        productId,
        image,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('productDetails');
      },
    }
  );
};

export interface BusinessDetailsResponse {
  address: string;
  country: string;
  currencyType: string;
  email: string;
  name: string;
  phone: string;
  website?: string;
  [property: string]: any;
}

const fetchBusinessDetails = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/business`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<BusinessDetailsResponse>;
};
export const useGetBusinessDetails = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'businessDetail',

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchBusinessDetails(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const exportProductApi = async (): Promise<any> => {
  const response = await axios.get(`${BASE_URL}/export/product`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const importProductApi = async (branchId: string, file: FormData): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/import/product`, file, {
    headers: {
      'Content-Type': 'multipart/form-data',
      'branchid': branchId
    },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
