import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios, { isAxiosError } from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { IDailyDeals } from 'types/Setting/Discount/DailyDeals';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import dayjs from 'dayjs';

export const useAddDailyDeals = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: addDailyDeals,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationFn: (dailyDeals: IDailyDeals) =>
      {
      // console.log({dailyDeals});
      // const dailyDealTemp={...dailyDeals,startDate:dayjs(dailyDeals.startDate).format("YYYY-MM-DD"),expires:{...dailyDeals.expires,date:dayjs(dailyDeals.expires.date).format("YYYY-MM-DD")} }

      // const dailyDealstemp={...dailyDeals,dailyDeals.}
    return axios.post(`${BASE_URL}/dailyDeals`, dailyDeals);
        
      },
    onSuccess: () => {
      queryClient.invalidateQueries(['daily-deals']);
      setAlert({
        open: true,
        message: 'daily deals added successfully!',
        severity: 'success',
      });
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

  return {
    addDailyDeals,
    isLoading,
    isSuccess,
  };
};

const fetchDailyDeals = async (
  page: number,
  token: string,
  branchId: string
) => {
  const response = await fetch(
    `${BASE_URL}/dailyDeals?page=${page}&itemCount=10`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetDailyDeals = (page: number) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery(
    ['daily-deals', page],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchDailyDeals(page, loginResponse?.accessToken, branchId);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useDeleteDailyDeals = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: deleteDailyDealsHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['delete-daily-deals'],
    mutationFn: (dailyDealId: string) =>
      axios.delete(`${BASE_URL}/dailyDeal/${dailyDealId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['daily-deals']);
      setAlert({
        open: true,
        message: 'daily deals deleted successfully!',
        severity: 'success',
      });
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
  return { deleteDailyDealsHandler, isLoading, isSuccess };
};

export const useDuplicateDailyDeals = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: duplicateDailyDealsHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['duplicate-daily-deals'],
    mutationFn: (dailyDealID: string) =>
      axios.post(`${BASE_URL}/duplicateDailyDeal`, { id: dailyDealID }),
    onSuccess: () => {
      queryClient.invalidateQueries(['daily-deals']);
      setAlert({
        open: true,
        message: 'daily deal duplicated successfully!',
        severity: 'success',
      });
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
  return { duplicateDailyDealsHandler, isLoading, isSuccess };
};

const fetchDailyDealDetails = async (dailyDealID: string | undefined, token: string) => {
  const response = await fetch(`${BASE_URL}/dailyDeal/${dailyDealID}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetDailyDealDetails = (dailyDealID: string | undefined) => {

  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['daily-deals-details'],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchDailyDealDetails(dailyDealID, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken || !dailyDealID,
    }
  );
};

export const useEditDailyDeals = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: editDailyDealsHandler,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['update-daily-deals'],
    mutationFn: (dailyDeal: any) =>{
      const dailyDealTemp={...dailyDeal,startDate:dayjs(dailyDeal.startDate).format("YYYY-MM-DD"),expires:{...dailyDeal.expires,date:dayjs(dailyDeal.expires.date).format("YYYY-MM-DD")} }
      // console.log("dailyDealTemp",{dailyDealTemp})
      return axios.put(`${BASE_URL}/dailyDeals`, dailyDealTemp)

    },
    onSuccess: () => {
      queryClient.invalidateQueries(['daily-deals']);
      queryClient.invalidateQueries(['daily-deals-details']);
      setAlert({
        open: true,
        message: 'daily deals updated successfully!',
        severity: 'success',
      });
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
  return { editDailyDealsHandler, isLoading, isSuccess };
};

