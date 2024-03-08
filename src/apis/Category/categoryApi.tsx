import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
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
      branchId: '1',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: name,
      type: type,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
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
const updateCategory = async ({ id, name, type }: Category, token: string) => {
  const response = await fetch(`${BASE_URL}/category`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: '1',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id, name, type }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const deleteCategory = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/category/${id}`, {
    method: 'DELETE',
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
        navigate('../add-service');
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

export const useUpdateCategoryMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    ({ id, name, type }: { id: string; name: string; type: string }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateCategory({ id, name, type }, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        queryClient.refetchQueries('categoryDetails');
        navigate(-1);
      },
      onError: (error) => {
        console.error(error);
      },
    }
  );
};

export const useDeleteCategoryMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation(
    (serviceId: string) => {
      if (!loginResponse?.accessToken || !serviceId) {
        throw new Error('Access token or serviceId is not available');
      }
      return deleteCategory(serviceId, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('services');
        navigate('/en/services');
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
