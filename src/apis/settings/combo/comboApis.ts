import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useNavigate } from 'react-router-dom';

const createCombo = async (branchId: string, combo: any, token: string) => {
  const response = await fetch(`${BASE_URL}/combo`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(combo),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse =
      (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useCreateCombo = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const navigate = useNavigate();

  return useMutation(
    (combo: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createCombo(branchId!, combo, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('combo');
        setAlert({
          open: true,
          message: 'combo added successfully',
          severity: 'success',
        });
        navigate('/en/setting/package_setup');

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

const fetchCombo = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/combos?page=1&itemCount=100`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse =
      (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useGetCombo = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['combo', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCombo(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchComboDetail = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/combo/${id}/details`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse =
      (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useGetComboDetail = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['comboDetail', id, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchComboDetail(branchId!, id, loginResponse?.accessToken);
    },
    {
      enabled: !!id && !!loginResponse?.accessToken,
    }
  );
};

const fetchComboServiceQuery = async (
  branchId: string,
  query: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/search/combos/${query}?page=1&itemCount=100`,
    {
      headers: {
        token: token,
        query: query,
        branchId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json.error ?? 'Network response was not ok');
  }
  return response.json();
};
export const useGetComboServiceSearch = (
  query: string,
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchCombosService', query, branchId],
    () => {
      if (!loginResponse?.accessToken || !query) {
        throw new Error('Access token is not available');
      }
      return fetchComboServiceQuery(
        branchId!,
        query,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!query && !!loginResponse?.accessToken,
    }
  );
};

const deleteCombo = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/combo/${id}`, {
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

export const useDeleteCombo = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);
  const navigate = useNavigate();
  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteCombo(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('searchCombosService');
        queryClient.refetchQueries('combo');
        navigate('/en/setting/package_setup');
        setAlert({
          open: true,
          message: 'combo deleted successfully',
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

const updateCombo = async (branchId: string, combo: any, token: string) => {
  const response = await fetch(`${BASE_URL}/combo`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(combo),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse =
      (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useUpdateCombo = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const navigate = useNavigate();

  return useMutation(
    (combo: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateCombo(branchId!, combo, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('comboDetail');
        queryClient.invalidateQueries('combo');
        navigate('/en/setting/package_setup');
        setAlert({
          open: true,
          message: 'combo updated successfully',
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