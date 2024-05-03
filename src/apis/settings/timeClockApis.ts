import { useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import axios from 'axios';
import { getErrorText } from 'helpers/timeclock';
import { useSetAtom } from 'jotai';
import { timeClockCheckInDetailsAtom } from 'store/jotai/timeClock';
import { TAPIListResult } from 'types/common';
import { TTimeClock, TTimeClockInDetails } from 'types/TTimeClock';

import { BASE_URL } from '@flyksoft/helpers/constants';

export const useGetTimeClockCheckPin = () => {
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
  const {
    mutateAsync: submitClock,
    isLoading,
    error,
  } = useMutation({
    mutationKey: ['clockIn'],
    mutationFn: (data: { employee: string; pin: string; time: string }) =>
      axios.post(`${BASE_URL}/timeClock/saveClock`, data),
  });
  return { submitClock, isLoading, error: getErrorText(error) };
};

export const useGetPaginatedTimeClocks = (filters: {
  employee?: string;
  startDate?: string;
  endDate?: string;
  query?: string;
  itemCount?: string;
}) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const { data: timeClocks, isLoading } = useQuery<TAPIListResult<TTimeClock>>({
    queryKey: ['timeClocks'],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/timeClocks`, {
          params: { ...filters, itemCount: 12, page },
        })
        .then((x) => x.data),
  });

  return { timeClocks, page, setPage, isLoading };
};
