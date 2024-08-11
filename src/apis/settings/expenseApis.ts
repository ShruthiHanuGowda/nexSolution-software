import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { TAPIListResult, TPaginatedAPIResult } from 'types/common';
import { TExpense, TExpensesInList, TExpenseUpload } from 'types/expens';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export interface GetExpensesListResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    amount: number;
    currencyType: string;
    date: string;
    id: string;
    name: string;
    paymentMethod: string;
    total: number;
    type: string;
    vat: number;
    
  }[];

}



export const useAddExpense = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: addExpense, isLoading } = useMutation({
    mutationKey: ['addExpense'],
    mutationFn: (expense: TExpenseUpload) =>
      axios.post(`${BASE_URL}/expens`, expense),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Todo successfully added!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['paginatedExpenses']);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    addExpense: addExpense,
    isLoading,
  };
};

export const useEditExpense = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: editExpense, isLoading } = useMutation({
    mutationKey: ['editExpense'],
    mutationFn: (expense: TExpenseUpload) =>
      axios.put(`${BASE_URL}/expens`, expense),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Todo successfully updated!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['paginatedExpenses']);
      queryClient.invalidateQueries(['expenseItem']);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    editExpense,
    isLoading,
  };
};

export const useGetExpensesPaymentMethods = () => {
  const { data: expensesPaymentMethods, isLoading } = useQuery<
    TAPIListResult<string>
  >({
    queryKey: ['expensesPaymentMethods'],
    queryFn: () =>
      axios.get(`${BASE_URL}/expenses/paymentMethods`).then((x) => x.data),
  });

  return {
    expensesPaymentMethods,
    isLoading,
  };
};

export const useGetPaginatedExpenses = ({startDate, endDate }:{startDate:string|null,endDate:string|null}) => {
  const [page, setPage] = useState(1);
  const query = useQuery<GetExpensesListResponse>({
    queryKey: ['paginatedExpenses', page,startDate,endDate],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/expenses`, {
          params: { page, itemCount: 12, startDate,endDate },
        })
        .then((x) => x.data as GetExpensesListResponse),
    getNextPageParam: (lastPage) => {
      if (lastPage.currentPage === lastPage.lastPage) {
        return undefined;
      }
      return lastPage.currentPage + 1;
    },
  });

  return { ...query, page, setPage };
};

export const useGetExpenseItem = (id?: TExpense['id']) => {
  const { data: expense, isLoading } = useQuery<TExpense>({
    queryKey: ['expenseItem', id],
    queryFn: () =>
      axios.get(`${BASE_URL}/expens/${id}/details`).then((x) => x.data),
    enabled: !!id,
  });

  return { expense, isLoading };
};

export const useDeleteExpense = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: deleteExpense, isLoading } = useMutation({
    mutationKey: ['deleteExpense'],
    mutationFn: (id: TExpense['id']) =>
      axios.delete(`${BASE_URL}/expens/${id}`),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Todo successfully deleted!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['paginatedExpenses']);
    },
    onError: (e: unknown) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return { deleteExpense, isLoading };
};
