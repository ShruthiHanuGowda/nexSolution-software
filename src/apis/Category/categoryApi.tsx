import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';

import { BASE_URL } from '@flyksoft/helpers/constants';

interface Category {
  name: string;
  type: string;
}
const createCategory = async ({ name, type }: Category, token: string) => {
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
export const useCreateCategoryMutation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation(
    ({ name, type }: Category) =>
      createCategory({ name, type }, loginResponse?.accessToken),
    {
      onSuccess: () => {
        queryClient.refetchQueries('categories');
        navigate('../add-service');
        console.log('test invalidate');
      },
    }
  );
};

export const useFetchCategoriesQuery = (branchId: string, type: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery('categories', () =>
    fetchCategories(loginResponse?.accessToken, branchId, type)
  );
};
