import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

export interface Category {
  id: string;
  name: string;
  type: string;
}
interface CategoryResponse extends Category {
  directLink: 'string';
  enableOnlineBooking: true;
}
const createCategory = async (
  { name, type }: { name: string; type: string },
  token: string
) => {
  const response = await fetch(`${BASE_URL}/category`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: name,
      type: type,
    }),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
  return response.json();
};

const fetchCategories = async (
  accessToken: string,
  branchId: string,
  type: string
) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/categories?type=${type}`, {
    headers: {
      token: token,
      branchId: branchId,
      type: type,
    },
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};
const updateCategory = async (
  branchId: string,
  { id, name, type }: Category,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/category`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id, name, type }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const deleteCategory = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/category/${id}`, {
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

const fetchCategoryDetails = async (
  id: string,
  token: string
): Promise<CategoryResponse> => {
  const response = await fetch(`${BASE_URL}/category/${id}/details`, {
    headers: {
      token: token,
      branchId: '1',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<CategoryResponse>;
};
export const useCreateCategoryMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  return useMutation(
    ({ name, type }: Category) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createCategory({ name, type }, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        queryClient.refetchQueries('categories');
        if (location.pathname.includes('services/add_category/')) {
          navigate('../add-service');
        }
      },
      onError: (error) => {
        console.error('error', error);
      },
    }
  );
};

export const useFetchCategoriesQuery = (branchId: string, type: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'categories',
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCategories(loginResponse?.accessToken, branchId, type);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useUpdateCategoryMutation = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();

  return useMutation(
    ({ id, name, type }: { id: string; name: string; type: string }) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return updateCategory(
        branchId,
        { id, name, type },
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        queryClient.refetchQueries('categories');
        queryClient.refetchQueries('categoryDetails');
        if (location.pathname.includes('services/category/')) {
          navigate(-1);
        }
      },
      onError: (error) => {
        console.error(error);
      },
    }
  );
};

export const useDeleteCategoryMutation = (branchId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  return useMutation(
    (serviceId: string) => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token or serviceId is not available');
      }
      return deleteCategory(branchId, serviceId, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        queryClient.refetchQueries('categories');
        if (location.pathname.includes('services/category/')) {
          navigate('/en/services');
        }
      },
    }
  );
};

export const useGetCategoryDetailsQuery = (serviceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery<CategoryResponse>(
    ['categoryDetails', serviceId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCategoryDetails(serviceId, loginResponse?.accessToken);
    },
    {
      enabled: !!serviceId,
    }
  );
};
