import axios from 'axios';
import { getErrorText } from 'helpers/timeclock';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import {
  timeClockCheckInDetailsAtom,
  timeClockTableFiltersAtom,
} from 'store/jotai/timeClock';
import { TPaginatedAPIResult } from 'types/common';
import { TTimeClock, TTimeClockInDetails } from 'types/TTimeClock';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const usePostTimeClockCheckPin = () => {
  const setCheckInDetails = useSetAtom(timeClockCheckInDetailsAtom);
  const {
    mutateAsync: checkPin,
    error,
    isLoading,
    isError,
  } = useMutation({
    mutationKey: ['checkPin'],
    mutationFn: (pin: string) =>
      axios.post(`${BASE_URL}/timeClock/checkPin`, { pin }).then((x) => {
        setCheckInDetails({ ...x.data, pin } as TTimeClockInDetails);
        return x.data as TTimeClockInDetails;
      }),
    retry: false,
  });

  return {
    checkPin,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    error: getErrorText(error),
    isLoading,
    isError,
  };
};


export const useSubmitClock = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const {
    mutateAsync: submitClock,
    isLoading,
    error,
  } = useMutation({
    mutationKey: ['clockIn'],
    mutationFn: (data: { employee: string; pin: string; time: string }) =>
      axios.post(`${BASE_URL}/timeClock/saveClock`, data),
    onSuccess: () => {
      setAlert({
        open: true,
        severity: 'success',
        message: 'Time Clock added successfully!',
      });
      queryClient.invalidateQueries(['timeClocks']);
    },
    onError: (e) => {
      setAlert({
        open: true,
        severity: 'error',
        message: getErrorText(e),
      });
    },
  });
  return { submitClock, isLoading, error: getErrorText(error) };
};

export const useGetPaginatedTimeClocks = () => {
  const [filters, setFilters] = useAtom(timeClockTableFiltersAtom);
  const selectedBranchId = useAtomValue(selectedBranchIdAtom);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  useEffect(() => {
    switch (filters.timePeriod) {
      case 'All time':
        setFilters({ ...filters, startDate: '', endDate: '' });
        break;
      case 'Today':
        setFilters({
          ...filters,
          startDate: moment().format('YYYY-MM-DD'),
          endDate: moment().format('YYYY-MM-DD'),
        });
        break;
      case 'Yesterday':
        setFilters({
          ...filters,
          startDate: moment().subtract(1, 'days').format('YYYY-MM-DD'),
          endDate: moment().subtract(1, 'days').format('YYYY-MM-DD'),
        });
        break;
      case 'This week':
        setFilters({
          ...filters,
          startDate: moment().startOf('week').format('YYYY-MM-DD'),
          endDate: moment().endOf('week').format('YYYY-MM-DD'),
        });
        break;
      case 'Last week':
        setFilters({
          ...filters,
          startDate: moment()
            .subtract(1, 'week')
            .startOf('week')
            .format('YYYY-MM-DD'),
          endDate: moment()
            .subtract(1, 'week')
            .endOf('week')
            .format('YYYY-MM-DD'),
        });
        break;
    }
  }, [filters.timePeriod]);

  const { data: timeClocks, isLoading } = useQuery<
    TPaginatedAPIResult<TTimeClock>
  >({
    queryKey: ['timeClocks', page, filters, selectedBranchId],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/timeClocks`, {
          params: {
            itemCount: 12,
            page,
            query: filters.query || undefined,
            startDate: filters.startDate || undefined,
            endDate: filters.endDate || undefined,
            employee: filters.employee?.id || undefined,
          },
        })
        .then((x) => x.data),
  });

  return {
    timeClocks,
    page,
    setPage,
    isLoading,
    lastPage: timeClocks?.lastPage,
  };
};

export const useAddTimeClock = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: addTimeClock, isLoading: addTimeClockLoading } =
    useMutation({
      mutationKey: ['add-time-clock'],
      mutationFn: (data: {
        employee: string;
        date: string;
        clockIn: string;
        clockOut: string;
        note?: string;
      }) => axios.post(`${BASE_URL}/timeClock`, data),
      onSuccess: () => {
        setAlert({
          open: true,
          severity: 'success',
          message: 'Time Clock added successfully!',
        });
        queryClient.invalidateQueries(['timeClocks']);
        queryClient.invalidateQueries(['timeClock']);
      },
      onError: (e) => {
        setAlert({
          open: true,
          severity: 'error',
          message: getErrorText(e),
        });
      },
    });
  return {
    addTimeClock,
    addTimeClockLoading,
  };
};

export const useGetTimeClock = (id?: string | null) => {
  const selectedBranchId = useAtomValue(selectedBranchIdAtom);
  const { data: timeClock, isLoading: timeClockLoading } = useQuery<TTimeClock>(
    {
      queryKey: ['timeClock', id, selectedBranchId],
      queryFn: () =>
        axios.get(`${BASE_URL}/timeClock/${id}/details`).then((x) => x.data),
      enabled: !!id,
    }
  );
  return { timeClock, timeClockLoading };
};

export const useEditTimeClock = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: editTimeClock, isLoading: editTimeClockLoading } =
    useMutation({
      mutationKey: ['editTimeClock'],
      mutationFn: (data: {
        id: string;
        employee: string;
        date: string;
        clockIn: string;
        clockOut: string;
        note?: string;
      }) => axios.put(`${BASE_URL}/timeClock`, data).then((x) => x.data),
      onSuccess: () => {
        setAlert({
          open: true,
          severity: 'success',
          message: 'Time Clock edited successfully!',
        });
        queryClient.invalidateQueries(['timeClocks']);
        queryClient.invalidateQueries(['timeClock']);
      },
      onError: (e) => {
        setAlert({
          open: true,
          severity: 'error',
          message: getErrorText(e),
        });
      },
    });
  return { editTimeClock, editTimeClockLoading };
};

export const useDeleteTimeClock = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: removeTimeClock, isLoading: removeTimeClockLoading } =
    useMutation({
      mutationKey: ['deleteTimeClock'],
      mutationFn: (data: { id: string }) =>
        axios.delete(`${BASE_URL}/timeClock/${data.id}`).then((x) => x.data),
      onSuccess: () => {
        setAlert({
          open: true,
          severity: 'success',
          message: 'Time Clock deleted successfully!',
        });
        queryClient.invalidateQueries(['timeClocks']);
        queryClient.invalidateQueries(['timeClock']);
      },
      onError: (e) => {
        setAlert({
          open: true,
          severity: 'error',
          message: getErrorText(e),
        });
      },
    });
  return { removeTimeClock, removeTimeClockLoading };
};
