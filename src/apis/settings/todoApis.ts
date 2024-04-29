import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { Moment } from 'moment';
import { TAPIListResult } from 'types/common';
import { TTodo } from 'types/todo';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddToDO = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: addToDo, isLoading } = useMutation({
    mutationKey: ['add-todo'],
    mutationFn: (todo: TTodo) => axios.post(`${BASE_URL}/todo`, todo),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Todo successfully added!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['todos']);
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
  return { addToDo, isLoading };
};

export const useEditToDO = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: editToDo, isLoading } = useMutation({
    mutationKey: ['edit-todo'],
    mutationFn: (todo: TTodo) => axios.put(`${BASE_URL}/todo`, todo),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Todo successfully updated!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['todos']);
      queryClient.invalidateQueries(['todo']);
    },
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });
  return { editToDo, isLoading };
};

export const useGetToDos = (date: Moment) => {
  const startDate = useMemo(
    () => date.clone().startOf('month').format('YYYY-MM-DD'),
    [date]
  );
  const endDate = useMemo(
    () => date.clone().endOf('month').format('YYYY-MM-DD'),
    [date]
  );

  const { data: todos, isLoading } = useQuery<
    TAPIListResult<TTodo, { maxItemsCount: number }>
  >({
    queryKey: ['todos', startDate, endDate],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/todos`, {
          params: {
            startDate,
            endDate,
          },
        })
        .then((x) => x.data),
  });

  return { todos, isLoading };
};

export const useGetToDo = (id?: string) => {
  const { data: todo, isLoading } = useQuery<TTodo>({
    queryKey: ['todo', id],
    queryFn: () =>
      axios.get(`${BASE_URL}/todo/${id}/details`).then((x) => x.data),
    enabled: !!id,
  });

  return { todo, isLoading };
};

export const useDeleteToDo = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: deleteToDo, isLoading } = useMutation({
    mutationKey: ['delete-todo'],
    mutationFn: (id: string) =>
      axios.delete(`${BASE_URL}/todo/${id}`).then((x) => x.data),
    onSuccess: () => {
      setAlert({
        open: true,
        message: 'Todo removed successfully!',
        severity: 'success',
      });
      queryClient.invalidateQueries(['todos']);
    },
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return { deleteToDo, isLoading };
};
